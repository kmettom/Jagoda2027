<!-- Project details in one row: name (bold), service, year, worked with. Gap 30px. -->
<template>
  <p class="project-meta text-body-sm">
    <span class="text-body-sm-bold">{{ name }}</span>
    <span v-for="item in details" :key="item">{{ item }}</span>
  </p>
</template>

<script setup lang="ts">
const props = defineProps<{
  name: string;
  service?: string;
  year?: string;
  context?: string;
}>();

const details = computed(() =>
  [props.service, props.year, props.context].filter((v): v is string => !!v),
);
</script>

<style lang="scss" scoped>
.project-meta {
  display: flex;
  flex-wrap: wrap;
  column-gap: 30px;
  row-gap: 4px;
  color: var(--text-on-surface-default);

  span {
    white-space: nowrap;
  }

  @include respond-width($w-xs) {
    column-gap: var(--scale-20);
  }
}
</style>
