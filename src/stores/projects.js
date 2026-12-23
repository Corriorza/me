import { ref } from 'vue'
import { defineStore } from 'pinia'
import { projects as projectRecords, findProject } from '@/data/projects'

// 项目 Store：组件读取集中管理的项目内容，筛选逻辑留在页面层。
export const useProjectsStore = defineStore('projects', () => {
  const projects = ref(projectRecords)

  function getProject(id) {
    return findProject(id)
  }

  return { projects, getProject }
})
