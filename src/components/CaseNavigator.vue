<template>
  <div class="case-nav">
    <div class="case-progress" aria-hidden="true">
      <span ref="progressRef" class="case-progress__fill" />
    </div>
    <nav v-if="sections.length" class="case-rail" :aria-label="t('projects.tocLabel')">
      <ol class="case-rail__list">
        <li v-for="(section, index) in sections" :key="section.no">
          <button
            type="button"
            class="case-rail__item"
            :class="{ 'is-active': activeIndex === index }"
            :aria-current="activeIndex === index ? 'true' : undefined"
            :aria-label="`${section.no} ${section.title}`"
            @click="goTo(section.no)"
          >
            <span class="case-rail__label" aria-hidden="true">{{ section.no }} · {{ section.title }}</span>
            <span class="case-rail__no">{{ section.no }}</span>
            <span class="case-rail__dot" aria-hidden="true" />
          </button>
        </li>
      </ol>
    </nav>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  sections: { type: Array, default: () => [] },
})

const { t } = useI18n()
const progressRef = useTemplateRef('progressRef')
const activeIndex = ref(0)

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
let sectionEls = []
let raf = 0

function collectSections() {
  sectionEls = props.sections
    .map((section) => document.getElementById(`case-section-${section.no}`))
    .filter(Boolean)
}

function update() {
  raf = 0
  const doc = document.documentElement
  const scrollY = window.scrollY || doc.scrollTop || 0
  const maxScroll = doc.scrollHeight - window.innerHeight

  const fill = progressRef.value
  if (fill) {
    const head = document.querySelector('.case-head')
    const footer = document.querySelector('.case-footer')
    const headTop = head ? head.getBoundingClientRect().top + scrollY : 0
    const footerBottom = footer ? footer.getBoundingClientRect().bottom + scrollY : doc.scrollHeight
    const start = headTop
    const end = footerBottom - window.innerHeight
    const range = end - start
    const progress = range > 0 ? clamp((scrollY - start) / range, 0, 1) : maxScroll <= 0 ? 1 : 0
    fill.style.transform = `scaleX(${progress.toFixed(4)})`
  }

  if (!sectionEls.length) return
  const probe = scrollY + 150
  let current = 0
  sectionEls.forEach((el, index) => {
    const top = el.getBoundingClientRect().top + scrollY
    if (top <= probe) current = index
  })
  // 最后一个章节可能较短，滚动到底时其顶部仍低于探针线，需显式选中
  if (maxScroll > 0 && scrollY >= maxScroll - 2) current = sectionEls.length - 1
  activeIndex.value = current
}

function schedule() {
  if (!raf) raf = requestAnimationFrame(update)
}

function goTo(no) {
  const el = document.getElementById(`case-section-${no}`)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

function bind() {
  collectSections()
  update()
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule, { passive: true })
}

function unbind() {
  window.removeEventListener('scroll', schedule)
  window.removeEventListener('resize', schedule)
  if (raf) cancelAnimationFrame(raf)
  raf = 0
}

onMounted(() => {
  bind()
  document.fonts?.ready?.then(schedule)
})

watch(
  () => props.sections,
  () => {
    collectSections()
    schedule()
  },
  { flush: 'post' },
)

onBeforeUnmount(unbind)
</script>

<style scoped>
.case-progress {
  position: fixed;
  inset: 0 0 auto;
  z-index: 60;
  height: 2px;
  background: color-mix(in srgb, var(--border) 70%, transparent);
  pointer-events: none;
}

.case-progress__fill {
  display: block;
  width: 100%;
  height: 100%;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left center;
}

.case-rail {
  position: fixed;
  top: 50%;
  right: 14px;
  z-index: 35;
  transform: translateY(-50%);
}

.case-rail__list {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.case-rail__item {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 7px;
  padding: 5px 6px 5px 8px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.62rem;
  line-height: 1;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition: color 0.2s ease;
}

.case-rail__no {
  transition: color 0.2s ease;
}

.case-rail__dot {
  width: 6px;
  height: 6px;
  flex: none;
  border: 1px solid currentColor;
  border-radius: 50%;
  transition: background-color 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
}

.case-rail__item:hover,
.case-rail__item:focus-visible {
  color: var(--text);
}

.case-rail__item:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.case-rail__item.is-active {
  color: var(--accent);
}

.case-rail__item.is-active .case-rail__dot {
  background: var(--accent);
  border-color: var(--accent);
  transform: scale(1.3);
}

.case-rail__label {
  position: absolute;
  top: 50%;
  right: calc(100% + 8px);
  max-width: 16rem;
  padding: 0.32rem 0.6rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  color: var(--text);
  font-family: var(--font-sans);
  font-size: 0.72rem;
  line-height: 1.4;
  letter-spacing: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  opacity: 0;
  pointer-events: none;
  transform: translate(6px, -50%);
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.case-rail__item:hover .case-rail__label,
.case-rail__item:focus-visible .case-rail__label {
  opacity: 1;
  transform: translate(0, -50%);
}

@media (max-width: 1279px) {
  .case-rail {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .case-rail__item,
  .case-rail__dot,
  .case-rail__label {
    transition: none;
  }

  .case-rail__label {
    transform: translate(0, -50%);
  }
}
</style>
