<script setup lang="ts">
/**
 * OCR response type: table UI. Parses key: value or CSV/pipe-separated lines. One file per type.
 */
const props = defineProps<{ content: string }>()

interface TableRow {
  [key: string]: string
}

const rows = computed(() => {
  const text = props.content?.trim() || ''
  if (!text) return { headers: [] as string[], rows: [] as TableRow[] }
  const lines = text.split(/\r?\n/).filter((l) => l.trim())
  // Try "Key: Value" format (e.g. Invoice No: INV-2026-001)
  const keyValueMatch = lines.some((l) => /^[^:]+:\s*.+$/.test(l))
  if (keyValueMatch) {
    const rows: TableRow[] = []
    for (const line of lines) {
      const idx = line.indexOf(':')
      if (idx > 0) {
        const key = line.slice(0, idx).trim()
        const value = line.slice(idx + 1).trim()
        rows.push({ key, value })
      }
    }
    return { headers: ['key', 'value'], rows }
  }
  // Try pipe or comma separated (first line = header)
  const sep = lines[0]?.includes('|') ? '|' : lines[0]?.includes('\t') ? '\t' : ','
  const headers = lines[0]?.split(sep).map((h) => h.trim()) ?? []
  const rows: TableRow[] = lines.slice(1).map((line) => {
    const cells = line.split(sep).map((c) => c.trim())
    return headers.reduce<TableRow>((acc, h, i) => {
      acc[h] = cells[i] ?? ''
      return acc
    }, {})
  })
  return { headers, rows }
})
</script>

<template>
  <div class="max-h-60 overflow-auto rounded-md border border-slate-200">
    <table class="w-full min-w-full border-collapse text-[13px]">
      <thead class="sticky top-0 bg-slate-100">
        <tr>
          <th
            v-for="h in rows.headers"
            :key="h"
            class="border-b border-slate-200 px-3 py-2 text-left font-semibold text-slate-700"
          >
            {{ h }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(row, i) in rows.rows"
          :key="i"
          class="hover:bg-slate-50"
        >
          <td
            v-for="h in rows.headers"
            :key="h"
            class="border-b border-slate-100 px-3 py-2 text-slate-700"
          >
            {{ row[h] }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
