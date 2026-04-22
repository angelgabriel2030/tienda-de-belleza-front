<template>
  <div class="min-h-screen bg-[#FDFAF6] flex">

    <!-- Panel izquierdo — decorativo -->
    <div class="hidden lg:flex lg:w-1/2 bg-[#2A2420] flex-col justify-between p-12">
      <div class="text-[#EDE0C4] font-serif text-2xl tracking-widest font-light">
        VM <span class="text-[#B8963E]">Beauty</span>
      </div>

      <div>
        <blockquote class="font-serif text-3xl font-light italic text-[#EDE0C4] leading-relaxed max-w-sm">
          "Usa todos tus accesorios bonitos todos los dias."
        </blockquote>
        <cite class="block mt-4 text-xs tracking-widest uppercase text-[#6B5E54] not-italic">
          VM Beauty — by Karla
        </cite>
      </div>

      <div class="text-[#6B5E54] text-xs tracking-widest uppercase">
        Panel de administracion
      </div>
    </div>

    <!-- Panel derecho — formulario -->
    <div class="w-full lg:w-1/2 flex items-center justify-center px-8">
      <div class="w-full max-w-sm">

        <!-- Logo mobile -->
        <div class="lg:hidden text-center mb-10 font-serif text-2xl tracking-widest text-[#2A2420]">
          VM <span class="text-[#B8963E]">Beauty</span>
        </div>

        <div class="mb-8">
          <p class="text-xs tracking-widest uppercase text-[#B8963E] mb-2">Bienvenida</p>
          <h1 class="font-serif text-3xl font-light text-[#2A2420]">Acceso admin</h1>
        </div>

        <form @submit.prevent="handleLogin" class="space-y-5">

          <div>
            <label class="block text-xs tracking-widest uppercase text-[#8C7B6E] mb-2">
              Correo electronico
            </label>
            <input
              v-model="form.email"
              type="email"
              autocomplete="email"
              placeholder="admin@vmbeauty.com"
              class="w-full bg-[#F7F3EE] border border-[#DDD3C3] text-[#2A2420] text-sm font-light px-4 py-3 outline-none focus:border-[#B8963E] transition-colors placeholder:text-[#C4B8AE]"
              :class="{ 'border-red-400': errors.email }"
            />
            <p v-if="errors.email" class="text-red-400 text-xs mt-1">{{ errors.email }}</p>
          </div>

          <div>
            <label class="block text-xs tracking-widest uppercase text-[#8C7B6E] mb-2">
              Contrasena
            </label>
            <div class="relative">
              <input
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="current-password"
                placeholder="••••••••"
                class="w-full bg-[#F7F3EE] border border-[#DDD3C3] text-[#2A2420] text-sm font-light px-4 py-3 outline-none focus:border-[#B8963E] transition-colors placeholder:text-[#C4B8AE] pr-12"
                :class="{ 'border-red-400': errors.password }"
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C7B6E] hover:text-[#B8963E] transition-colors"
              >
                <svg v-if="!showPassword" xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.641 0-8.573-3.007-9.964-7.178z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"/>
                </svg>
              </button>
            </div>
            <p v-if="errors.password" class="text-red-400 text-xs mt-1">{{ errors.password }}</p>
          </div>

          <!-- Error general -->
          <div
            v-if="errorMessage"
            class="bg-red-50 border border-red-200 text-red-600 text-xs px-4 py-3 tracking-wide"
          >
            {{ errorMessage }}
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full bg-[#2A2420] text-[#EDE0C4] text-xs tracking-widest uppercase py-4 hover:bg-[#B8963E] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="!loading">Ingresar</span>
            <span v-else class="flex items-center justify-center gap-2">
              <svg class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
              Verificando...
            </span>
          </button>

        </form>

        <p class="mt-8 text-center text-xs text-[#8C7B6E] tracking-wide">
          <a href="/" class="hover:text-[#B8963E] transition-colors">Ver landing publica</a>
        </p>

      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/useAuthStore'

const router  = useRouter()
const auth    = useAuthStore()

const loading      = ref(false)
const showPassword = ref(false)
const errorMessage = ref('')

const form = reactive({
  email:    '',
  password: '',
})

const errors = reactive({
  email:    '',
  password: '',
})

function validate(): boolean {
  errors.email    = ''
  errors.password = ''

  let valid = true

  if (!form.email) {
    errors.email = 'El correo es requerido'
    valid = false
  } else if (!/\S+@\S+\.\S+/.test(form.email)) {
    errors.email = 'Correo invalido'
    valid = false
  }

  if (!form.password) {
    errors.password = 'La contrasena es requerida'
    valid = false
  }

  return valid
}

async function handleLogin() {
  if (!validate()) return

  loading.value      = true
  errorMessage.value = ''

  try {
    await auth.login(form.email, form.password)
    router.push({ name: 'admin.products' })
  } catch {
    errorMessage.value = 'Correo o contrasena incorrectos'
  } finally {
    loading.value = false
  }
}
</script>