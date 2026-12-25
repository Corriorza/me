<script setup>
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useThemeStore } from '@/stores/theme'

const route = useRoute()
const theme = useThemeStore()
const { t, locale } = useI18n()

const links = [
  { to: '/', key: 'home', exact: true },
  { to: '/projects', key: 'projects' },
  { to: '/about', key: 'about' },
  { to: '/contact', key: 'contact' },
]

function isActive(item) {
  if (item.exact) return route.path === item.to
  return route.path === item.to || route.path.startsWith(`${item.to}/`)
}

function toggleLocale() {
  locale.value = locale.value === 'en' ? 'zh-CN' : 'en'
  localStorage.setItem('locale', locale.value)
  document.documentElement.lang = locale.value === 'en' ? 'en' : 'zh-CN'
}
</script>

<template>
  <header class="nav">
    <div class="nav__inner">
      <RouterLink to="/" class="nav__brand cursor-target">
        <span class="nav__mark" aria-hidden="true">AZ</span>
        <span class="nav__name">{{ t('home.dossierName') }}</span>
        <span class="nav__role">{{ t('nav.brandRole') }}</span>
      </RouterLink>

      <nav class="nav__links" aria-label="Primary">
        <RouterLink
          v-for="item in links"
          :key="item.key"
          :to="item.to"
          class="nav__link cursor-target"
          :class="{ 'is-active': isActive(item) }"
          :aria-current="isActive(item) ? 'page' : undefined"
        >
          {{ t(`nav.${item.key}`) }}
        </RouterLink>
      </nav>

      <div class="nav__tools">
        <button
          class="nav__lang cursor-target"
          type="button"
          :aria-label="t('nav.switchLang')"
          @click="toggleLocale"
        >
          {{ locale === 'en' ? '中' : 'EN' }}
        </button>
        <button
          class="nav__theme cursor-target"
          type="button"
          :aria-label="theme.isDark ? t('nav.switchToLight') : t('nav.switchToDark')"
          @click="theme.toggle()"
        >
          {{ theme.isDark ? '☀' : '☾' }}
        </button>
      </div>
    </div>
  </header>
</template>
