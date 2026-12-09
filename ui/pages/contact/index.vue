<!-- Figma "Contact" (2086:329), 1440px design width -->
<template>
  <SitePage>
    <section class="contact page-container">
      <div class="contact-side">
        <h1 class="text-body-sm-bold">{{ contactContent.label }}</h1>
        <!-- TODO: swap for Jagoda's portrait -->
        <ImagePlaceholder
          class="contact-image"
          shape="square"
          label="Portrait of Jagoda"
        />
      </div>

      <div class="contact-main">
        <div class="contact-group">
          <div ref="availabilityReveal">
            <RevealText
              class="text-body-sm"
              :text="contactContent.availability"
            />
          </div>
          <div class="contact-lists">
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

        <div class="contact-group">
          <div ref="introReveal">
            <RevealText class="text-body-sm" :text="contactContent.intro" />
          </div>
          <ContactForm
            :fields="contactContent.fields"
            :submit-label="contactContent.submitLabel"
          />
        </div>
      </div>
    </section>
  </SitePage>
</template>

<script setup lang="ts">
import SitePage from "~/components/site/SitePage.vue";
import InfoList from "~/components/site/InfoList.vue";
import ContactForm from "~/components/contact/ContactForm.vue";
import ImagePlaceholder from "~/components/common/ImagePlaceholder.vue";
import RevealText from "~/components/common/RevealText.vue";
import { homeContent } from "~/constants/homeContent";
import { contactContent } from "~/constants/contactContent";

useSeoMeta({
  title: contactContent.seo.title,
  description: contactContent.seo.description,
  ogTitle: contactContent.seo.title,
  ogDescription: contactContent.seo.description,
});

// Line reveal: the first text is on screen at load; the second plays when it
// comes into view (straight away on screens tall enough to show it)
const availabilityReveal = ref<HTMLElement | null>(null);
const introReveal = ref<HTMLElement | null>(null);
useLineReveal(availabilityReveal, { trigger: "load" });
useLineReveal(introReveal, { trigger: "view", threshold: 0.2 });
</script>

<style lang="scss" scoped>
// Same frame as the homepage "About": 100px above, label + 210px image on the
// left, 440px column on the right. Stacks the same way on small screens.
.contact {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--scale-40);
  // Figma: 48px top row (where the nav sits) + 100px
  padding-top: calc(48px + var(--scale-100));
  color: var(--text-on-surface-default);

  @include respond-width($w-s) {
    flex-direction: column;
    padding-top: calc(48px + 60px);
  }
}

// Figma: image 20px below the 21px label
.contact-side {
  display: flex;
  flex-direction: column;
  gap: var(--scale-20);
  width: 210px;
}

.contact-image {
  width: 210px;
}

.contact-main {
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

.contact-group {
  display: flex;
  flex-direction: column;
  gap: var(--scale-20);
}

// Two 210px columns, 20px apart (same as the homepage lists)
.contact-lists {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 210px));
  gap: var(--scale-20);
}
</style>
