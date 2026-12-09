<!--
  Responsive image from Sanity (the Nuxt counterpart of next/image here):
  - Sanity's image service makes each size on demand (srcset), in WebP/AVIF
    where the browser supports it (auto=format).
  - Cropped to its box around the hotspot chosen in the Studio.
  - Lazy-loaded, with a tiny blurred preview (Sanity's LQIP) until it arrives.
  - No image yet: shows the grey placeholder from the design.
-->
<template>
  <div
    class="sanity-picture"
    :style="{
      aspectRatio: ratio,
      backgroundImage: image?.lqip ? `url(${image.lqip})` : undefined,
    }"
  >
    <img
      v-if="assetRef"
      :src="url(960)"
      :srcset="srcset"
      :sizes="sizes"
      :alt="image?.alt ?? ''"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      class="sanity-picture-img"
      :class="{ 'is-loaded': loaded }"
      @load="loaded = true"
    />
    <span v-else class="sr-only">{{ image?.alt || placeholderLabel }}</span>
  </div>
</template>

<script setup lang="ts">
import type { ProjectImageData } from "~/sanity/projectTypes";

const props = withDefaults(
  defineProps<{
    image?: ProjectImageData | null;
    // Width / height of the box, e.g. 440 / 400
    ratio: number;
    // How wide the image shows on screen, for the browser to pick a size
    sizes: string;
    eager?: boolean;
    placeholderLabel?: string;
  }>(),
  { image: null, eager: false, placeholderLabel: "Image placeholder" },
);

const WIDTHS = [320, 480, 640, 960, 1280, 1800];
const { config } = useSanity();
const loaded = ref(false);
const assetRef = computed(() => props.image?.asset?._ref);

// "image-<id>-<w>x<h>-<format>" → cdn.sanity.io URL
const url = (width: number) => {
  if (!assetRef.value) return "";
  const [, id, dims, format] = assetRef.value.split("-");
  const height = Math.round(width / props.ratio);
  const params = new URLSearchParams({
    w: String(width),
    h: String(height),
    fit: "crop",
    auto: "format",
    q: "80",
  });
  const hotspot = props.image?.hotspot;
  if (hotspot) {
    params.set("crop", "focalpoint");
    params.set("fp-x", hotspot.x.toFixed(3));
    params.set("fp-y", hotspot.y.toFixed(3));
  }
  return `https://cdn.sanity.io/images/${config.projectId}/${config.dataset}/${id}-${dims}.${format}?${params}`;
};

const srcset = computed(() =>
  assetRef.value ? WIDTHS.map((w) => `${url(w)} ${w}w`).join(", ") : undefined,
);
</script>

<style lang="scss" scoped>
.sanity-picture {
  position: relative;
  width: 100%;
  overflow: hidden;
  background-color: var(--border-on-surface-default);
  background-size: cover;
  background-position: center;
}

.sanity-picture-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 400ms ease;

  &.is-loaded {
    opacity: 1;
  }
}
</style>
