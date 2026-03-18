<script setup lang="ts">
/**
 * JsonDataView — generic JSON <pre> renderer. Accepts any serialisable data object.
 */
const props = defineProps<{ data: unknown }>()
const jsonString = computed(() => JSON.stringify(props.data, null, 2))
</script>

<template>
    <pre
        class="max-h-60 overflow-auto rounded-md border border-slate-200 bg-slate-50 p-3 text-left text-xs text-slate-700 whitespace-pre-wrap font-mono leading-relaxed">{{ jsonString }}</pre>
</template>
