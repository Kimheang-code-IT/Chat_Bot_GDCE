# OCR UI components

One **response type** = one **file**. All OCR-related response UIs live here. Click the card view tabs to switch display type.

| File | Response type | Description |
|------|----------------|-------------|
| `ResultCard.vue` | Result card | Container: view switcher (Text / Table / Markdown / JSON / List / XLSX) + action buttons + metadata. |
| `TextView.vue` | Text | Plain text display. |
| `TableView.vue` | Table | Parses "Key: Value" or CSV/pipe-separated lines into a table. |
| `MarkdownView.vue` | Markdown | Simple markdown (bold, italic, lists, newlines). |
| `JsonView.vue` | JSON | JSON.parse or "Key: Value" lines → formatted JSON. |
| `ListView.vue` | List | Bullet list (one line = one item). |
| `XlsxView.vue` | XLSX | Preview table + Download XLSX button. |

Types: `~/types/tools/ocr`. Consumed by `ChatAgentResponsePanel`.
