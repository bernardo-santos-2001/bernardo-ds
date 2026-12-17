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
  gap: var(--bernardo-ds-size-sm);
  border: 1px solid var(--bernardo-ds-rule);
  border-radius: var(--bernardo-ds-radius);
  background: var(--bernardo-ds-card);
  color: var(--bernardo-ds-fg);
  font-family: var(--bernardo-ds-font-sans);
  font-weight: 500;
  line-height: 1.5;
  text-decoration: none;
  cursor: pointer;
  transition:
    border-color 0.15s,
    box-shadow 0.15s;
}

.btn:hover {
  border-color: var(--bernardo-ds-fg-soft);
}

.btn:focus-visible {
  outline: 2px solid var(--bernardo-ds-accent);
  outline-offset: 2px;
}

/* Sizes */
.btn--sm {
  padding: var(--bernardo-ds-size-xs) var(--bernardo-ds-size-md);
  font-size: var(--bernardo-ds-text-sm);
}
.btn--md {
  padding: var(--bernardo-ds-size-sm) var(--bernardo-ds-size-lg);
  font-size: var(--bernardo-ds-text-md);
}
.btn--lg {
  padding: var(--bernardo-ds-size-md) var(--bernardo-ds-size-xl);
  font-size: var(--bernardo-ds-text-lg);
}

/* Variants */
.btn--primary {
  border-color: var(--bernardo-ds-accent);
  background: var(--bernardo-ds-accent);
  color: var(--bernardo-ds-on-accent);
}
.btn--cta {
  border-color: var(--bernardo-ds-fg);
  background: var(--bernardo-ds-fg);
  color: var(--bernardo-ds-bg);
}

/* An inner line on hover, like the painted border of a tile */
.btn--primary:hover {
  border-color: var(--bernardo-ds-accent);
  box-shadow:
    inset 0 0 0 2px var(--bernardo-ds-accent),
    inset 0 0 0 3px var(--bernardo-ds-on-accent);
}
.btn--cta:hover {
  border-color: var(--bernardo-ds-fg);
  box-shadow:
    inset 0 0 0 2px var(--bernardo-ds-fg),
    inset 0 0 0 3px var(--bernardo-ds-bg);
}

.btn--ghost {
  border-color: transparent;
  background: transparent;
  text-decoration: underline;
  text-decoration-color: var(--bernardo-ds-rule);
  text-underline-offset: 0.25em;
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
