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
  gap: 4px;
  border: 1px solid var(--rule);
  border-radius: var(--radius-sm);
  background: var(--card);
  color: var(--fg);
  font-family: var(--font-sans);
  white-space: nowrap;
}

/* Sizes */
.chip--sm {
  padding: 1px 5px;
  font-size: 11px;
  line-height: 16px;
}
.chip--md {
  padding: 3px 7px;
  font-size: 12px;
  line-height: 16px;
}
.chip--lg {
  padding: 3px 9px;
  font-size: 14px;
  line-height: 20px;
}

/* Variants */
.chip--accent {
  border-color: var(--accent);
  color: var(--accent);
}
</style>
