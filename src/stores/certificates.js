import { ref } from 'vue'
import { defineStore } from 'pinia'

// 证书/成就 Store：初始为空，后续由 AZ 补充数据
export const useCertificatesStore = defineStore('certificates', () => {
  const certificates = ref([])

  return { certificates }
})
