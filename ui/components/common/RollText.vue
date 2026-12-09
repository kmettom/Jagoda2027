<!--
  Text that "rolls" on hover: shown once to screen readers, duplicated for the
  animation. Styles live in global.scss ("Hover animations"); the parent link or
  button needs the class "hover-roll".
-->
<template>
  <span class="roll">
    <span class="roll-track">
      <span class="roll-line">{{ text }}</span>
      <span class="roll-line" aria-hidden="true">{{ text }}</span>
    </span>
  </span>
</template>

<script setup lang="ts">
defineProps<{ text: string }>();
</script>
