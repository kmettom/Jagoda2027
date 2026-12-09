<!-- Grey box standing in for an image until the real content arrives -->
<template>
  <div
    class="image-placeholder"
    :class="`image-placeholder--${shape}`"
    role="img"
    :aria-label="label"
  />
</template>

<script setup lang="ts">
withDefaults(defineProps<{ shape?: "wide" | "square"; label?: string }>(), {
  shape: "square",
  label: "Image placeholder",
});
</script>

<style lang="scss" scoped>
.image-placeholder {
  background-color: var(--border-on-surface-default);
  height: auto;
  min-width: 0;

  // Figma sizes: wide 325×210, square 210×210. They shrink together on
  // narrower screens (flex-shrink follows the base width) and keep their shape.
  &--wide {
    flex: 0 1 325px;
    aspect-ratio: 325 / 210;
  }
  &--square {
    flex: 0 1 210px;
    aspect-ratio: 1;
  }
}
</style>
