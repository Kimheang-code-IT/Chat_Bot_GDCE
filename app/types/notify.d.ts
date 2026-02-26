declare global {
  interface NotifyInterface {
    success: (message?: string) => void
    error: (message?: string) => void
  }
  const Notify: NotifyInterface | undefined
}
export {}
