<script setup>
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useThemeStore } from '@/stores/theme'
import FoldText from '@/components/vue-bits/FoldText/FoldText.vue'
import RippleGrid from '@/components/vue-bits/RippleGrid/RippleGrid.vue'
import SpotlightCard from '@/components/vue-bits/SpotlightCard/SpotlightCard.vue'

const { t, locale } = useI18n()
const theme = useThemeStore()

const cardVars = {
  '--spotlight-card-surface': 'var(--surface)',
  '--spotlight-card-border': 'transparent',
  '--spotlight-card-shadow': 'none',
}

const matrixRows = [
  { key: 'analysis', to: { name: 'project-detail', params: { id: 'hydrogen-price' } } },
  { key: 'business', to: { name: 'project-detail', params: { id: 'erp-cashflow' } } },
  { key: 'product', to: { name: 'project-detail', params: { id: 'qhj-campus' } } },
  { key: 'delivery', to: { name: 'project-detail', params: { id: 'lottery-mini-program' } } },
]

const courseGroups = [
  { key: 'Analysis', number: '01' },
  { key: 'Business', number: '02' },
  { key: 'Systems', number: '03' },
]
</script>

<template>
  <section class="page page--about">
    <div class="about-backdrop" aria-hidden="true">
      <RippleGrid
        variant="dots"
        :cell-size="64"
        :line-width="1"
        :color="theme.isDark ? '#7aa2ff' : '#1d4fd8'"
        :opacity="0.4"
        :light-mode="!theme.isDark"
        :ripple-strength="0.45"
        :ripple-speed="0.7"
        :glow="0"
        auto-ripple="center"
        :ripple-interval="7"
        :click-ripple="false"
      />
    </div>
    <header class="page-head">
      <p class="eyebrow">{{ t('about.eyebrow') }}</p>
      <h1 :key="locale">
        <FoldText
          :text="t('about.title')"
          :split-by="locale === 'en' ? 'word' : 'char'"
          :stagger="locale === 'en' ? 0.04 : 0.025"
          :duration="0.66"
          :fold-angle="90"
          hinge="top"
          fold-style="paper"
        />
      </h1>
      <p class="page-head__deck">{{ t('about.deck') }}</p>
    </header>

    <section class="about-block" v-reveal>
      <div class="section-head">
        <div>
          <p class="eyebrow">{{ t('about.focusEyebrow') }}</p>
          <h2>{{ t('about.focusHeading') }}</h2>
        </div>
      </div>
      <div class="direction-grid">
        <SpotlightCard
          class-name="direction-card direction-card--primary"
          role="article"
          :theme="theme.isDark ? 'dark' : 'light'"
          spotlight-color="var(--accent)"
          :intensity="0.12"
          :spotlight-size="300"
          :softness="0.85"
          :border-glow="0.35"
          :proximity="60"
          :style="cardVars"
        >
          <span class="direction-card__label">{{ t('about.primaryLabel') }}</span>
          <h3>{{ t('about.primaryTitle') }}</h3>
          <p>{{ t('about.primaryDesc') }}</p>
          <p class="direction-card__proof">{{ t('about.primaryProof') }}</p>
        </SpotlightCard>
        <SpotlightCard
          class-name="direction-card"
          role="article"
          :theme="theme.isDark ? 'dark' : 'light'"
          spotlight-color="var(--accent)"
          :intensity="0.12"
          :spotlight-size="300"
          :softness="0.85"
          :border-glow="0.35"
          :proximity="60"
          :style="cardVars"
        >
          <span class="direction-card__label">{{ t('about.secondaryLabel') }}</span>
          <h3>{{ t('about.secondaryTitle') }}</h3>
          <p>{{ t('about.secondaryDesc') }}</p>
          <p class="direction-card__proof">{{ t('about.secondaryProof') }}</p>
        </SpotlightCard>
      </div>
      <p class="cities">
        <span class="cities__label">{{ t('about.citiesLabel') }}</span>
        <span>{{ t('about.cities') }}</span>
      </p>
    </section>

    <section class="about-block" v-reveal>
      <div class="section-head">
        <div>
          <p class="eyebrow">{{ t('about.matrixEyebrow') }}</p>
          <h2>{{ t('about.matrixHeading') }}</h2>
        </div>
        <p class="section-head__intro">{{ t('about.matrixIntro') }}</p>
      </div>
      <div class="matrix">
        <SpotlightCard
          v-for="row in matrixRows"
          :key="row.key"
          class-name="matrix-row"
          :theme="theme.isDark ? 'dark' : 'light'"
          spotlight-color="var(--accent)"
          :intensity="0.18"
          :spotlight-size="260"
          :softness="0.8"
          :border-glow="0.6"
          :proximity="60"
          :style="cardVars"
        >
          <RouterLink :to="row.to" class="matrix-row__link cursor-target">
            <span class="matrix-row__no" aria-hidden="true">{{ t(`about.matrix.${row.key}.no`) }}</span>
            <div class="matrix-row__main">
              <h3>{{ t(`about.matrix.${row.key}.capability`) }}</h3>
              <p>{{ t(`about.matrix.${row.key}.desc`) }}</p>
              <span class="matrix-row__tools">{{ t(`about.matrix.${row.key}.tools`) }}</span>
            </div>
            <span class="matrix-row__evidence">{{ t(`about.matrix.${row.key}.evidence`) }}</span>
          </RouterLink>
        </SpotlightCard>
      </div>
    </section>

    <section class="about-block" v-reveal>
      <div class="section-head">
        <div>
          <p class="eyebrow">{{ t('about.educationEyebrow') }}</p>
          <h2>{{ t('about.school') }}</h2>
        </div>
        <p class="section-head__intro about-degree">
          {{ t('about.degree') }}<br />
          {{ t('about.years') }}<br />
          {{ t('about.english') }}
        </p>
      </div>
      <div class="course-grid">
        <article v-for="group in courseGroups" :key="group.key" class="course-card">
          <span class="course-card__no">{{ group.number }}</span>
          <h3>{{ t(`about.course${group.key}Title`) }}</h3>
          <p>{{ t(`about.course${group.key}`) }}</p>
        </article>
      </div>
      <p class="courses-note">{{ t('about.coursesNote') }}</p>
    </section>
  </section>
</template>
