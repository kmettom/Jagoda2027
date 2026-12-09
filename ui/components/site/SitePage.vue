<!--
  Shared frame for every page: grain background, fixed nav, footer, and the
  scroll helpers. Pages put their sections inside.

  heroButtonSelector: on pages whose hero has a Contact button (the homepage),
  the nav copy docks when that button scrolls under the nav. Without it, the
  nav shows its Contact button from the start.
-->
<template>
  <div class="site-page">
    <GrainBackground />
    <slot />
    <SiteFooter :divider="footerDivider" />
    <!-- After the content, so the hero's Contact button exists when the nav starts watching it -->
    <SiteNav :hero-button-selector="heroButtonSelector" />
  </div>
</template>

<script setup lang="ts">
import GrainBackground from "~/components/common/GrainBackground.vue";
import SiteFooter from "~/components/site/SiteFooter.vue";
import SiteNav from "~/components/site/SiteNav.vue";

withDefaults(
  defineProps<{ heroButtonSelector?: string; footerDivider?: boolean }>(),
  { heroButtonSelector: undefined, footerDivider: true },
);

// Section links (#projects, #about) scroll smoothly via Canvas3
useAnchorScroll();
// Makes sure the page settles exactly at the top, aligned with the fixed nav
useScrollTopSnap();
</script>

<style lang="scss" scoped>
// Transparent on purpose: the page colour + grain come from <GrainBackground>,
// which sits behind everything. A background here would hide the grain.
.site-page {
  min-height: 100vh;
  color: var(--text-on-surface-default);
}
</style>
