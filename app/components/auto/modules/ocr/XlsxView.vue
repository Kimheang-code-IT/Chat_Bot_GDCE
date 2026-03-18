<script setup lang="ts">
/**
 * OCR response type: XLSX file UI. Download as .xlsx. One file per type.
 */
import * as XLSX from 'xlsx'

const props = defineProps<{ content: string }>()

const rows = computed(() => {
  const text = props.content?.trim() || ''
  if (!text) return []
  const lines = text.split(/\r?\n/).filter((l) => l.trim())
  const keyValue = lines.some((l) => /^[^:]+:\s*.+$/.test(l))
  if (keyValue) {
    return lines.map((line) => {
      const idx = line.indexOf(':')
      if (idx > 0) {
        return [line.slice(0, idx).trim(), line.slice(idx + 1).trim()]
      }
      return [line]
    })
  }
  const sep = lines[0]?.includes('|') ? '|' : lines[0]?.includes('\t') ? '\t' : ','
  return lines.map((line) => line.split(sep).map((c) => c.trim()))
})

function downloadXlsx() {
  const ws = XLSX.utils.aoa_to_sheet(rows.value)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, 'OCR Result')
  XLSX.writeFile(wb, 'ocr-result.xlsx')
}
</script>

<template>
  <div class="space-y-2 rounded-md border border-slate-200 bg-slate-50 p-3">
    <div class="flex items-center gap-2">
      <v-icon size="small">mdi-file-excel</v-icon>
      <span class="text-[13px] text-slate-600">Export as spreadsheet</span>
    </div>
    <v-btn
      size="small"
      variant="outlined"
      prepend-icon="mdi-download"
      @click="downloadXlsx"
    >
      Download XLSX
    </v-btn>
    
  </div>
</template>
