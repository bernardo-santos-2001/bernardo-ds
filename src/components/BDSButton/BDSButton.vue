<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="disabled ? undefined : href"
    :role="href && disabled ? 'link' : undefined"
    :aria-disabled="href && disabled ? true : undefined"
    :type="href ? undefined : type"
    :disabled="href ? undefined : disabled"
    :class="['btn', `btn--${variant}`, `btn--${size}`, { 'btn--disabled': disabled }]"
    @click="disabled || emit('click', $event)"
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

const emit = defineEmits<{ click: [event: MouseEvent] }>();
</script>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  background: var(--card);
  color: var(--fg);
  font-family: var(--font-sans);
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition:
    border-color 0.15s,
    box-shadow 0.15s;
}

.btn:hover {
  border-color: var(--fg-soft);
}

.btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* Sizes */
.btn--sm {
  padding: 5px 11px;
  font-size: 13px;
  line-height: 20px;
}
.btn--md {
  padding: 9px 15px;
  font-size: 14px;
  line-height: 20px;
}
.btn--lg {
  padding: 11px 19px;
  font-size: 16px;
  line-height: 24px;
}

/* Variants */
.btn--primary {
  border-color: var(--accent);
  background: var(--accent);
  color: var(--on-accent);
}
.btn--cta {
  border-color: var(--fg);
  background: var(--fg);
  color: var(--bg);
}

/* An inner line on hover, like the painted border of a tile */
.btn--primary:hover {
  border-color: var(--accent);
  box-shadow:
    inset 0 0 0 2px var(--accent),
    inset 0 0 0 3px var(--on-accent);
}
.btn--cta:hover {
  border-color: var(--fg);
  box-shadow:
    inset 0 0 0 2px var(--fg),
    inset 0 0 0 3px var(--bg);
}

.btn--ghost {
  border-color: transparent;
  background: transparent;
  text-decoration: underline;
  text-decoration-color: var(--rule);
  text-underline-offset: 4px;
}
.btn--ghost:hover {
  border-color: transparent;
  text-decoration-color: currentColor;
}

.btn--disabled {
  opacity: 0.4;
  pointer-events: none;
}
</style>
