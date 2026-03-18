/**
 * OCR tool result type for pipeline multi-tool responses.
 */

export interface OcrToolResultData {
  text?: string
  language?: string
  pages?: number
  tableDetected?: boolean
}

export interface OcrToolError {
  message?: string
}

export interface OcrToolResult {
  toolName: 'OCR'
  type: 'ocr'
  mode: 'sync' | 'async' | 'stream'
  status: 'success' | 'pending' | 'error'
  data?: OcrToolResultData
  taskId?: string
  error?: OcrToolError
}
