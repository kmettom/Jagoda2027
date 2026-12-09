<!-- Small caps label with a list underneath (Skills, Tools, Contact, Social) -->
<template>
  <div class="info-list">
    <h3 class="text-caption-caps">{{ label }}</h3>
    <ul class="info-list-items">
      <li v-for="item in items" :key="itemKey(item)">
        <ArrowLink
          v-if="typeof item !== 'string'"
          :label="item.label"
          :href="item.href"
        />
        <span v-else class="text-body-sm">{{ item }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import ArrowLink from "~/components/common/ArrowLink.vue";
import type { HomeLink } from "~/constants/homeContent";

defineProps<{ label: string; items: (string | HomeLink)[] }>();

const itemKey = (item: string | HomeLink) =>
  typeof item === "string" ? item : item.label;
</script>

<style lang="scss" scoped>
.info-list {
  display: flex;
  flex-direction: column;
  gap: var(--scale-8);
  color: var(--text-on-surface-default);
}

.info-list-items {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--scale-12);

  li {
    display: flex;
  }
}
</style>
