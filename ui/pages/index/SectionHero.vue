<!--
  Figma "Hero" (2086:41). The name + menu row now lives in the fixed nav
  (components/site/SiteNav.vue); this keeps the right-hand intro column.
-->
<template>
  <header class="hero page-container" :class="{ 'is-docked': docked }">
    <div class="hero-intro">
      <!-- Lines slide up once, on page load -->
      <div ref="introReveal">
        <RevealText as="h1" class="text-body-sm" :text="homeContent.intro" />
      </div>
      <ul class="hero-skills text-body-sm" aria-label="Skills">
        <li v-for="skill in homeContent.skills" :key="skill">{{ skill }}</li>
      </ul>
      <!-- Watched by SiteNav: when it scrolls up to the nav, the copy in the nav takes over -->
      <div id="hero-contact" class="hero-contact">
        <ArrowButton
          :label="homeContent.contactButton.label"
          :href="homeContent.contactButton.href"
        />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import ArrowButton from "~/components/common/ArrowButton.vue";
import RevealText from "~/components/common/RevealText.vue";
import { homeContent } from "~/constants/homeContent";

const introReveal = ref<HTMLElement | null>(null);
useLineReveal(introReveal, { trigger: "load" });

const docked = useContactDocked();
</script>

<style lang="scss" scoped>
// As in Figma: intro starts 20px from the top, on the same line as the nav
// links (the fixed nav floats over it). 100px bottom. Right column, 440px.
.hero {
  display: flex;
  justify-content: flex-end;
  padding-top: var(--scale-20);
  padding-bottom: var(--scale-100);
  color: var(--text-on-surface-default);

  @include respond-width($w-s) {
    padding-bottom: 60px;
  }
}

.hero-intro {
  flex: 0 0 440px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--scale-40);

  h1 {
    font-weight: 400;
  }

  @include respond-width($w-s) {
    flex: 0 1 440px;
    margin-right: auto;
  }
}

.hero-skills {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--scale-12);
}

// Keeps its space; hidden while the nav shows its copy (not below 820px)
.hero-contact {
  display: flex;

  .is-docked & {
    visibility: hidden;
  }

  // Matches the nav: no docking below 820px yet
  @media (max-width: 820px) {
    .is-docked & {
      visibility: visible;
    }
  }
}
</style>
