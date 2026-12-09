<!--
  Top of a project page (Figma 2086:225): details on the left, description and
  "Visit website" on the right. Filled from the project's Details in Sanity.
-->
<template>
  <header class="project-intro">
    <ProjectMeta
      class="project-intro-meta"
      :name="project.title"
      :service="project.services?.join(', ')"
      :year="project.year"
      :context="project.context"
    />
    <div class="project-intro-main">
      <div ref="descriptionReveal" class="project-intro-text text-body-sm">
        <RevealText
          v-for="(paragraph, i) in paragraphs"
          :key="i"
          :text="paragraph"
        />
      </div>
      <ArrowButton
        v-if="project.website?.url"
        :label="project.website.label || 'Visit website'"
        :href="project.website.url"
      />
    </div>
  </header>
</template>

<script setup lang="ts">
import ArrowButton from "~/components/common/ArrowButton.vue";
import RevealText from "~/components/common/RevealText.vue";
import ProjectMeta from "~/components/site/ProjectMeta.vue";
import type { ProjectData } from "~/sanity/projectTypes";

const props = defineProps<{ project: ProjectData }>();

// Paragraphs are separated by an empty line in the Studio
const paragraphs = computed(() =>
  props.project.shortDescription
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean),
);

const descriptionReveal = ref<HTMLElement | null>(null);
useLineReveal(descriptionReveal, { trigger: "load" });
</script>

<style lang="scss" scoped>
// 40px above and below; 555px details, 440px column on the right
.project-intro {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--scale-40);
  padding: var(--scale-40) 0;

  @include respond-width($w-s) {
    flex-direction: column;
    gap: var(--scale-20);
  }
}

.project-intro-meta {
  flex: 0 1 555px;
  min-width: 0;

  @include respond-width($w-s) {
    flex: none;
  }
}

.project-intro-main {
  flex: 0 0 440px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--scale-40);

  @include respond-width($w-s) {
    flex: none;
    width: 100%;
    max-width: 440px;
  }
}

// An empty 14px line between paragraphs = 21px
.project-intro-text {
  display: flex;
  flex-direction: column;
  gap: 21px;
  color: var(--text-on-surface-default);
}
</style>
