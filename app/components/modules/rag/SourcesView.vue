<script setup lang="ts">
/** RAG — Sources view: renders retrieved document source chips + descriptions. */
defineProps<{ sources: string[] }>()
</script>

<template>
    <div class="space-y-2">
        <div v-if="sources.length" class="space-y-1.5">
            <div v-for="(src, i) in sources" :key="i"
                class="flex items-start gap-2.5 rounded-md border border-slate-100 bg-slate-50 px-3 py-2">
                <v-icon size="x-small" color="primary" class="mt-0.5 shrink-0">mdi-file-document-outline</v-icon>
                <div class="min-w-0">
                    <p class="text-xs font-medium text-slate-700">{{ src }}</p>
                    <p class="text-[11px] text-slate-400 mt-0.5">Retrieved document source</p>
                </div>
                <v-chip size="x-small" variant="flat" color="primary" class="ml-auto shrink-0">
                    Source {{ i + 1 }}
                </v-chip>
            </div>
        </div>
        <p v-else class="text-xs text-slate-400 italic">No source documents retrieved.</p>
    </div>
</template>
