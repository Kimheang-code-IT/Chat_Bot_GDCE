<script setup lang="ts">
/**
 * ViewSwitcher — reusable tab bar for module response cards.
 * Same style as the OCR card inline buttons.
 */
export interface ViewOption {
    id: string
    label: string
    icon: string
}

defineProps<{
    options: ViewOption[]
    modelValue: string
}>()

defineEmits<{ 'update:modelValue': [id: string] }>()
</script>

<template>
    <div class="flex flex-wrap gap-1.5 sm:gap-1">
        <button v-for="opt in options" :key="opt.id" type="button"
            class="flex items-center gap-1.5 rounded-md px-3 py-2 sm:px-2.5 sm:py-1.5 text-xs font-medium transition-colors touch-manipulation min-h-[36px] sm:min-h-0"
            :class="modelValue === opt.id
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 active:bg-slate-300'
                " @click="$emit('update:modelValue', opt.id)">
            <v-icon :icon="opt.icon" size="x-small" />
            {{ opt.label }}
        </button>
    </div>
</template>
