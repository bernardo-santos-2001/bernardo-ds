<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="href ? undefined : type"
    :disabled="disabled || undefined"
    :class="[
      'btn',
      `btn--${variant}`,
      `btn--${size}`,
      { 'btn--disabled': disabled },
    ]"
    @click="emit('click')"
  >
    <slot name="icon-left" />
    <span>{{ label }}</span>
    <slot name="icon-right" />
  </component>
</template>

<script setup lang="ts">
import { buttonDefaults } from "./BDSButton.props";
import type { ButtonProps } from "./BDSButton.props";

withDefaults(defineProps<ButtonProps>(), buttonDefaults);

const emit = defineEmits<{ click: [] }>();
</script>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border-radius: 999px;
  border: 1px solid var(--rule);
  background: var(--card);
  color: var(--fg);
  font-family: var(--font-sans);
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  transition:
    transform 0.15s,
    border-color 0.15s,
    background 0.15s,
    opacity 0.15s;
}

.btn:hover {
  transform: translateY(-1px);
  border-color: var(--fg-soft);
}

/* Sizes */
.btn--sm {
  font-size: 12px;
  padding: 8px 14px;
}
.btn--md {
  font-size: 14px;
  padding: 12px 18px;
}
.btn--lg {
  font-size: 16px;
  padding: 14px 24px;
}

/* Variants */
.btn--primary {
  background: var(--accent);
  border-color: transparent;
  color: #fff;
  box-shadow: 0 8px 24px -10px color-mix(in oklab, var(--accent) 80%, black);
}
.btn--primary:hover {
  background: color-mix(in oklab, var(--accent) 92%, black);
  border-color: transparent;
}

.btn--ghost {
  background: transparent;
}

.btn--cta {
  background: var(--fg);
  border-color: var(--fg);
  color: var(--bg);
}
.btn--cta:hover {
  border-color: var(--fg);
  opacity: 0.88;
}

/* Disabled */
.btn--disabled {
  opacity: 0.38;
  pointer-events: none;
}
</style>
