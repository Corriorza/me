<script setup>
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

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
    <header class="page-head">
      <p class="eyebrow">{{ t('about.eyebrow') }}</p>
      <h1>{{ t('about.title') }}</h1>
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
        <article class="direction-card direction-card--primary">
          <span class="direction-card__label">{{ t('about.primaryLabel') }}</span>
          <h3>{{ t('about.primaryTitle') }}</h3>
          <p>{{ t('about.primaryDesc') }}</p>
          <p class="direction-card__proof">{{ t('about.primaryProof') }}</p>
        </article>
        <article class="direction-card">
          <span class="direction-card__label">{{ t('about.secondaryLabel') }}</span>
          <h3>{{ t('about.secondaryTitle') }}</h3>
          <p>{{ t('about.secondaryDesc') }}</p>
          <p class="direction-card__proof">{{ t('about.secondaryProof') }}</p>
        </article>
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
        <RouterLink
          v-for="row in matrixRows"
          :key="row.key"
          :to="row.to"
          class="matrix-row"
        >
          <span class="matrix-row__no" aria-hidden="true">{{ t(`about.matrix.${row.key}.no`) }}</span>
          <div class="matrix-row__main">
            <h3>{{ t(`about.matrix.${row.key}.capability`) }}</h3>
            <p>{{ t(`about.matrix.${row.key}.desc`) }}</p>
            <span class="matrix-row__tools">{{ t(`about.matrix.${row.key}.tools`) }}</span>
          </div>
          <span class="matrix-row__evidence">{{ t(`about.matrix.${row.key}.evidence`) }}</span>
        </RouterLink>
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
