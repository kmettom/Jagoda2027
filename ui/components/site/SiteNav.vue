<!--
  Fixed top navigation, shared by all pages (via SitePage).

  - Rendered into #fixed-ui (see app.vue), outside the smooth-scroll wrapper,
    so it really stays fixed. Client-only, because that target is not part of
    the server-rendered page.
  - Light tint + backdrop blur, faded out at the bottom with a mask (no hard
    edge). It fades in once the page is scrolled, so the hero intro (on the
    same line as the links at the top) isn't blurred at load. The blur would smear the grain behind it, so the nav carries its own
    grain layer.

  "Contact" docking
  - Why not position: sticky? The page content scrolls inside a wrapper that
    Canvas3's smooth scroll moves with a CSS transform. Sticky and fixed don't
    work inside it, and sticky would also stop at the end of the hero.
  - So there are two identical buttons: the real one in the hero, and a copy
    here in the nav, which sits above the blur layer and is always sharp.
  - As soon as the hero button reaches the nav's bottom edge, the hero one is
    hidden and the nav copy takes over at exactly the same spot, following the
    page until it reaches the nav's middle line, where it stops. Scrolling up
    reverses this.
  - Pages without a hero button (e.g. /contact) show the nav copy from the
    start. On the page the button points to, it is shown as active.
  - The check runs inside Canvas3's own frame loop, right after it moves the
    page, so both buttons are always in the same place in the same frame.
-->
<template>
  <ClientOnly>
    <Teleport to="#fixed-ui">
      <header
        class="site-nav"
        :class="{ 'is-docked': docked, 'is-scrolled': scrolled }"
      >
        <div class="site-nav-bg" aria-hidden="true">
          <div class="grain-layer" />
        </div>

        <div class="site-nav-inner page-container">
          <div class="site-nav-left">
            <!-- Name = link to the homepage (scrolls to the top when already there) -->
            <NuxtLink
              to="/"
              class="site-nav-home hover-roll text-body-sm-bold"
              @click="onHomeClick"
            >
              <RollText :text="homeContent.name" />
            </NuxtLink>
            <nav class="site-nav-links text-body-sm" aria-label="Main">
              <NuxtLink
                v-for="link in homeContent.nav"
                :key="link.href"
                :to="link.href"
                class="hover-roll"
              >
                <RollText :text="link.label" />
              </NuxtLink>
            </nav>
          </div>

          <div ref="dockedWrap" class="site-nav-dock">
            <ArrowButton
              :label="homeContent.contactButton.label"
              :href="homeContent.contactButton.href"
              :active="route.path === homeContent.contactButton.href"
              :tabindex="docked ? undefined : -1"
              :aria-hidden="docked ? undefined : 'true'"
            />
          </div>
        </div>
      </header>
    </Teleport>
  </ClientOnly>
</template>

<script setup lang="ts">
import { Canvas3 } from "#canvas3-nuxt/utils/canvas3/canvas3";
import ArrowButton from "~/components/common/ArrowButton.vue";
import RollText from "~/components/common/RollText.vue";
import { homeContent } from "~/constants/homeContent";

// Element in the hero that holds the real Contact button (homepage only)
const props = defineProps<{ heroButtonSelector?: string }>();
const route = useRoute();

const DOCK_CHECK = "contactDock";
const docked = useContactDocked();

const dockedWrap = ref<HTMLElement | null>(null);
// The blur only shows once the page has moved: at the top, the hero intro sits
// on the same line as the nav links (as in Figma) and must not be blurred.
const scrolled = ref(false);
let heroEl: Element | null = null;
let navHeight = 0; // the copy takes over once the hero button's top is above this
let dockLine = 0; // where the copy stops: vertically centred in the nav

const measure = () => {
  heroEl = props.heroButtonSelector
    ? document.querySelector(props.heroButtonSelector)
    : null;
  navHeight =
    parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue(
        "--nav-height",
      ),
    ) || 0;
  const buttonHeight = heroEl?.getBoundingClientRect().height ?? 0;
  dockLine = (navHeight - buttonHeight) / 2;
};

