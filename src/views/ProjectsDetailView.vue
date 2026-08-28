<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useProjectsStore } from '@/stores/projects'

const { t } = useI18n()
const route = useRoute()
const projectsStore = useProjectsStore()

const project = computed(() =>
  projectsStore.projects.find((p) => String(p.id) === String(route.params.id)),
)
</script>

<template>
  <section class="page">
    <RouterLink :to="{ name: 'projects' }" class="back-link">← {{ t('common.back') }}</RouterLink>

    <template v-if="project">
      <p class="timeline-date" style="margin-top: 2rem;">{{ project.date }}</p>
      <h1>{{ project.title }}</h1>

      <div v-reveal class="detail-body">
        <p>{{ project.description }}</p>
        <div>
          <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
        <div v-if="project.link" class="actions">
          <a
            :href="project.link"
            target="_blank"
            rel="noopener noreferrer"
            class="btn"
          >{{ t('common.viewProject') }} ↗</a>
        </div>
      </div>
    </template>

    <div v-else class="empty">
      <p class="eyebrow">{{ t('projects.notFound') }}</p>
    </div>
  </section>
</template>
