<script setup lang="ts">
/**
 * QuickReplyChips — renders suggested follow-up chips below the action buttons.
 * Clicking a chip fires it as a chat message via the injected addOcrActionMessage.
 */
defineProps<{ chips: string[] }>()

const addFollowUp = inject<(msg: string) => void>('addOcrActionMessage')

function send(chip: string) {
    addFollowUp?.(chip)
}
</script>

<template>
    <div v-if="chips.length" class="flex flex-wrap gap-1.5 pt-0.5">
        <button v-for="chip in chips" :key="chip" type="button"
            class="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 min-h-[36px] sm:min-h-[32px] text-[11px] sm:text-xs text-slate-600 hover:bg-slate-50 hover:border-slate-300 active:bg-slate-100 transition-colors cursor-pointer touch-manipulation"
            @click="send(chip)">
            <v-icon size="x-small" class="opacity-60">mdi-chevron-right</v-icon>
            <span class="text-left leading-tight py-0.5">{{ chip }}</span>
        </button>
    </div>
</template>
