/**
 * useFullscreen — Composable for fullscreen image overlay state.
 *
 * Usage:
 *   const { imageUrl, isOpen, openImage, closeImage } = useFullscreen()
 */
export function useFullscreen() {
  const imageUrl = ref<string | null>(null);

  const isOpen = computed({
    get: () => imageUrl.value != null,
    set: (v: boolean) => {
      if (!v) closeImage();
    },
  });

  function openImage(url: string): void {
    imageUrl.value = url;
  }

  function closeImage(): void {
    imageUrl.value = null;
  }

  return { imageUrl, isOpen, openImage, closeImage };
}
