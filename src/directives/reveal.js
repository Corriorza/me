// v-reveal：滚动到视口时给元素加 .is-visible，触发淡入上移动画
// 基类 .reveal（隐藏态）由指令自己注入，模板只需写 v-reveal
// 可选延迟：v-reveal="80" 或 v-reveal="{ delay: 80 }"，用于错峰入场
// 尊重 prefers-reduced-motion；不支持 IntersectionObserver 时直接显示
const observerMap = new WeakMap()

function resolveDelay(value) {
  if (typeof value === 'number') return Math.max(0, value)
  if (value && typeof value === 'object' && typeof value.delay === 'number') {
    return Math.max(0, value.delay)
  }
  return 0
}

export default {
  mounted(el, binding) {
    el.classList.add('reveal')

    const delay = resolveDelay(binding.value)
    if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`)

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(el)
    observerMap.set(el, observer)
  },
  unmounted(el) {
    const observer = observerMap.get(el)
    if (observer) observer.disconnect()
  },
}
