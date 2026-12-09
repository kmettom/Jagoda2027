<!--
  Project page (Figma "Project / Website Example", 2086:209). Content comes
  from the "Project" document in Sanity: the intro from its Details, then its
  Sections in the order set in the Studio, then the other projects.
-->
<template>
  <SitePage v-if="project" :footer-divider="!project.others.length">
    <div class="project-page page-container">
      <ProjectIntro :project="project" />

      <template v-for="section in project.sections ?? []" :key="section._key">
        <ProjectImagesBlock
          v-if="section._type === 'projectImagesBlock'"
          :block="section"
        />
        <ProjectTextBlock
          v-else-if="section._type === 'projectTextBlock'"
          :block="section"
          :contents="contents"
        />
      </template>

      <OtherProjects
        v-if="project.others.length"
        :projects="project.others"
        :button-label="homeContent.projectButtonLabel"
      />
    </div>
  </SitePage>
</template>

<script setup lang="ts">
import SitePage from "~/components/site/SitePage.vue";
import ProjectIntro from "~/components/project/ProjectIntro.vue";
import ProjectImagesBlock from "~/components/project/ProjectImagesBlock.vue";
import ProjectTextBlock from "~/components/project/ProjectTextBlock.vue";
import OtherProjects from "~/components/project/OtherProjects.vue";
import { homeContent } from "~/constants/homeContent";
import { projectQuery } from "~/sanity/queries";
import type { ProjectData } from "~/sanity/projectTypes";

const route = useRoute();
const slug = computed(() => String(route.params.slug));

const { data: project } = await useSanityQuery<ProjectData | null>(
  projectQuery,
  { slug },
);

if (!project.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Project not found",
    fatal: true,
  });
}

// Every text section's heading, for the contents list
const contents = computed(() =>
  (project.value?.sections ?? []).flatMap((s) =>
    s._type === "projectTextBlock" ? [{ key: s._key, heading: s.heading }] : [],
  ),
);

// Page title and description from the SEO fields (with sensible fallbacks)
const { config } = useSanity();
const seo = computed(() => {
  const p = project.value;
  if (!p) return { title: "", description: "" };
  const description =
    p.seoDescription ||
    p.shortDescription.replace(/\s+/g, " ").trim().slice(0, 155);
  const ref = p.coverImage?.asset?._ref;
  let image: string | undefined;
  if (ref) {
    const [, id, dims, format] = ref.split("-");
    image = `https://cdn.sanity.io/images/${config.projectId}/${config.dataset}/${id}-${dims}.${format}?w=1200&h=630&fit=crop&auto=format`;
  }
  return {
    title: p.seoTitle || `${p.title} – Jagoda Kondratiuk`,
    description,
    image,
  };
});

useSeoMeta({
  title: () => seo.value.title,
  description: () => seo.value.description,
  ogTitle: () => seo.value.title,
  ogDescription: () => seo.value.description,
  ogImage: () => seo.value.image,
});
</script>

<style lang="scss" scoped>
// Figma: the page content starts below the 48px top row (where the nav sits)
.project-page {
  padding-top: 48px;
}
</style>
