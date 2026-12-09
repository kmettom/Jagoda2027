<!-- One project line: details + button on the left, images on the right -->
<template>
  <article class="project-row">
    <div class="project-info">
      <ProjectMeta
        :name="project.client"
        :service="project.service"
        :year="project.year"
        :context="project.context"
      />
      <ArrowButton
        class="project-button"
        :label="buttonLabel"
        :href="project.href"
      />
    </div>
    <div class="project-images">
      <!-- TODO: swap placeholders for the real project images -->
      <ImagePlaceholder
        v-for="(shape, i) in project.images"
        :key="i"
        :shape="shape"
        :label="`${project.client} image ${i + 1}`"
      />
    </div>
  </article>
</template>

<script setup lang="ts">
import ArrowButton from "~/components/common/ArrowButton.vue";
import ImagePlaceholder from "~/components/common/ImagePlaceholder.vue";
import ProjectMeta from "~/components/site/ProjectMeta.vue";
import type { HomeProject } from "~/constants/homeContent";

defineProps<{ project: HomeProject; buttonLabel: string }>();
</script>

<style lang="scss" scoped>
// Figma "Conteinr" rows (2086:60…): 20px top/bottom padding, 1px #ccc line below
.project-row {
  display: flex;
  justify-content: space-between;
  align-items: stretch;
  gap: var(--scale-20);
  padding: var(--scale-20) 0;
  border-bottom: 1px solid var(--border-on-surface-default);

  @include respond-width($w-m-s) {
    flex-direction: column;
    gap: var(--scale-20);
  }
}

.project-info {
  flex: 0 1 555px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--scale-20);

  @include respond-width($w-m-s) {
    flex: none;
    display: contents; // lets the button move below the images on small screens
  }
}

.project-images {
  flex: 0 1 785px;
  min-width: 0;
  display: flex;
  justify-content: flex-end;
  gap: var(--scale-20);

  // Tablet/mobile: images in one row you can swipe sideways, kept at Figma size
  @include respond-width($w-m-s) {
    flex: none;
    justify-content: flex-start;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    margin: 0 calc(var(--page-gutter) * -1);
    padding: 0 var(--page-gutter);
    scroll-padding: 0 var(--page-gutter);

    &::-webkit-scrollbar {
      display: none;
    }

    :deep(.image-placeholder) {
      flex-shrink: 0;
      scroll-snap-align: start;
    }
  }

  @include respond-width($w-xs) {
    gap: var(--scale-12);

    :deep(.image-placeholder--wide) {
      flex-basis: 250px;
    }
    :deep(.image-placeholder--square) {
      flex-basis: 162px;
    }
  }
}

.project-button {
  @include respond-width($w-m-s) {
    order: 3;
  }
}
</style>
