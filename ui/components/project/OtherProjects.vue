<!--
  Bottom of a project page (Figma 2086:276): the other projects, one row each,
  in the order set in Sanity. Lines above the first row and below every row.
-->
<template>
  <section class="other-projects" aria-label="Other projects">
    <article
      v-for="item in projects"
      :key="item.slug"
      class="other-projects-row"
    >
      <ProjectMeta
        :name="item.title"
        :service="item.services?.join(', ')"
        :year="item.year"
        :context="item.context"
      />
      <ArrowButton :label="buttonLabel" :href="`/projects/${item.slug}`" />
    </article>
  </section>
</template>

<script setup lang="ts">
import ArrowButton from "~/components/common/ArrowButton.vue";
import ProjectMeta from "~/components/site/ProjectMeta.vue";
import type { ProjectSummary } from "~/sanity/projectTypes";

defineProps<{ projects: ProjectSummary[]; buttonLabel: string }>();
</script>

<style lang="scss" scoped>
.other-projects-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--scale-20);
  padding: var(--scale-20) 0;
  border-bottom: 1px solid var(--border-on-surface-default);

  &:first-child {
    border-top: 1px solid var(--border-on-surface-default);
  }

  @include respond-width($w-xs) {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
