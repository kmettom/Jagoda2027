<!--
  Figma "Link": paragraph text + small arrow.
  Hover / keyboard focus: same text roll + arrow swap as the buttons
  (see "Hover animations" in global.scss).
  Web addresses open in a new tab; mailto:/tel: open the mail or phone app.
-->
<template>
  <NuxtLink
    :to="href"
    class="arrow-link hover-roll text-body-sm"
    :target="isExternal ? '_blank' : undefined"
    :rel="isExternal ? 'noopener' : undefined"
  >
    <RollText :text="label" />
    <ArrowSwap class="arrow-link-icon" />
  </NuxtLink>
</template>

<script setup lang="ts">
import RollText from "~/components/common/RollText.vue";
import ArrowSwap from "~/components/common/ArrowSwap.vue";

const props = defineProps<{ label: string; href: string }>();
const isExternal = computed(() => /^https?:\/\//.test(props.href));
</script>

<style lang="scss" scoped>
.arrow-link {
  display: inline-flex;
  align-items: center;
  gap: var(--scale-12);
  color: var(--text-on-surface-default);
  text-decoration: none;
  white-space: nowrap;

  &:focus-visible {
    outline: 1px solid var(--border-on-surface-alt);
    outline-offset: 2px;
  }
}

// In Figma the arrow sits in a 8×10 box, aligned to its bottom
.arrow-link-icon {
  margin-top: 2px;
}
</style>
