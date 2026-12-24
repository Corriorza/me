<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useProjectsStore } from '@/stores/projects'
import { localize } from '@/utils/localize'
import { media } from '@/data/media'

const { t, locale } = useI18n()
const projectsStore = useProjectsStore()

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
  <section class="page">
    <header class="page-head">
      <p class="eyebrow">{{ t('projects.eyebrow') }}</p>
      <h1>{{ t('projects.title') }}</h1>
      <p class="page-head__deck">{{ t('projects.deck') }}</p>
    </header>

    <div class="filter-bar">
      <div class="filter-bar__buttons" role="group" :aria-label="t('projects.filtersLabel')">
        <button
          v-for="track in tracks"
          :key="track"
          type="button"
          class="filter-btn"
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
      <article
        v-for="project in filteredProjects"
        :key="project.id"
        class="project-row"
        :class="{
          'project-row--cover': coversOf(project).length,
          'project-row--cover-wide': isWideCover(project),
        }"
        v-reveal
      >
        <div class="project-row__num" aria-hidden="true">{{ project.number }}</div>
        <div class="project-row__body">
          <div class="project-row__meta">
            <span class="project-row__track">{{ t(`projects.filters.${project.primaryTrack}`) }}</span>
            <span>{{ l(project.date) }}</span>
          </div>
          <h2 class="project-row__title">
            <RouterLink :to="{ name: 'project-detail', params: { id: project.id } }" class="project-link">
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
          <span v-for="(cover, index) in coversOf(project)" :key="index" class="project-row__thumb">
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
          </span>
        </RouterLink>
        <RouterLink
          :to="{ name: 'project-detail', params: { id: project.id } }"
          class="project-row__arrow"
          :aria-label="`${t('common.viewProject')}: ${l(project.shortTitle)}`"
        >
          ↗
        </RouterLink>
      </article>
    </div>

    <div v-else class="empty">
      <p class="eyebrow">{{ t('projects.emptyTitle') }}</p>
      <p class="muted">{{ t('projects.emptyHint') }}</p>
    </div>
  </section>
</template>
