<script setup lang="ts">
/**
 * ModuleCardShell — reusable card wrapper used by all module response cards.
 * Provides a colored top-accent border, consistent header row, and named slots.
 *
 * Slots:
 *  - default          → main card content (view area)
 *  - header-badge     → optional right-hand badge (HS code chip, source count, etc.)
 *  - actions          → action buttons + quick-reply chips
 */

export type AccentColor = 'slate' | 'blue' | 'green' | 'purple' | 'orange' | 'teal'

const ACCENT_CLASSES: Record<AccentColor, string> = {
    slate: 'border-t-[3px] border-t-slate-400',
    blue: 'border-t-[3px] border-t-blue-500',
    green: 'border-t-[3px] border-t-green-500',
    purple: 'border-t-[3px] border-t-purple-500',
    orange: 'border-t-[3px] border-t-orange-500',
    teal: 'border-t-[3px] border-t-teal-500',
}

const ICON_COLOR: Record<AccentColor, string> = {
    slate: 'text-slate-500',
    blue: 'text-blue-500',
    green: 'text-green-500',
    purple: 'text-purple-500',
    orange: 'text-orange-500',
    teal: 'text-teal-500',
}

const props = withDefaults(
    defineProps<{
        accent?: AccentColor
        icon: string
        title: string
        status?: string | null
    }>(),
    { accent: 'slate', status: null },
)

const accentClass = computed(() => ACCENT_CLASSES[props.accent])
const iconColorClass = computed(() => ICON_COLOR[props.accent])
</script>

<template>
    <v-card variant="outlined" class="rounded-lg border-slate-200 overflow-hidden" :class="accentClass">
        <v-card-text class="p-3 sm:p-4 space-y-3">
            <!-- Header -->
            <div class="flex items-center gap-2 flex-wrap min-w-0">
                <v-icon :class="iconColorClass" size="small">{{ icon }}</v-icon>
                <span
                    class="text-[11px] sm:text-xs font-semibold uppercase tracking-wide text-slate-600 truncate max-w-full">{{
                    title }}</span>
                <ModulesSharedModuleStatusChip :status="status" class="shrink-0" />
                <div class="sm:ml-auto w-full sm:w-auto flex items-center justify-end gap-1.5 shrink-0 grow">
                    <slot name="header-badge" />
                </div>
            </div>

            <!-- Main content -->
            <slot />

            <!-- Actions (buttons + quick replies) -->
            <div v-if="$slots.actions" class="pt-1 space-y-2">
                <slot name="actions" />
            </div>
        </v-card-text>
    </v-card>
</template>
