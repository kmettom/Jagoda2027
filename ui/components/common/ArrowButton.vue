<!--
  Figma component "Button" (2080:628): dark box, caption text + optional arrow.
  Hover / keyboard focus: text roll + arrow swap (see "Hover animations" in global.scss).

  - With `href` it's a link (internal paths like "/contact" use Nuxt's router;
    other websites open in a new tab).
  - With `type` ("submit" / "button") it's a real <button>, e.g. in a form.
  - `active`: the page it points to is the current one. Looks the same as
    usual (as in the Figma Contact frame); screen readers hear "current page".
-->
<template>
  <button v-if="type" :type="type" class="arrow-button hover-roll text-caption">
    <RollText :text="label" />
    <ArrowSwap v-if="arrow" />
  </button>
  <NuxtLink
    v-else
    :to="href"
    class="arrow-button hover-roll text-caption"
    :aria-current="active ? 'page' : undefined"
    :target="isExternal ? '_blank' : undefined"
    :rel="isExternal ? 'noopener' : undefined"
  >
    <RollText :text="label" />
    <ArrowSwap v-if="arrow" />
  </NuxtLink>
</template>

<script setup lang="ts">
import RollText from "~/components/common/RollText.vue";
import ArrowSwap from "~/components/common/ArrowSwap.vue";

const props = withDefaults(
  defineProps<{
    label?: string;
    href?: string;
    arrow?: boolean;
    type?: "submit" | "button";
    active?: boolean;
  }>(),
  {
    label: "Contact me",
    href: "#",
    arrow: true,
    type: undefined,
    active: false,
  },
);
// Other websites open in a new tab
const isExternal = computed(() => /^https?:\/\//.test(props.href));
</script>

<style lang="scss" scoped>
.arrow-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--scale-12);
  padding: var(--scale-8) var(--scale-12);
  border: 0;
  border-radius: 0;
  background-color: var(--surface-on-surface-default);
  color: var(--text-on-surface-default-reverse);
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;

  &:focus-visible {
    outline: 1px solid var(--border-on-surface-alt);
    outline-offset: 2px;
  }
}
</style>
