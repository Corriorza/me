<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()

// 个人简介列表
const introItems = [
  { labelKey: 'about.intro.data', descKey: 'about.intro.dataDesc' },
  { labelKey: 'about.intro.frontend', descKey: 'about.intro.frontendDesc' },
  { labelKey: 'about.intro.mobile', descKey: 'about.intro.mobileDesc' },
  { labelKey: 'about.intro.backend', descKey: 'about.intro.backendDesc' },
  { labelKey: 'about.intro.database', descKey: 'about.intro.databaseDesc' },
  { labelKey: 'about.intro.ai', descKey: 'about.intro.aiDesc' },
]

// 技能掌握度：初始宽度为 0，挂载后动画增长到实际值
const skills = [
  { nameKey: 'about.skills.mysql', level: 70 },
  { nameKey: 'about.skills.springBoot', level: 60 },
  { nameKey: 'about.skills.flutter', level: 50 },
  { nameKey: 'about.skills.ml', level: 80 },
  { nameKey: 'about.skills.dl', level: 30 },
  { nameKey: 'about.skills.vue3', level: 70 },
]

// 偏好「减少动态效果」时直接显示最终值，跳过 0% 首帧与过渡动画
const reduceMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const animatedLevels = ref(skills.map((s) => (reduceMotion ? s.level : 0)))

// 技能区块进入视口后再增长，滚动到该章节时才能真正看到动画
const skillsSection = ref(null)
let observer

onMounted(() => {
  if (reduceMotion) return
  if (typeof IntersectionObserver === 'undefined') {
    animatedLevels.value = skills.map((s) => s.level)
    return
  }
  observer = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting) {
        animatedLevels.value = skills.map((s) => s.level)
        observer.disconnect()
      }
    },
    { threshold: 0.3 },
  )
  if (skillsSection.value) observer.observe(skillsSection.value)
})

onUnmounted(() => observer?.disconnect())
</script>

<template>
  <section class="page">
    <h1>{{ t('about.title') }}</h1>

    <section class="section" data-no="01">
      <h2 class="section__meta">
        <span class="section-no">01</span>
        <span>{{ t('about.introHeading') }}</span>
      </h2>
      <div class="section__body" v-reveal>
        <p>{{ t('about.introHello') }}</p>
        <p>{{ t('about.introLead') }}</p>
        <ul>
          <li v-for="item in introItems" :key="item.labelKey">
            <strong>{{ t(item.labelKey) }}</strong>：{{ t(item.descKey) }}
          </li>
        </ul>
      </div>
    </section>

    <!-- 教育背景 -->
    <section class="section" data-no="02">
      <h2 class="section__meta">
        <span class="section-no">02</span>
        <span>{{ t('about.educationHeading') }}</span>
      </h2>
      <div class="section__body" v-reveal>
        <p>
          <strong>{{ t('about.educationSchool') }}</strong>
          <br />
          <span class="muted">{{ t('about.educationMajor') }} · {{ t('about.educationYears') }}</span>
        </p>
      </div>
    </section>

    <!-- 学习旅程 -->
    <section class="section" data-no="03">
      <h2 class="section__meta">
        <span class="section-no">03</span>
        <span>{{ t('about.journeyHeading') }}</span>
      </h2>
      <div class="section__body">
        <div class="timeline">
          <div class="timeline-item" v-reveal>
            <div class="timeline-date">{{ t('about.journey.stage1') }}</div>
            <div>
              <p v-for="(item, i) in tm('about.journey.stage1Items')" :key="i">{{ item }}</p>
            </div>
          </div>
          <div class="timeline-item" v-reveal>
            <div class="timeline-date">{{ t('about.journey.stage2') }}</div>
            <div>
              <p v-for="(item, i) in tm('about.journey.stage2Items')" :key="i">{{ item }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 技能掌握度 -->
    <section ref="skillsSection" class="section" data-no="04">
      <h2 class="section__meta">
        <span class="section-no">04</span>
        <span>{{ t('about.skillsHeading') }}</span>
      </h2>
      <div class="section__body" v-reveal>
        <div v-for="(skill, index) in skills" :key="skill.nameKey" class="skill-bar">
          <div class="skill-bar__label">
            <span>{{ t(skill.nameKey) }}</span>
            <span class="muted">{{ animatedLevels[index] }}%</span>
          </div>
          <div class="skill-bar__track">
            <div class="skill-bar__fill" :style="{ width: animatedLevels[index] + '%' }"></div>
          </div>
        </div>
      </div>
    </section>

  </section>
</template>
