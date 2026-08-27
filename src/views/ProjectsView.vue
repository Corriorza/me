<script setup>
import { useProjectsStore } from '@/stores/projects'

const projectsStore = useProjectsStore()
</script>

<template>
  <section class="page">
    <h1>我的项目</h1>

    <div class="card">
      <p class="eyebrow">项目数据来自 Pinia 的 projects Store</p>
      <p class="muted">
        在控制台执行 <code>projectsStore.addProject(...)</code> 可以动态添加。
      </p>
    </div>

    <div class="card">
      <h2>项目发展历程</h2>
      <div v-if="projectsStore.projects.length > 0" class="timeline">
        <article v-for="project in projectsStore.projects" :key="project.id" class="timeline-item">
          <div class="timeline-date">{{ project.date }}</div>
          <div>
            <h3>
              <a
                v-if="project.link"
                :href="project.link"
                target="_blank"
                rel="noopener noreferrer"
                class="project-link"
              >{{ project.title }} ↗</a>
              <template v-else>{{ project.title }}</template>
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
        <p class="eyebrow">No projects yet</p>
        <p class="muted">在控制台运行：<code>projectsStore.addProject({...})</code></p>
      </div>
    </div>
  </section>
</template>
