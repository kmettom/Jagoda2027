<!--
  Arrow that swaps diagonally on hover. Styles live in global.scss
  ("Hover animations"); the parent link or button needs the class "hover-roll".
-->
<template>
  <span class="swap" aria-hidden="true">
    <ArrowIcon class="swap-icon swap-icon--out" />
    <ArrowIcon class="swap-icon swap-icon--in" />
  </span>
</template>

<script setup lang="ts">
import ArrowIcon from "~/components/common/ArrowIcon.vue";
</script>
