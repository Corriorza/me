<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useProjectsStore } from '@/stores/projects'
import { useThemeStore } from '@/stores/theme'
import { localize } from '@/utils/localize'
import MetricValue from '@/components/MetricValue.vue'
import FoldText from '@/components/vue-bits/FoldText/FoldText.vue'
import Magnet from '@/components/vue-bits/Magnet/Magnet.vue'
import RippleGrid from '@/components/vue-bits/RippleGrid/RippleGrid.vue'
import SpotlightCard from '@/components/vue-bits/SpotlightCard/SpotlightCard.vue'

const { t, locale } = useI18n()
const projectsStore = useProjectsStore()
const theme = useThemeStore()

const dossierVars = {
  '--spotlight-card-surface': 'var(--panel-bg)',
  '--spotlight-card-border': 'transparent',
  '--spotlight-card-shadow': 'none',
}

const cardVars = {
  '--spotlight-card-surface': 'var(--surface)',
  '--spotlight-card-border': 'transparent',
  '--spotlight-card-shadow': 'none',
}

const l = (value) => localize(value, locale.value)
const featured = computed(() => projectsStore.projects.filter((project) => project.featured))

const methods = [
  { no: '01', title: 'home.methodOneTitle', desc: 'home.methodOneDesc' },
  { no: '02', title: 'home.methodTwoTitle', desc: 'home.methodTwoDesc' },
  { no: '03', title: 'home.methodThreeTitle', desc: 'home.methodThreeDesc' },
]

const heroTopParts = computed(() => [{ text: t('home.headlineTop') }])
const heroSecondParts = computed(() => [
  { text: t('home.headlineMid') },
  { text: t('home.headlineAccent'), className: 'hero__accent' },
  { text: t('home.headlineTail') },
])
const heroSplitBy = computed(() => (locale.value === 'en' ? 'word' : 'char'))
const heroStagger = computed(() => (locale.value === 'en' ? 0.045 : 0.032))
</script>

<template>
  <section class="page page--home">
    <div class="hero-backdrop" aria-hidden="true">
      <RippleGrid
        variant="lines"
        :cell-size="80"
        :line-width="1"
        :color="theme.isDark ? '#7aa2ff' : '#1d4fd8'"
        :opacity="0.55"
        :light-mode="!theme.isDark"
        :ripple-strength="0.6"
        :ripple-speed="0.8"
        :glow="0.25"
        auto-ripple="center"
        :ripple-interval="6"
        :click-ripple="false"
      />
    </div>
    <div class="hero">
      <div class="hero__copy">
        <p class="eyebrow">{{ t('home.eyebrow') }}</p>
        <h1 :key="locale">
          <span class="hero__line">
            <FoldText
              :parts="heroTopParts"
              :split-by="heroSplitBy"
              :stagger="heroStagger"
              :duration="0.72"
              :fold-angle="88"
              hinge="top"
              fold-style="paper"
            />
          </span>
          <span class="hero__line hero__line--second">
            <FoldText
              :parts="heroSecondParts"
              :split-by="heroSplitBy"
              :stagger="heroStagger"
              :duration="0.72"
              :fold-angle="88"
              :delay="0.12"
              hinge="top"
              fold-style="paper"
            />
          </span>
        </h1>
        <p class="lead">{{ t('home.lead') }}</p>
        <div class="actions">
          <Magnet wrapper-class-name="magnet" :magnet-strength="1.5" :max-offset="10" :padding="60">
            <RouterLink
              :to="{ name: 'project-detail', params: { id: 'hydrogen-price' } }"
              class="btn cursor-target"
            >
              {{ t('home.heroPrimary') }} <span aria-hidden="true">→</span>
            </RouterLink>
          </Magnet>
          <RouterLink to="/about" class="btn btn--ghost cursor-target">
            {{ t('home.heroSecondary') }}
          </RouterLink>
        </div>
      </div>

      <SpotlightCard
        class-name="dossier"
        theme="dark"
        spotlight-color="#ffffff"
        :intensity="0.14"
        :spotlight-size="280"
        :softness="0.85"
        :border-glow="0.3"
        :proximity="60"
        :style="dossierVars"
        role="complementary"
        :aria-label="t('home.dossierLabel')"
      >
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
      </SpotlightCard>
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
        <SpotlightCard
          v-for="project in featured"
          :key="project.id"
          v-reveal
          class-name="proof-card"
          :theme="theme.isDark ? 'dark' : 'light'"
          spotlight-color="var(--accent)"
          :intensity="0.18"
          :spotlight-size="260"
          :softness="0.8"
          :border-glow="0.6"
          :proximity="60"
          :style="cardVars"
        >
          <RouterLink
            :to="{ name: 'project-detail', params: { id: project.id } }"
            class="proof-card__link cursor-target"
          >
            <div class="proof-card__top">
              <span class="proof-card__index">{{ project.number }} / {{ t(`projects.filters.${project.primaryTrack}`) }}</span>
              <span class="proof-card__arrow" aria-hidden="true">↗</span>
            </div>
            <div class="proof-card__value"><MetricValue :value="l(project.proofValue)" /></div>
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
        </SpotlightCard>
      </div>

      <p class="proof-more">
        <RouterLink to="/projects" class="text-link cursor-target">{{ t('home.proofMore') }}</RouterLink>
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
        <RouterLink to="/contact" class="btn cursor-target">{{ t('home.ctaPrimary') }}</RouterLink>
        <RouterLink to="/projects" class="btn btn--ghost cursor-target">{{ t('home.ctaSecondary') }}</RouterLink>
      </div>
    </section>
  </section>
</template>
