<!-- Figma "About" (2086:140) -->
<template>
  <section id="about" class="about page-container">
    <div class="about-side">
      <h2 class="text-body-sm-bold">{{ homeContent.aboutLabel }}</h2>
      <!-- TODO: swap for Jagoda's portrait -->
      <ImagePlaceholder
        class="about-image"
        shape="square"
        label="Portrait of Jagoda"
      />
    </div>

    <div class="about-main">
      <!-- Lines slide up once, when ~20% of the text is in view -->
      <div ref="bioReveal" class="about-bio text-body-sm">
        <RevealText
          v-for="(paragraph, i) in homeContent.bio"
          :key="i"
          :text="paragraph"
        />
      </div>

      <div class="about-lists">
        <InfoList
          :label="homeContent.skillsLabel"
          :items="homeContent.skills"
        />
        <InfoList :label="homeContent.toolsLabel" :items="homeContent.tools" />
      </div>

      <div id="contact" class="about-lists">
        <InfoList
          :label="homeContent.contactLabel"
          :items="homeContent.contactLinks"
        />
        <InfoList
          :label="homeContent.socialLabel"
          :items="homeContent.socialLinks"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ImagePlaceholder from "~/components/common/ImagePlaceholder.vue";
import InfoList from "~/components/site/InfoList.vue";
import RevealText from "~/components/common/RevealText.vue";
import { homeContent } from "~/constants/homeContent";

const bioReveal = ref<HTMLElement | null>(null);
useLineReveal(bioReveal, { trigger: "view", threshold: 0.2 });
</script>

<style lang="scss" scoped>
// 100px above; "About" + 210px image on the left, 440px text column on the right
.about {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--scale-40);
  padding-top: var(--scale-100);
  color: var(--text-on-surface-default);

  @include respond-width($w-s) {
    flex-direction: column;
    padding-top: 60px;
  }
}

.about-side {
  display: flex;
  flex-direction: column;
  gap: 53px; // image starts 74px below the top of "About" (21px label + 53px)
  width: 210px;

  @include respond-width($w-s) {
    gap: var(--scale-20);
  }
}

.about-image {
  width: 210px;
}

.about-main {
  flex: 0 0 440px;
  display: flex;
  flex-direction: column;
  gap: var(--scale-40);

  @include respond-width($w-s) {
    flex: none;
    width: 100%;
    max-width: 440px;
  }
}

// Figma uses an empty 14px line between paragraphs = 21px
.about-bio {
  display: flex;
  flex-direction: column;
  gap: 21px;
}

// Two 210px columns, 20px apart
.about-lists {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 210px));
  gap: var(--scale-20);
}
</style>
