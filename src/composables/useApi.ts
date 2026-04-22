import { createFetch } from '@vueuse/core'

export const useApi = createFetch({
  baseUrl: 'http://localhost:8000/api',
  options: {
    beforeFetch({ options }) {
      const token = localStorage.getItem('vmb_token')

      options.headers = {
        ...options.headers,
        Accept: 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      }

      return { options }
    },

    onFetchError(ctx) {
      if (ctx.response?.status === 401) {
        localStorage.removeItem('vmb_token')
        localStorage.removeItem('vmb_user')
        window.location.href = '/login'
      }
      return ctx
    },
  },
  fetchOptions: {
    credentials: 'include',
  },
})