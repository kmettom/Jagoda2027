<!-- Figma "Project" (2086:58): list of project rows -->
<template>
  <section id="projects" class="projects page-container" aria-label="Projects">
    <ProjectRow
      v-for="project in homeContent.projects"
      :key="project.client"
      :project="project"
      :button-label="homeContent.projectButtonLabel"
    />
  </section>
</template>

<script setup lang="ts">
import ProjectRow from "~/components/home/ProjectRow.vue";
import { homeContent } from "~/constants/homeContent";
</script>

<style lang="scss" scoped>
// Only the first row has a line on top; every row has one below
.projects :deep(.project-row:first-child) {
  border-top: 1px solid var(--border-on-surface-default);
}
</style>
