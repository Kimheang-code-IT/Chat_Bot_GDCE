import type { Ref } from 'vue'

/**
 * Registers a document click listener that calls onClose when the given ref is true.
 * Use for dropdowns/popovers: when openRef becomes true, clicking outside calls onClose (e.g. set openRef to false).
 * Cleans up on ref change and on unmount.
 */
export function useClickOutside(
  openRef: Ref<boolean>,
  onClose: () => void,
): void {
  let handler: (() => void) | null = null

  watch(openRef, (open) => {
    if (handler) {
      document.removeEventListener('click', handler)
      handler = null
    }
    if (open) {
      handler = () => onClose()
      nextTick(() => document.addEventListener('click', handler!))
    }
  })

  onUnmounted(() => {
    if (handler) {
      document.removeEventListener('click', handler)
    }
  })
}
