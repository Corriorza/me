<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

// 技能数据（初始宽度为 0，动画完成后显示实际值）
const skills = [
  { nameKey: 'about.skills.mysql', level: 70 },
  { nameKey: 'about.skills.springBoot', level: 60 },
  { nameKey: 'about.skills.flutter', level: 50 },
  { nameKey: 'about.skills.ml', level: 80 },
  { nameKey: 'about.skills.dl', level: 30 },
  { nameKey: 'about.skills.vue3', level: 70 },
]

const animatedLevels = ref(skills.map(() => 0))

let timer

onMounted(() => {
  // 延迟触发动画效果
  timer = setTimeout(() => {
    animatedLevels.value = skills.map((s) => s.level)
  }, 100)
})

onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <section class="page">
    <h1>{{ t('skills.title') }}</h1>

    <section class="section" data-no="01">
      <h2 class="section__meta">
        <span class="section-no">01</span>
        <span>{{ t('skills.heading') }}</span>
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
