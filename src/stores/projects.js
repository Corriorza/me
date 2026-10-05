import { ref } from 'vue'
import { defineStore } from 'pinia'

// 项目列表 Store：集中管理项目数据，供项目页与详情页读取
export const useProjectsStore = defineStore('projects', () => {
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

  return { projects }
})