const checkDock = () => {
  const isScrolled = window.scrollY > 0;
  if (isScrolled !== scrolled.value) scrolled.value = isScrolled;
  // No hero button on this page: the nav copy is simply always shown
  if (!heroEl) {
    if (!docked.value) docked.value = true;
    return;
  }
  const heroTop = heroEl.getBoundingClientRect().top;
  const isDocked = heroTop < navHeight;
  if (isDocked !== docked.value) docked.value = isDocked;
  // The copy is laid out on the dock line; push it down to match the hero
  // button until that one passes the line. Transform only: no layout work.
  if (dockedWrap.value) {
    const offset = Math.max(heroTop - dockLine, 0);
    dockedWrap.value.style.transform = `translate3d(0, ${offset}px, 0)`;
  }
};

const onHomeClick = (event: MouseEvent) => {
  if (route.path !== "/") return;
  event.preventDefault();
  Canvas3.scrollTo(0); // smooth, like the section links
};

let resizeTimer: ReturnType<typeof setTimeout> | undefined;
const onResize = () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    measure();
    checkDock();
  }, 100);
};

onMounted(() => {
  docked.value = false;
  nextTick(() => {
    measure();
    checkDock();
  });
  Canvas3.addAnimationToRender(DOCK_CHECK, {
    onScroll: true, // every frame while the page is moving
    onResize: true,
    onMouseMove: false,
    onAnimationsRender: false,
    render: false,
    animationCallback: checkDock,
  });
  window.addEventListener("resize", onResize);
});

onBeforeUnmount(() => {
  Canvas3.removeAnimationFromRender(DOCK_CHECK);
  window.removeEventListener("resize", onResize);
  clearTimeout(resizeTimer);
  docked.value = false;
});
</script>

<style lang="scss" scoped>
.site-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 40; // above page content, below the welcome screen (99)
  height: var(--nav-height);
  color: var(--text-on-surface-default);
}

.site-nav-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background-color: var(--nav-background);
  -webkit-backdrop-filter: blur(var(--nav-blur));
  backdrop-filter: blur(var(--nav-blur));
  // Tint, blur and grain all fade to nothing at the bottom: no visible edge
  -webkit-mask-image: linear-gradient(to bottom, black 60%, transparent);
  mask-image: linear-gradient(to bottom, black 60%, transparent);
  opacity: 0;
  transition: opacity 250ms ease;

  .is-scrolled & {
    opacity: 1;
  }
}

// Same two-column layout as the hero below, so the docked button lines up
// with the hero's right column at every screen width
.site-nav-inner {
  position: relative;
  z-index: 1; // links and the docked button sit above the blur layer
  height: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--scale-40);
}

.site-nav-left {
  flex: 0 1 452px;
  min-width: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--scale-20);
  white-space: nowrap;

  @include respond-width($w-s) {
    flex: 1 1 auto;
  }
}

.site-nav-home {
  display: inline-flex;
  color: inherit;
  text-decoration: none;

  &:focus-visible {
    outline: 1px solid var(--border-on-surface-alt);
    outline-offset: 2px;
  }
}

.site-nav-links {
  display: flex;
  gap: 30px;

  // Same text roll on hover as the other links (no arrow)
  a {
    display: inline-flex;
    color: inherit;
    text-decoration: none;

    &:focus-visible {
      outline: 1px solid var(--border-on-surface-alt);
      outline-offset: 2px;
    }
  }
}

.site-nav-dock {
  flex: 0 0 440px;
  display: flex;
  align-items: center;
  visibility: hidden;

  .is-docked & {
    visibility: visible;
  }

  // Below ~820px the right column would overlap the nav links, so the button
  // doesn't dock there yet (mobile layout waiting for Tomas's decision)
  // Pages without a hero button also skip it here for now.
  @media (max-width: 820px) {
    display: none;
  }
}
</style>
