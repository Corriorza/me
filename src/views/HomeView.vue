<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'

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

// 学习统计
const stats = [
  { labelKey: 'home.statsLearningDays', value: '600+' },
  { labelKey: 'home.statsStack', value: '6+' },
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
  { to: '/skills', titleKey: 'home.nav.skills.title', descKey: 'home.nav.skills.desc' },
  { to: '/contact', titleKey: 'home.nav.contact.title', descKey: 'home.nav.contact.desc' },
]

// 滚动字幕：中英交替关键词（固定内容，不随语言切换）
const marqueeItems = [
  'AZ',
  '全栈开发',
  'Vue 3',
  'Flutter',
  'Spring Boot',
  'Python',
  '数据分析',
  'Machine Learning',
  'MySQL',
]
</script>

<template>
  <section class="page page--home">
    <!-- 超大背景水印字 -->
    <div class="hero-mark" aria-hidden="true">AZ</div>

    <h1>{{ t('home.greetingLine', { greeting }) }} <span class="typing-cursor"></span></h1>

    <p class="lead">{{ t('home.lead') }}</p>

    <!-- 学习统计 -->
    <div class="grid">
      <article v-for="s in stats" :key="s.labelKey" v-reveal class="card">
        <div class="stat__value">{{ s.value }}</div>
        <div class="eyebrow">{{ t(s.labelKey) }}</div>
      </article>
    </div>

    <!-- 滚动字幕条 -->
    <div class="marquee" aria-hidden="true">
      <div class="marquee__track">
        <div v-for="g in 2" :key="g" class="marquee__group">
          <span v-for="(item, i) in marqueeItems" :key="i">{{ item }}</span>
        </div>
      </div>
    </div>

    <!-- 服务预告 -->
    <section class="section section--stacked" data-no="01">
      <h2 class="section__heading">
        <span class="section-no">01</span>
        <span>{{ t('home.servicesHeading') }}</span>
      </h2>
      <div class="section__body">
        <div class="services-grid">
          <div v-for="s in services" :key="s.titleKey" v-reveal class="service-card">
            <h3>{{ t(s.titleKey) }}</h3>
            <p class="muted">{{ t(s.descKey) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 页面导航卡片 -->
    <section class="section section--stacked" data-no="02">
      <h2 class="section__heading">
        <span class="section-no">02</span>
        <span>{{ t('home.navHeading') }}</span>
      </h2>
      <div class="section__body">
        <div class="page-nav">
          <RouterLink
            v-for="item in pageLinks"
            :key="item.to"
            :to="item.to"
            v-reveal
            class="page-nav__item"
            :class="{ 'page-nav__item--wide': item.wide }"
          >
            <span class="page-nav__arrow">→</span>
            <div class="page-nav__title">{{ t(item.titleKey) }}</div>
            <div class="muted">{{ t(item.descKey) }}</div>
          </RouterLink>
        </div>
      </div>
    </section>
  </section>
</template>
