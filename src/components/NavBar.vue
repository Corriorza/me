<script setup>
import { RouterLink } from 'vue-router'
import { useThemeStore } from '@/stores/theme'

const theme = useThemeStore()

const links = [
  { to: '/', label: '首页' },
  { to: '/about', label: '关于我' },
  { to: '/projects', label: '项目' },
  { to: '/contact', label: '联系我' },
]
</script>

<template>
  <header class="nav">
    <RouterLink to="/" class="nav__brand">My Page</RouterLink>
    <nav class="nav__links">
      <RouterLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="nav__link"
      >
        {{ link.label }}
      </RouterLink>
    </nav>
    <button
      class="nav__theme"
      type="button"
      :aria-label="theme.isDark ? '切换到亮色' : '切换到暗色'"
      @click="theme.toggle()"
    >
      {{ theme.isDark ? '☀️' : '🌙' }}
    </button>
  </header>
</template>
