<!-- Figma "Homepage" (2086:36), 1440px design width -->
<template>
  <SitePage hero-button-selector="#hero-contact">
    <SectionHero />
    <SectionProjects />
    <SectionAbout />
  </SitePage>
</template>

<script setup lang="ts">
import SitePage from "~/components/site/SitePage.vue";
import SectionHero from "~/pages/index/SectionHero.vue";
import SectionProjects from "~/pages/index/SectionProjects.vue";
import SectionAbout from "~/pages/index/SectionAbout.vue";
</script>
