<template>
  <span :class="['chip', `chip--${variant}`, `chip--${size}`]">
    <slot name="icon" />
    <span class="chip__label">{{ label }}</span>
  </span>
</template>

<script setup lang="ts">
import { chipDefaults } from './BDSChip.props'
import type { ChipProps } from './BDSChip.props'

withDefaults(defineProps<ChipProps>(), chipDefaults)
</script>

<style scoped>
.chip {
  display:        inline-flex;
  align-items:    center;
  gap:            6px;
  padding:        6px 12px;
  border:         1px solid var(--rule);
  border-radius:  999px;
  background:     var(--card);
  font-family:    var(--font-mono);
  font-size:      13px;
  line-height:    1;
  white-space:    nowrap;
  cursor:         default;
  user-select:    none;
  transition:     border-color 0.15s, color 0.15s, transform 0.15s;
}

.chip:hover {
  border-color: var(--accent);
  color:        var(--accent);
  transform:    translateY(-1px);
}

/* Sizes */
.chip--sm { font-size: 11px; padding: 4px 10px; }
.chip--md { font-size: 13px; padding: 6px 12px; }
.chip--lg { font-size: 15px; padding: 8px 16px; }

/* Variants */
.chip--accent {
  background:   var(--accent);
  border-color: var(--accent);
  color:        #fff;
}
.chip--accent:hover {
  background:   var(--accent);
  border-color: var(--accent);
  color:        #fff;
  opacity:      0.88;
  transform:    translateY(-1px);
}
</style>