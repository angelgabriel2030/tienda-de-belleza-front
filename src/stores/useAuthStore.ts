import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useApi } from '@/composables/useApi'

interface User {
  id: number
  name: string
  email: string
}

interface LoginResponse {
  token: string
  user: User
}

export const useAuthStore = defineStore('auth', () => {
  const user  = ref<User | null>(JSON.parse(localStorage.getItem('vmb_user') ?? 'null'))
  const token = ref<string | null>(localStorage.getItem('vmb_token'))

  const isAuthenticated = computed(() => !!token.value)

  async function login(email: string, password: string) {
    const { data, error } = await useApi<LoginResponse>('/login', {
      immediate: false,
    }).post({ email, password }).json()

    if (error.value) throw new Error('Credenciales incorrectas')

    token.value = data.value!.token
    user.value  = data.value!.user

    localStorage.setItem('vmb_token', data.value!.token)
    localStorage.setItem('vmb_user', JSON.stringify(data.value!.user))
  }

  async function logout() {
    await useApi('/logout', { immediate: false }).post()

    token.value = null
    user.value  = null
    localStorage.removeItem('vmb_token')
    localStorage.removeItem('vmb_user')
  }

  async function fetchMe() {
    const { data, error } = await useApi<User>('/me').json()

    if (error.value) {
      logout()
      return
    }

    user.value = data.value
  }

  return { user, token, isAuthenticated, login, logout, fetchMe }
})