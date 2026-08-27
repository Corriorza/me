import { ref, watch } from 'vue'
import { defineStore } from 'pinia'

// 主题 Store：演示 Pinia 的 state + action + 持久化（localStorage）
export const useThemeStore = defineStore('theme', () => {
  // 优先读取本地保存的主题，否则跟随系统偏好
  const saved = localStorage.getItem('theme')
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

  const isDark = ref(saved ? saved === 'dark' : prefersDark)

  // action：切换明暗主题
  function toggle() {
    isDark.value = !isDark.value
  }

  // 监听变化：给 <html> 加/去 dark class，并保存到 localStorage
  watch(
    isDark,
    (dark) => {
      document.documentElement.classList.toggle('dark', dark)
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    },
    { immediate: true },
  )

  return { isDark, toggle }
})
