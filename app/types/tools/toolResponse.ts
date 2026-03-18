/**
 * Master pipeline response type; tools array includes OCR and generic items.
 */

import type { OcrToolResult } from './ocr'

export interface GenericToolItem {
  toolName: string
  type: string
  mode?: string
  status?: string
  data?: unknown
  taskId?: string
  error?: { message?: string }
}

export type ToolItem = OcrToolResult | GenericToolItem

export interface ToolResponse {
  requestId: string
  mode: string
  status: string
  tools: ToolItem[]
  timestamp: string
  error: string | null
}
