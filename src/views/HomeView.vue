<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useThemeStore } from '@/stores/theme'

const theme = useThemeStore()
const { t } = useI18n()

const hour = new Date().getHours()
const greetingKey =
  hour < 6
    ? 'home.greetingLateNight'
    : hour < 12
      ? 'home.greetingMorning'
      : hour < 18
        ? 'home.greetingAfternoon'
        : 'home.greetingEvening'
const greeting = computed(() => t(greetingKey))

const themeLabel = computed(() =>
  theme.isDark ? t('home.themeDark') : t('home.themeLight'),
)

// 学习统计
const stats = [
  { labelKey: 'home.statsLearningDays', value: '600+' },
  { labelKey: 'home.statsStack', value: '6+' },
]

// 社交链接
const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/Corriorza' },
  { name: 'Email', url: 'mailto:1147730081@qq.com' },
  { name: 'Gitee', url: 'https://gitee.com/Corriorza' },
]

// 服务预告
const services = [
  { titleKey: 'home.services.web.title', descKey: 'home.services.web.desc' },
  { titleKey: 'home.services.flutter.title', descKey: 'home.services.flutter.desc' },
  { titleKey: 'home.services.backend.title', descKey: 'home.services.backend.desc' },
  { titleKey: 'home.services.ml.title', descKey: 'home.services.ml.desc' },
]

// 页面导航卡片
const pageLinks = [
  { to: '/', titleKey: 'home.nav.home.title', descKey: 'home.nav.home.desc', wide: true },
  { to: '/about', titleKey: 'home.nav.about.title', descKey: 'home.nav.about.desc' },
  { to: '/projects', titleKey: 'home.nav.projects.title', descKey: 'home.nav.projects.desc' },
  { to: '/certificates', titleKey: 'home.nav.certificates.title', descKey: 'home.nav.certificates.desc' },
  { to: '/contact', titleKey: 'home.nav.contact.title', descKey: 'home.nav.contact.desc' },
]
</script>

<template>
  <section class="page page--home">
    <h1>{{ t('home.greetingLine', { greeting }) }} <span class="typing-cursor"></span></h1>

    <p class="lead">{{ t('home.lead') }}</p>

    <!-- 学习统计 -->
    <div class="grid">
      <article v-for="s in stats" :key="s.labelKey" class="card">
        <div class="stat__value">{{ s.value }}</div>
        <div class="eyebrow">{{ t(s.labelKey) }}</div>
      </article>
    </div>

    <p class="muted eyebrow" style="margin-top: 1.5rem;">
      {{ t('home.themeLine', { theme: themeLabel }) }}
    </p>

    <!-- 行动按钮 -->
    <div class="actions">
      <RouterLink to="/about" class="btn">{{ t('home.actionsAbout') }}</RouterLink>
      <RouterLink to="/projects" class="btn btn--ghost">{{ t('home.actionsProjects') }}</RouterLink>
    </div>

    <!-- 社交链接 -->
    <div class="social-links">
      <a
        v-for="link in socialLinks"
        :key="link.name"
        :href="link.url"
        target="_blank"
        rel="noopener noreferrer"
        class="social-link"
        :aria-label="link.name"
      >
        {{ link.name }}
      </a>
    </div>

    <!-- 服务预告 -->
    <h2 class="page-nav__heading">{{ t('home.servicesHeading') }}</h2>
    <div class="services-grid">
      <div v-for="s in services" :key="s.titleKey" class="service-card">
        <h3>{{ t(s.titleKey) }}</h3>
        <p class="muted">{{ t(s.descKey) }}</p>
      </div>
    </div>

    <!-- 页面导航卡片 -->
    <h2 class="page-nav__heading">{{ t('home.navHeading') }}</h2>
    <div class="page-nav">
      <RouterLink
        v-for="item in pageLinks"
        :key="item.to"
        :to="item.to"
        class="page-nav__item"
        :class="{ 'page-nav__item--wide': item.wide }"
      >
        <span class="page-nav__arrow">→</span>
        <div class="page-nav__title">{{ t(item.titleKey) }}</div>
        <div class="muted">{{ t(item.descKey) }}</div>
      </RouterLink>
    </div>
  </section>
</template>
