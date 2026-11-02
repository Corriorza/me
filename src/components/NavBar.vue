<script setup>
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useThemeStore } from '@/stores/theme'

const theme = useThemeStore()
const { t, locale } = useI18n()

function toggleLocale() {
  locale.value = locale.value === 'en' ? 'zh-CN' : 'en'
  localStorage.setItem('locale', locale.value)
  document.documentElement.lang = locale.value === 'en' ? 'en' : 'zh-CN'
}
</script>

<template>
  <header class="nav">
    <RouterLink to="/" class="nav__brand">Corriorza</RouterLink>
    <button
      class="nav__lang"
      type="button"
      :aria-label="t('nav.switchLang')"
      @click="toggleLocale"
    >
      {{ locale === 'en' ? '中' : 'EN' }}
    </button>
    <button
      class="nav__theme"
      type="button"
      :aria-label="theme.isDark ? t('nav.switchToLight') : t('nav.switchToDark')"
      @click="theme.toggle()"
    >
      {{ theme.isDark ? '☀️' : '🌙' }}
    </button>
  </header>
</template>
