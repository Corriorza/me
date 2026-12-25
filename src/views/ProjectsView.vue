<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useProjectsStore } from '@/stores/projects'
import { useThemeStore } from '@/stores/theme'
import { localize } from '@/utils/localize'
import { media } from '@/data/media'
import TiltedCard from '@/components/vue-bits/TiltedCard/TiltedCard.vue'
import RippleGrid from '@/components/vue-bits/RippleGrid/RippleGrid.vue'
import SplitText from '@/components/vue-bits/SplitText/SplitText.vue'
import SpotlightCard from '@/components/vue-bits/SpotlightCard/SpotlightCard.vue'

const { t, locale } = useI18n()
const projectsStore = useProjectsStore()
const theme = useThemeStore()

const cardVars = {
  '--spotlight-card-surface': 'var(--surface)',
  '--spotlight-card-border': 'transparent',
  '--spotlight-card-shadow': 'none',
}

const l = (value) => localize(value, locale.value)
// 封面可以是单张（字符串）或多张（数组），多张时在右侧竖排
const coversOf = (project) => {
  const keys = Array.isArray(project.cover) ? project.cover : project.cover ? [project.cover] : []
  return keys.map((key) => media[key]).filter(Boolean)
}
// 横向封面（图表、实拍图）比竖版手机截图更宽，使用更大尺寸并上下居中
const isWideCover = (project) => coversOf(project).some((cover) => cover.width > cover.height)
const activeTrack = ref('all')
const tracks = ['all', 'analysis', 'product', 'engineering']

const filteredProjects = computed(() => {
  if (activeTrack.value === 'all') return projectsStore.projects
  return projectsStore.projects.filter((project) => project.tracks.includes(activeTrack.value))
})
</script>

<template>
  <section class="page page--projects">
    <div class="projects-backdrop" aria-hidden="true">
      <RippleGrid
        variant="lines"
        :cell-size="72"
        :line-width="1"
        :color="theme.isDark ? '#7aa2ff' : '#1d4fd8'"
        :opacity="0.55"
        :light-mode="!theme.isDark"
        :ripple-strength="0.45"
        :ripple-speed="0.65"
        :glow="0.15"
        auto-ripple="center"
        :ripple-interval="8"
        :click-ripple="false"
      />
    </div>
    <header class="page-head">
      <p class="eyebrow">{{ t('projects.eyebrow') }}</p>
      <h1 :key="locale">
        <SplitText
          :text="t('projects.title')"
          split-type="chars"
          effect="rise"
          :duration="0.68"
          :stagger="26"
        />
      </h1>
      <p class="page-head__deck">{{ t('projects.deck') }}</p>
    </header>

    <div class="filter-bar">
      <div class="filter-bar__buttons" role="group" :aria-label="t('projects.filtersLabel')">
        <button
          v-for="track in tracks"
          :key="track"
          type="button"
          class="filter-btn cursor-target"
          :class="{ 'is-active': activeTrack === track }"
          :aria-pressed="activeTrack === track"
          @click="activeTrack = track"
        >
          {{ t(`projects.filters.${track}`) }}
        </button>
      </div>
      <p class="filter-bar__count" aria-live="polite">
        {{ t('projects.count', { shown: filteredProjects.length, total: projectsStore.projects.length }) }}
      </p>
    </div>

    <div v-if="filteredProjects.length" class="project-list">
      <SpotlightCard
        v-for="project in filteredProjects"
        :key="project.id"
        v-reveal
        class-name="project-row"
        :class="{
          'project-row--cover': coversOf(project).length,
          'project-row--cover-wide': isWideCover(project),
        }"
        role="article"
        :theme="theme.isDark ? 'dark' : 'light'"
        spotlight-color="var(--accent)"
        :intensity="0.13"
        :spotlight-size="320"
        :softness="0.85"
        :border-glow="0.5"
        :proximity="60"
        :style="cardVars"
      >
        <div class="project-row__num" aria-hidden="true">{{ project.number }}</div>
        <div class="project-row__body">
          <div class="project-row__meta">
            <span class="project-row__track">{{ t(`projects.filters.${project.primaryTrack}`) }}</span>
            <span>{{ l(project.date) }}</span>
          </div>
          <h2 class="project-row__title">
            <RouterLink :to="{ name: 'project-detail', params: { id: project.id } }" class="project-link cursor-target">
              {{ l(project.title) }}
            </RouterLink>
          </h2>
          <p class="project-row__summary">{{ l(project.summary) }}</p>
          <dl class="project-row__facts">
            <div>
              <dt>{{ t('projects.roleLabel') }}</dt>
              <dd>{{ l(project.role) }}</dd>
            </div>
            <div>
              <dt>{{ t('projects.statusLabel') }}</dt>
              <dd>{{ l(project.status) }}</dd>
            </div>
          </dl>
          <div class="project-row__tags">
            <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
          </div>
        </div>
        <RouterLink
          v-if="coversOf(project).length"
          :to="{ name: 'project-detail', params: { id: project.id } }"
          class="project-row__cover"
          tabindex="-1"
          aria-hidden="true"
        >
          <TiltedCard
            v-for="(cover, index) in coversOf(project)"
            :key="index"
            class-name="project-row__thumb"
            :max-tilt="12"
            :perspective="900"
            :scale="1.04"
            :lift="4"
            :glare-color="theme.isDark ? '#eef3ff' : '#ffffff'"
            :glare-opacity="theme.isDark ? 0.18 : 0.22"
            border-radius="10px"
            border-color="transparent"
          >
            <img
              :src="cover.src"
              :srcset="cover.srcset"
              sizes="(max-width: 720px) 96px, 160px"
              :width="cover.width"
              :height="cover.height"
              alt=""
              loading="lazy"
              decoding="async"
            />
          </TiltedCard>
        </RouterLink>
        <RouterLink
          :to="{ name: 'project-detail', params: { id: project.id } }"
          class="project-row__arrow cursor-target"
          :aria-label="`${t('common.viewProject')}: ${l(project.shortTitle)}`"
        >
          ↗
        </RouterLink>
      </SpotlightCard>
    </div>

    <div v-else class="empty">
      <p class="eyebrow">{{ t('projects.emptyTitle') }}</p>
      <p class="muted">{{ t('projects.emptyHint') }}</p>
    </div>
  </section>
</template>
