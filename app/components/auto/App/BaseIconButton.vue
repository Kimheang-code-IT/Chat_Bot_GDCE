<script setup lang="ts">

import type { ComputedRef } from 'vue'
export interface BaseIconButtonProps {
  icon: string | ComputedRef<string>
  ariaLabel: string
  disabled?: boolean | ComputedRef<boolean>
  size?: string | number
  color?: string
  class?: string | string[] | Record<string, boolean>
  menu?: boolean // If true, forwards all attributes for v-menu activator
}

const props = withDefaults(
  defineProps<BaseIconButtonProps>(),
  {
    disabled: false,
    size: 'small',
    color: 'text-slate-400',
    class: '',
    menu: false,
  },
)
const emit = defineEmits<{ click: [] }>()
</script>

<template>
  <v-btn
    icon
    :size="props.size"
    variant="text"
    :class="[
      'min-h-10 min-w-10 sm:min-h-8 sm:min-w-8 hover:bg-slate-100 active:bg-slate-200 hover:text-slate-600 rounded-full sm:rounded-lg',
      props.color,
      props.class,
    ]"
    :aria-label="props.ariaLabel"
    :disabled="typeof props.disabled === 'object' && 'value' in props.disabled ? props.disabled.value : props.disabled"
    @click="emit('click')"
    v-bind="props.menu ? { ...$attrs } : {}"
  >
    <slot>
      <v-icon :icon="typeof props.icon === 'object' && 'value' in props.icon ? props.icon.value : props.icon" size="20" class="sm:text-[18px]!" />
    </slot>
  </v-btn>
</template>
