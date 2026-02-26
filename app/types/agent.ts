/**
 * API contract and domain models for AI Agent responses.
 * Single source of truth for mode, type, status and tool payloads.
 */

export enum AgentMode {
  Sync = 'sync',
  Stream = 'stream',
  Async = 'async',
}

export enum AgentStatus {
  Success = 'success',
  Pending = 'pending',
  Error = 'error',
}

export enum AgentToolType {
  Workflow = 'workflow',
  Chat = 'chat',
  Ocr = 'ocr',
  Prediction = 'prediction',
  Report = 'report',
  Chart = 'chart',
  Image = 'image',
  Structured = 'structured',
  Tool = 'tool',
}

// --- Payload types per tool type ---

export interface WorkflowData {
  intent: string
  workflowSteps: string[]
}

export interface ChatStreamChunk {
  chunk: string
  done: boolean
}

export interface OcrData {
  text: string
}

export interface PredictionData {
  hsCode?: string
  confidence?: number
  predictedVolume?: number
  year?: number
  [key: string]: string | number | undefined
}

export interface StructuredFormattedOutput {
  [key: string]: string | number | boolean | object
}

export interface StructuredData {
  formattedOutput: StructuredFormattedOutput
}

// --- Tool result (discriminated by type) ---

export interface AgentToolResultBase {
  toolName: string
  type: AgentToolType | string
  mode: AgentMode | string
  status: AgentStatus | string
}

export interface WorkflowToolResult extends AgentToolResultBase {
  type: 'workflow'
  data: WorkflowData
}

export interface ChatToolResult extends AgentToolResultBase {
  type: 'chat'
  streamChunks?: ChatStreamChunk[]
}

export interface OcrToolResult extends AgentToolResultBase {
  type: 'ocr'
  data: OcrData
}

export interface PredictionToolResult extends AgentToolResultBase {
  type: 'prediction'
  data: PredictionData
}

export interface ReportToolResult extends AgentToolResultBase {
  type: 'report'
  taskId?: string
  data?: unknown
}

export interface ChartToolResult extends AgentToolResultBase {
  type: 'chart'
  taskId?: string
  data?: unknown
}

export interface ImageToolResult extends AgentToolResultBase {
  type: 'image'
  taskId?: string
  data?: unknown
}

export interface StructuredToolResult extends AgentToolResultBase {
  type: 'structured'
  data: StructuredData
}

export interface GenericToolResult extends AgentToolResultBase {
  type: 'tool'
  data?: unknown
  streamChunks?: ChatStreamChunk[]
  taskId?: string
}

export type AgentToolResult =
  | WorkflowToolResult
  | ChatToolResult
  | OcrToolResult
  | PredictionToolResult
  | ReportToolResult
  | ChartToolResult
  | ImageToolResult
  | StructuredToolResult
  | GenericToolResult

// --- Top-level response ---

export interface AgentResponse {
  requestId: string
  mode: AgentMode | string
  status: AgentStatus | string
  tools: AgentToolResult[]
  timestamp: string
  error: string | null
}

// --- Domain model class (OOP) ---

export class AgentResponseModel {
  private readonly _raw: AgentResponse

  constructor(raw: AgentResponse) {
    this._raw = raw
  }

  get raw(): AgentResponse {
    return this._raw
  }

  get requestId(): string {
    return this._raw.requestId
  }

  get mode(): string {
    return this._raw.mode
  }

  get status(): string {
    return this._raw.status
  }

  get timestamp(): string {
    return this._raw.timestamp
  }

  get isComplete(): boolean {
    return this._raw.status === AgentStatus.Success
  }

  get hasError(): boolean {
    return this._raw.status === AgentStatus.Error || this._raw.error != null
  }

  get isPending(): boolean {
    return this._raw.status === AgentStatus.Pending
  }

  get tools(): AgentToolResult[] {
    return this._raw.tools
  }

  getToolsByType(type: AgentToolType | string): AgentToolResult[] {
    return this._raw.tools.filter((t) => t.type === type)
  }

  get workflowTools(): AgentToolResult[] {
    return this.getToolsByType(AgentToolType.Workflow)
  }

  get chatTools(): AgentToolResult[] {
    return this.getToolsByType(AgentToolType.Chat)
  }

  get ocrTools(): AgentToolResult[] {
    return this.getToolsByType(AgentToolType.Ocr)
  }

  get predictionTools(): AgentToolResult[] {
    return this.getToolsByType(AgentToolType.Prediction)
  }

  get reportTools(): AgentToolResult[] {
    return this.getToolsByType(AgentToolType.Report)
  }

  get chartTools(): AgentToolResult[] {
    return this.getToolsByType(AgentToolType.Chart)
  }

  get imageTools(): AgentToolResult[] {
    return this.getToolsByType(AgentToolType.Image)
  }

  get structuredTools(): AgentToolResult[] {
    return this.getToolsByType(AgentToolType.Structured)
  }
}
