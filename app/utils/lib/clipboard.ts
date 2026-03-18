/**
 * Copy text to clipboard. Use in client components only (navigator.clipboard).
 * @throws Error if clipboard API fails or is unavailable.
 */
export async function copyTextToClipboard(text: string): Promise<void> {
  if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
    throw new Error('Clipboard not available')
  }
  await navigator.clipboard.writeText(text)
}
