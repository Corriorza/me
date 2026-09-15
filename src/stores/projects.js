import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

// 项目列表 Store：演示 state + getter + action 的完整用法
export const useProjectsStore = defineStore('projects', () => {
  // state
  const projects = ref([
    {
      id: 1,
      title: 'APP 开发',
      description:
        '使用 Flutter 搭建的校园场景社交应用 Demo，遵循 Material 规范，集成 lucide 图标、阿里普惠体、bloc 状态管理与 go_router 路由。',
      tags: ['Flutter', 'Bloc', 'Go Router'],
      date: '2025-03 至今',
    },
    {
      id: 2,
      title: 'PELT + Stacking 时间序列氢价预测研究',
      description: '基于 PELT 变点检测与 Stacking 集成学习的氢气价格预测研究。',
      tags: ['Python', '机器学习', 'Stacking'],
      date: '2025-10 至今',
      link: 'https://gitee.com/Corriorza/hydrogen-price-prediction（暂为私有）',
    },
    {
      id: 3,
      title: '个人主页',
      description: '就是你正在看的这个个人网页项目，使用 Vue 3 + Vue Router + Pinia 搭建。',
      tags: ['Vue 3', 'Vite'],
      date: '2026-08 至今',
      link: 'https://gitee.com/Corriorza/me',
    },
  ])

  // getter：根据标签筛选，类似计算属性
  const featured = computed(() =>
    projects.value.filter((p) => p.tags.includes('Vue 3')),
  )

  // action：新增项目（未传 id 时自动分配，避免 key 冲突）
  function addProject(project) {
    const nextId = projects.value.reduce((max, p) => Math.max(max, p.id), 0) + 1
    projects.value.push({
      ...project,
      id: project.id ?? nextId,
    })
  }

  return { projects, featured, addProject }
})
