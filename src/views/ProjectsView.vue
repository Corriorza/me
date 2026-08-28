<script setup>
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useProjectsStore } from '@/stores/projects'

const { t } = useI18n()
const projectsStore = useProjectsStore()
</script>

<template>
  <section class="page">
    <h1>{{ t('projects.title') }}</h1>

    <div class="card">
      <h2>{{ t('projects.heading') }}</h2>
      <div v-if="projectsStore.projects.length > 0" class="timeline">
        <article v-for="project in projectsStore.projects" :key="project.id" class="timeline-item">
          <div class="timeline-date">{{ project.date }}</div>
          <div>
            <h3>
              <RouterLink
                :to="{ name: 'project-detail', params: { id: project.id } }"
                class="project-link"
              >{{ project.title }} →</RouterLink>
            </h3>
            <p>{{ project.description }}</p>
            <div>
              <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
          </div>
        </article>
      </div>

      <!-- 无项目时的空状态 -->
      <div v-else class="empty">
        <p class="eyebrow">{{ t('projects.emptyTitle') }}</p>
        <p class="muted">{{ t('projects.emptyHint') }}</p>
      </div>
    </div>
  </section>
</template>
