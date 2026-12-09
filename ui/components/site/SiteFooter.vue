<!--
  Figma "Footer" (2086:206). Project pages (2086:326) have no line of their
  own: the project list above already ends with one (divider = false).
-->
<template>
  <footer
    class="site-footer page-container"
    :class="{ 'no-divider': !divider }"
  >
    <p class="site-footer-inner text-caption">{{ homeContent.footer }}</p>
  </footer>
</template>

<script setup lang="ts">
import { homeContent } from "~/constants/homeContent";

withDefaults(defineProps<{ divider?: boolean }>(), { divider: true });
</script>

<style lang="scss" scoped>
// 40px above, 20px below; line on top, 20px gap to the text
.site-footer {
  padding-top: var(--scale-40);
  padding-bottom: var(--scale-20);
}

.site-footer-inner {
  padding-top: var(--scale-20);
  border-top: 1px solid var(--border-on-surface-default);
  white-space: pre;

  .no-divider & {
    padding-top: 0;
    border-top: 0;
  }
  color: var(--text-on-surface-default);

  @include respond-width($w-xs) {
    white-space: pre-wrap;
  }
}
</style>
