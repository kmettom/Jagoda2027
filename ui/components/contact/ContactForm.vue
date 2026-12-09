<!--
  Figma "Contact" form (2086:386): underlined fields + "Send message" button.
  UI only for now: how messages are sent is still to be decided, so submitting
  does nothing yet (see onSubmit).

  Each label sits where Figma shows the field text, like a placeholder, and
  hides once something is typed. It stays a real <label> for screen readers.
-->
<template>
  <form class="contact-form" novalidate @submit.prevent="onSubmit">
    <div
      v-for="field in fields"
      :key="field.name"
      class="contact-field"
      :class="`contact-field--${field.type}`"
    >
      <textarea
        v-if="field.type === 'textarea'"
        :id="`contact-${field.name}`"
        :name="field.name"
        class="contact-control text-body-sm"
        placeholder=" "
        required
      />
      <input
        v-else
        :id="`contact-${field.name}`"
        :name="field.name"
        :type="field.type"
        :autocomplete="field.autocomplete"
        class="contact-control text-body-sm"
        placeholder=" "
        required
      />
      <label :for="`contact-${field.name}`" class="contact-label text-body-sm">
        {{ field.label }}
      </label>
    </div>

    <ArrowButton class="contact-submit" type="submit" :label="submitLabel" />
  </form>
</template>

<script setup lang="ts">
import ArrowButton from "~/components/common/ArrowButton.vue";
import type { ContactField } from "~/constants/contactContent";

defineProps<{ fields: ContactField[]; submitLabel: string }>();

// TODO: send the message once Tomas picks how (e-mail service, form host, …)
const onSubmit = () => {};
</script>

<style lang="scss" scoped>
// Fields 20px apart, button 20px below
.contact-form {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
  width: 100%;
}

// Text line (21px) + 12px below + 1px line = 34px, as in Figma
.contact-field {
  position: relative;
  width: 100%;
  padding-bottom: var(--scale-12);
  border-bottom: 1px solid var(--border-on-surface-default);
  transition: border-color 200ms ease;

  &:focus-within {
    border-bottom-color: var(--border-on-surface-alt);
  }
}

.contact-control {
  display: block;
  width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--text-on-surface-default);
  outline: none;
  appearance: none;

  &::placeholder {
    color: transparent;
  }
}

// Figma: the details label sits at the bottom of a taller field (80px above it)
.contact-field--textarea .contact-control {
  height: calc(80px + 1lh);
  resize: none;
}

.contact-label {
  position: absolute;
  left: 0;
  bottom: var(--scale-12);
  color: var(--text-on-surface-default);
  pointer-events: none;

  .contact-control:not(:placeholder-shown) + & {
    visibility: hidden;
  }
}
</style>
