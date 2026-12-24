import { reactive } from 'vue'

// 全局唯一的图片放大状态，组件通过 openLightbox 传入当前资源与双语说明。
export const lightbox = reactive({
  open: false,
  src: '',
  srcset: '',
  width: 0,
  height: 0,
  alt: '',
  caption: '',
})

export function openLightbox(payload) {
  Object.assign(lightbox, payload, { open: true })
}

export function closeLightbox() {
  lightbox.open = false
}
