<script setup lang="ts">
/**
 * OCR response type: JSON. Tries JSON.parse; else parses "Key: Value" lines. One file per type.
 */
const props = defineProps<{ content: string }>()

const parsed = computed(() => {
  const text = props.content?.trim() || ''
  if (!text) return null
  try {
    return JSON.parse(text) as unknown
  } catch {
    const lines = text.split(/\r?\n/).filter((l) => l.trim())
    const obj: Record<string, string> = {}
    for (const line of lines) {
      const idx = line.indexOf(':')
      if (idx > 0) {
        const key = line.slice(0, idx).trim()
        const value = line.slice(idx + 1).trim()
        obj[key] = value
      }
    }
    return Object.keys(obj).length ? obj : null
  }
})

const jsonString = computed(() =>
  parsed.value != null ? JSON.stringify(parsed.value, null, 2) : '{}',
)
</script>

<template>
  <pre class="max-h-60 overflow-auto rounded-md border border-slate-200 bg-slate-50 p-3 text-left text-xs text-slate-700 whitespace-pre-wrap font-mono">{{ jsonString }}</pre>
</template>
