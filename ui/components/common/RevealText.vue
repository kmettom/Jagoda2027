<!--
  Text for the line reveal animation. Screen readers get the full text once
  (hidden copy); the visible copy is split into lines and animated.
  Put it inside an element that uses useLineReveal().
  A "\n" in the text forces a line break (where Figma has one).
-->
<template>
  <component :is="as">
    <span class="sr-only">{{ text.replace(/\n/g, " ") }}</span>
    <span class="reveal-visual" aria-hidden="true"
      ><template v-for="(part, i) in parts" :key="i"
        ><br v-if="i > 0" />{{ part }}</template
      ></span
    >
  </component>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{ text: string; as?: string }>(), {
  as: "p",
});
const parts = computed(() => props.text.split("\n"));
</script>
