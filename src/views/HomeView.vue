<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useProjectsStore } from '@/stores/projects'
import { localize } from '@/utils/localize'

const { t, locale } = useI18n()
const projectsStore = useProjectsStore()

const l = (value) => localize(value, locale.value)
const featured = computed(() => projectsStore.projects.filter((project) => project.featured))

const methods = [
  { no: '01', title: 'home.methodOneTitle', desc: 'home.methodOneDesc' },
  { no: '02', title: 'home.methodTwoTitle', desc: 'home.methodTwoDesc' },
  { no: '03', title: 'home.methodThreeTitle', desc: 'home.methodThreeDesc' },
]
</script>

<template>
  <section class="page page--home">
    <div class="hero">
      <div class="hero__copy">
        <p class="eyebrow">{{ t('home.eyebrow') }}</p>
        <h1>
          <span class="hero__line">{{ t('home.headlineTop') }}</span>
          <span class="hero__line">
            {{ t('home.headlineMid') }}<em class="hero__accent">{{ t('home.headlineAccent') }}</em>{{ t('home.headlineTail') }}
          </span>
        </h1>
        <p class="lead">{{ t('home.lead') }}</p>
        <div class="actions">
          <RouterLink
            :to="{ name: 'project-detail', params: { id: 'hydrogen-price' } }"
            class="btn"
          >
            {{ t('home.heroPrimary') }} <span aria-hidden="true">→</span>
          </RouterLink>
          <RouterLink to="/about" class="btn btn--ghost">
            {{ t('home.heroSecondary') }}
          </RouterLink>
        </div>
      </div>

      <aside class="dossier" :aria-label="t('home.dossierLabel')">
        <div class="dossier__top">
          <span class="dossier__label">{{ t('home.dossierLabel') }}</span>
          <span class="status-dot">{{ t('home.dossierStatus') }}</span>
        </div>
        <div class="dossier__identity">
          <p class="dossier__name">{{ t('home.dossierName') }}</p>
          <p class="dossier__sub">{{ t('home.dossierSub') }}</p>
        </div>
        <dl class="dossier__list">
          <div>
            <dt>{{ t('home.primaryLabel') }}</dt>
            <dd>{{ t('home.primaryValue') }}</dd>
          </div>
          <div>
            <dt>{{ t('home.secondaryLabel') }}</dt>
            <dd>{{ t('home.secondaryValue') }}</dd>
          </div>
          <div>
            <dt>{{ t('home.citiesLabel') }}</dt>
            <dd>{{ t('home.citiesValue') }}</dd>
          </div>
          <div>
            <dt>{{ t('home.educationLabel') }}</dt>
            <dd>{{ t('home.educationValue') }}</dd>
          </div>
        </dl>
        <p class="dossier__footer">
          <span>{{ t('home.dossierFooter') }}</span>
          <span aria-hidden="true">↗</span>
        </p>
      </aside>
    </div>

    <section class="home-section home-section--proof">
      <div class="section-head">
        <div>
          <p class="eyebrow">{{ t('home.proofEyebrow') }}</p>
          <h2>{{ t('home.proofHeading') }}</h2>
        </div>
        <p class="section-head__intro">{{ t('home.proofIntro') }}</p>
      </div>

      <div class="proof-grid">
        <RouterLink
          v-for="project in featured"
          :key="project.id"
          :to="{ name: 'project-detail', params: { id: project.id } }"
          class="proof-card"
          v-reveal
        >
          <div class="proof-card__top">
            <span class="proof-card__index">{{ project.number }} / {{ t(`projects.filters.${project.primaryTrack}`) }}</span>
            <span class="proof-card__arrow" aria-hidden="true">↗</span>
          </div>
          <div class="proof-card__value">{{ l(project.proofValue) }}</div>
          <div class="proof-card__label">{{ l(project.proofLabel) }}</div>
          <div class="proof-card__body">
            <h3>{{ l(project.shortTitle) }}</h3>
            <p>{{ l(project.summary) }}</p>
          </div>
          <div class="proof-card__footer">
            <div class="proof-card__tags">
              <span v-for="tag in project.tags.slice(0, 3)" :key="tag" class="tag">{{ tag }}</span>
            </div>
            <span class="proof-card__more">{{ t('common.viewProject') }} <span aria-hidden="true">→</span></span>
          </div>
        </RouterLink>
      </div>

      <p class="proof-more">
        <RouterLink to="/projects" class="text-link">{{ t('home.proofMore') }}</RouterLink>
      </p>
    </section>

    <section class="home-section home-section--method">
      <div class="method">
        <div class="method__lead">
          <p class="eyebrow">{{ t('home.methodEyebrow') }}</p>
          <h2>{{ t('home.methodHeading') }}</h2>
        </div>
        <ol class="method__list">
          <li v-for="item in methods" :key="item.no" class="method__item">
            <span class="method__no">{{ item.no }}</span>
            <h3>{{ t(item.title) }}</h3>
            <p>{{ t(item.desc) }}</p>
          </li>
        </ol>
      </div>
      <p class="toolkit">
        <span class="toolkit__label">{{ t('home.toolsLabel') }}</span>
        <span class="toolkit__list">{{ t('home.toolsValue') }}</span>
      </p>
    </section>

    <section class="contact-band">
      <div>
        <p class="eyebrow">{{ t('home.ctaEyebrow') }}</p>
        <h2>{{ t('home.ctaHeading') }}</h2>
        <p>{{ t('home.ctaText') }}</p>
      </div>
      <div class="actions contact-band__actions">
        <RouterLink to="/contact" class="btn">{{ t('home.ctaPrimary') }}</RouterLink>
        <RouterLink to="/projects" class="btn btn--ghost">{{ t('home.ctaSecondary') }}</RouterLink>
      </div>
    </section>
  </section>
</template>
