<template>
  <span :class="['chip', `chip--${variant}`, `chip--${size}`]">
    <slot name="icon" />
    <span>{{ label }}</span>
  </span>
</template>

<script setup lang="ts">
import { chipDefaults } from "./BDSChip.props";
import type { ChipProps } from "./BDSChip.props";

withDefaults(defineProps<ChipProps>(), chipDefaults);
</script>

<style scoped>
.chip {
  display: inline-flex;
  align-items: center;
  gap: var(--bernardo-ds-size-xs);
  border: 1px solid var(--bernardo-ds-rule);
  border-radius: var(--bernardo-ds-radius-sm);
  background: var(--bernardo-ds-card);
  color: var(--bernardo-ds-fg);
  font-family: var(--bernardo-ds-font-sans);
  line-height: 1.5;
  white-space: nowrap;
}

/* Sizes */
.chip--sm {
  padding: 0 var(--bernardo-ds-size-xs);
  font-size: var(--bernardo-ds-text-sm);
}
.chip--md {
  padding: var(--bernardo-ds-size-xs) var(--bernardo-ds-size-sm);
  font-size: var(--bernardo-ds-text-sm);
}
.chip--lg {
  padding: var(--bernardo-ds-size-xs) var(--bernardo-ds-size-md);
  font-size: var(--bernardo-ds-text-md);
}

/* Variants */
.chip--accent {
  border-color: var(--bernardo-ds-accent);
  color: var(--bernardo-ds-accent);
}
</style>
