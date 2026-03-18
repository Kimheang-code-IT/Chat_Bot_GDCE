/**
 * Hydrate auth store from localStorage so reload keeps the user logged in.
 * Must run early (client-only) so route middleware sees restored state.
 */
import { AUTH_STORAGE_KEY } from '../stores/auth'

export default defineNuxtPlugin(() => {
  const authStore = useAuthStore()
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    if (raw) {
      const user = JSON.parse(raw) as { email: string; name?: string }
      if (user?.email) {
        authStore.$patch({ user })
      }
    }
  } catch {
    localStorage.removeItem(AUTH_STORAGE_KEY)
  }
})
