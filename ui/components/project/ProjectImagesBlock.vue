<!--
  Section "Images" (Figma 2086:235 / 249 / 264): 400px-tall images on the
  3-column grid. Layouts: three side by side, one wide (middle + right), or
  one in a single column. Grey boxes until images are added in Sanity.
-->
<template>
  <section class="project-images" :class="`project-images--${block.layout}`">
    <SanityPicture
      v-for="(slot, i) in slots"
      :key="slot?._key ?? i"
      class="project-images-item"
      :image="slot"
      :ratio="block.layout === 'wide' ? 900 / 400 : 440 / 400"
      :sizes="
        block.layout === 'wide'
          ? '(max-width: 768px) 100vw, 900px'
          : '(max-width: 768px) 80vw, 440px'
      "
      placeholder-label="Project image"
    />
  </section>
</template>

<script setup lang="ts">
import SanityPicture from "~/components/common/SanityPicture.vue";
import type {
  ProjectImageData,
  ProjectImagesBlockData,
} from "~/sanity/projectTypes";

const props = defineProps<{ block: ProjectImagesBlockData }>();

// Always the number of boxes the layout needs (empty ones stay grey)
const slots = computed<(ProjectImageData | null)[]>(() => {
  const count = props.block.layout === "three" ? 3 : 1;
  return Array.from(
    { length: count },
    (_, i) => props.block.images?.[i] ?? null,
  );
});
</script>

<style lang="scss" scoped>
// 40px below every block
.project-images {
  @include project-grid;
  row-gap: var(--scale-20);
  padding-bottom: var(--scale-40);
}

.project-images--wide .project-images-item {
  grid-column: 2 / 4;
}
.project-images--left .project-images-item {
  grid-column: 1;
}
.project-images--middle .project-images-item {
  grid-column: 2;
}
.project-images--right .project-images-item {
  grid-column: 3;
}

@include respond-width($w-s) {
  .project-images .project-images-item {
    grid-column: 1;
  }

  // Three images: one row you can swipe sideways, as on the homepage
  .project-images--three {
    display: flex;
    gap: var(--scale-12);
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    margin: 0 calc(var(--page-gutter) * -1);
    padding-left: var(--page-gutter);
    padding-right: var(--page-gutter);
    scroll-padding: 0 var(--page-gutter);

    &::-webkit-scrollbar {
      display: none;
    }

    .project-images-item {
      flex: 0 0 80%;
      scroll-snap-align: start;
    }
  }
}
</style>
