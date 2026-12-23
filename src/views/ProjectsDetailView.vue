<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useProjectsStore } from '@/stores/projects'
import { localize } from '@/utils/localize'

const { t, locale } = useI18n()
const route = useRoute()
const projectsStore = useProjectsStore()

const l = (value) => localize(value, locale.value)
const project = computed(() => projectsStore.getProject(route.params.id))

const nextProject = computed(() => {
  if (!project.value) return null
  const list = projectsStore.projects
  const index = list.findIndex((item) => item.id === project.value.id)
  return list[(index + 1) % list.length]
})

function barWidth(comparison, item) {
  const max = Math.max(...comparison.items.map((entry) => entry.value))
  return `${Math.round((item.value / max) * 100)}%`
}
</script>

<template>
  <section class="page">
    <RouterLink :to="{ name: 'projects' }" class="back-link">← {{ t('projects.back') }}</RouterLink>

    <template v-if="project">
      <header class="case-head">
        <div class="case-head__top">
          <p class="eyebrow">{{ t(`projects.filters.${project.primaryTrack}`) }} / {{ project.number }}</p>
          <span class="case-status">{{ l(project.status) }}</span>
        </div>
        <h1>{{ l(project.title) }}</h1>
        <p class="case-head__dek">{{ l(project.summary) }}</p>
        <div class="case-tags">
          <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
      </header>

      <dl class="case-meta">
        <div>
          <dt>{{ t('projects.roleLabel') }}</dt>
          <dd>{{ l(project.role) }}</dd>
        </div>
        <div>
          <dt>{{ t('projects.typeLabel') }}</dt>
          <dd>{{ l(project.type) }}</dd>
        </div>
        <div>
          <dt>{{ t('projects.dateLabel') }}</dt>
          <dd>{{ l(project.date) }}</dd>
        </div>
        <div>
          <dt>{{ t('projects.statusLabel') }}</dt>
          <dd>{{ l(project.status) }}</dd>
        </div>
      </dl>

      <div v-if="project.metrics?.length" class="case-metrics">
        <div v-for="(metric, index) in project.metrics" :key="index" class="case-metric">
          <div class="case-metric__value">{{ l(metric.value) }}</div>
          <div class="case-metric__label">{{ l(metric.label) }}</div>
        </div>
      </div>

      <div class="case-body">
        <section
          v-for="section in project.sections"
          :key="section.no"
          class="case-section"
          :data-no="section.no"
        >
          <div class="case-section__side">
            <span class="case-section__no">{{ section.no }}</span>
            <h2>{{ l(section.title) }}</h2>
          </div>
          <div class="case-section__content">
            <template v-if="section.paragraphs">
              <p v-for="(paragraph, index) in section.paragraphs" :key="index">
                {{ l(paragraph) }}
              </p>
            </template>

            <ol v-if="section.steps" class="flow">
              <li v-for="step in section.steps" :key="step.no" class="flow__step">
                <span class="flow__no">{{ step.no }}</span>
                <h3>{{ l(step.title) }}</h3>
                <p>{{ l(step.desc) }}</p>
              </li>
            </ol>

            <ul v-if="section.bullets" class="case-bullets">
              <li v-for="(bullet, index) in section.bullets" :key="index">{{ l(bullet) }}</li>
            </ul>

            <figure v-if="section.comparison" class="comparison">
              <figcaption>{{ l(section.comparison.title) }}</figcaption>
              <div
                v-for="item in section.comparison.items"
                :key="item.label"
                class="comparison__row"
                :class="{ 'is-highlight': item.highlight }"
              >
                <div class="comparison__head">
                  <span>{{ item.label }}</span>
                  <span class="comparison__value">{{ item.display }}</span>
                </div>
                <div class="comparison__track" aria-hidden="true">
                  <div class="comparison__fill" :style="{ width: barWidth(section.comparison, item) }"></div>
                </div>
              </div>
              <p class="comparison__note">{{ l(section.comparison.note) }}</p>
            </figure>
          </div>
        </section>
      </div>

      <div v-if="project.links?.length" class="case-links">
        <span class="case-links__label">{{ t('projects.sourceLabel') }}</span>
        <a
          v-for="link in project.links"
          :key="link.url"
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
          class="text-link"
        >
          {{ l(link.label) }} ↗
        </a>
      </div>

      <footer class="case-footer">
        <RouterLink :to="{ name: 'projects' }" class="btn btn--ghost">
          ← {{ t('projects.back') }}
        </RouterLink>
        <RouterLink
          v-if="nextProject"
          :to="{ name: 'project-detail', params: { id: nextProject.id } }"
          class="next-case"
        >
          <span class="eyebrow">{{ t('projects.nextCase') }}</span>
          <strong>{{ l(nextProject.shortTitle) }} <span aria-hidden="true">→</span></strong>
        </RouterLink>
      </footer>
    </template>

    <div v-else class="empty empty--detail">
      <p class="eyebrow">{{ t('projects.notFound') }}</p>
      <RouterLink :to="{ name: 'projects' }" class="text-link">{{ t('projects.back') }} →</RouterLink>
    </div>
  </section>
</template>
