<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useProjectsStore } from '@/stores/projects'
import { localize } from '@/utils/localize'
import CaseFigure from '@/components/CaseFigure.vue'
import PhoneStrip from '@/components/PhoneStrip.vue'

const { t, locale } = useI18n()
const route = useRoute()
const projectsStore = useProjectsStore()

const l = (value) => localize(value, locale.value)
const project = computed(() => projectsStore.getProject(route.params.id))
// 标题冒号后的解释部分单独渲染，字号更小一级
const titleParts = computed(() => {
  const title = l(project.value?.title || '')
  const match = title.match(/^(.+?)[:：]\s*(.+)$/)
  return match ? { main: match[1], sub: match[2] } : { main: title, sub: '' }
})
// 带 items 的是手机截图条，其余是单张图表
const figureComponent = (figure) => (figure.items ? PhoneStrip : CaseFigure)

const isWrapFigure = (figure) => figure.layout === 'wrap-left' || figure.layout === 'wrap-right'
// 浮动图放在正文容器内，让文字环绕；其余图保持在区块级排布
const wrapFigures = (section) => (section.figures || []).filter(isWrapFigure)
const mediaClass = (section) => {
  const layout = (section.figures || []).find(
    (figure) => figure.layout === 'side-left' || figure.layout === 'side-right',
  )?.layout
  if (layout === 'side-left') return 'case-section--media case-section--media-left'
  if (layout === 'side-right') return 'case-section--media case-section--media-right'
  return null
}
// 相邻的两张半宽图合并为一行并排展示
function figureBlocks(section) {
  const blocks = []
  for (const figure of section.figures || []) {
    if (isWrapFigure(figure)) continue
    const last = blocks[blocks.length - 1]
    if (figure.layout === 'half' && last?.layout === 'half' && last.figures.length < 2) {
      last.figures.push(figure)
    } else {
      blocks.push({ layout: figure.layout || 'full', figures: [figure] })
    }
  }
  return blocks
}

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
        <div class="case-head__main">
          <h1>
            <span class="case-head__title-main">{{ titleParts.main }}</span>
            <span v-if="titleParts.sub" class="case-head__title-sub">{{ titleParts.sub }}</span>
          </h1>
          <div class="case-head__aside">
            <p class="case-head__dek">{{ l(project.summary) }}</p>
            <div class="case-tags">
              <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
          </div>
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
          :class="[
            mediaClass(section),
            section.layout === 'stacked' ? 'case-section--stacked' : null,
            section.layout === 'stacked-side' ? 'case-section--stacked-side' : null,
          ]"
          :data-no="section.no"
        >
          <div class="case-section__side">
            <span class="case-section__no">{{ section.no }}</span>
            <h2>{{ l(section.title) }}</h2>
          </div>
          <div class="case-section__content">
            <component
              :is="figureComponent(figure)"
              v-for="(figure, index) in wrapFigures(section)"
              :key="`wrap-${index}`"
              :figure="figure"
            />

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

          </div>

          <figure v-if="section.comparison" class="comparison">
            <figcaption>{{ l(section.comparison.title) }}</figcaption>
            <div
              v-for="(item, index) in section.comparison.items"
              :key="index"
              class="comparison__row"
              :class="{ 'is-highlight': item.highlight }"
            >
              <div class="comparison__head">
                <span>{{ l(item.label) }}</span>
                <span class="comparison__value">{{ item.display }}</span>
              </div>
              <div class="comparison__track" aria-hidden="true">
                <div class="comparison__fill" :style="{ width: barWidth(section.comparison, item) }"></div>
              </div>
            </div>
            <p class="comparison__note">{{ l(section.comparison.note) }}</p>
          </figure>

          <template v-for="(block, index) in figureBlocks(section)" :key="`figure-${index}`">
            <div v-if="block.figures.length > 1" class="case-figure-row">
              <component
                :is="figureComponent(figure)"
                v-for="(figure, i) in block.figures"
                :key="i"
                :figure="figure"
              />
            </div>
            <component v-else :is="figureComponent(block.figures[0])" :figure="block.figures[0]" />
          </template>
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
