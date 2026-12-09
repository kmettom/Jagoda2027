<!--
  Section "Text" (Figma 2086:239 / 251 / 259…): bold heading + text in the
  middle or right column. Optionally the contents list in the left column:
  every text heading on the page, each a link to its section.
  Lines slide up when the text comes into view (same reveal as the homepage).
-->
<template>
  <section
    :id="sectionAnchor(block._key)"
    class="project-text"
    :class="`project-text--${block.column}`"
  >
    <nav
      v-if="block.showContents && contents.length"
      class="project-contents text-body-sm"
      aria-label="Project contents"
    >
      <ul>
        <li v-for="item in contents" :key="item.key">
          <a
            :href="`#${sectionAnchor(item.key)}`"
            class="hover-roll"
            :class="{ 'is-current': item.key === block._key }"
            :aria-current="item.key === block._key ? 'location' : undefined"
          >
            <RollText :text="item.heading" />
          </a>
        </li>
      </ul>
    </nav>

    <div ref="textReveal" class="project-text-main text-body-sm">
      <h2 class="text-body-sm-bold">{{ block.heading }}</h2>
      <!-- Screen readers read the text once; the visible copy is animated -->
      <div class="sr-only"><SanityContent :value="block.body" /></div>
      <div class="project-text-body" aria-hidden="true">
        <SanityContent :value="block.body" :components="revealComponents" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { h } from "vue";
import type { PortableTextComponents } from "@portabletext/vue";
import RollText from "~/components/common/RollText.vue";
import {
  sectionAnchor,
  type ProjectTextBlockData,
} from "~/sanity/projectTypes";

defineProps<{
  block: ProjectTextBlockData;
  contents: { key: string; heading: string }[];
}>();

// Visible copy: each paragraph / subheading gets the reveal class
const revealComponents: PortableTextComponents = {
  block: {
    normal: (_, { slots }) =>
      h("p", { class: "reveal-visual" }, slots.default?.()),
    h3: (_, { slots }) =>
      h("h3", { class: "reveal-visual text-body-sm-bold" }, slots.default?.()),
  },
};

const textReveal = ref<HTMLElement | null>(null);
useLineReveal(textReveal, { trigger: "view", threshold: 0.2 });
</script>

<style lang="scss" scoped>
// 40px below every block
.project-text {
  @include project-grid;
  padding-bottom: var(--scale-40);
  color: var(--text-on-surface-default);
}

.project-text-main {
  grid-row: 1;
  display: flex;
  flex-direction: column;
  gap: var(--scale-12);

  .project-text--middle & {
    grid-column: 2;
  }
  .project-text--right & {
    grid-column: 3;
  }

  @include respond-width($w-s) {
    .project-text--middle &,
    .project-text--right & {
      grid-column: 1;
    }
    max-width: 440px;
  }
}

// Figma: an empty line between paragraphs; a subheading sits right on its text
.project-text-body {
  :deep(p + p),
  :deep(* + h3) {
    margin-top: 1lh;
  }
  :deep(strong) {
    font-weight: 700;
  }
  :deep(a) {
    color: inherit;
  }
}

// Contents list: left column, 12px apart; the current section in bold
.project-contents {
  grid-column: 1;
  grid-row: 1;

  ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: var(--scale-12);
  }

  a {
    display: inline-flex;
    color: inherit;
    text-decoration: none;

    &.is-current {
      font-weight: 700;
    }

    &:focus-visible {
      outline: 1px solid var(--border-on-surface-alt);
      outline-offset: 2px;
    }
  }

  // Not enough room on small screens
  @include respond-width($w-s) {
    display: none;
  }
}
</style>
