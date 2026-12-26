import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import { setUser, logout } from './utils/auth'

async function start() {
  try {
    const response = await fetch('/api/me', { cache: 'no-store', credentials: 'same-origin' })
    if (!response.ok) throw new Error('session unavailable')
    const user = await response.json()
    if (user.userId) setUser(user); else logout()
  } catch { logout() }
  createApp(App).use(router).mount('#app')
}
start()
