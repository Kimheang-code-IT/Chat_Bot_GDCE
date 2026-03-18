export interface AuthUser {
  email: string
  name?: string
}

/** Single source for auth persistence key; used by store and auth-persist plugin. */
export const AUTH_STORAGE_KEY = 'gdce-auth-user'

function persistUser(user: AuthUser | null) {
  if (typeof localStorage === 'undefined') return
  if (user) {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
  } else {
    localStorage.removeItem(AUTH_STORAGE_KEY)
  }
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as AuthUser | null,
  }),

  getters: {
    isAuthenticated(state): boolean {
      return state.user != null
    },

    userEmail(state): string {
      return state.user?.email ?? ''
    },
  },

  actions: {
    login(email: string, _password?: string) {
      const user: AuthUser = { email: email.trim(), name: email.trim().split('@')[0] }
      this.user = user
      persistUser(user)
    },

    logout() {
      this.user = null
      persistUser(null)
    },
  },
})
