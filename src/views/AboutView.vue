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
    <h1>{{ t('about.title') }}</h1>

    <div class="card">
      <p>{{ t('about.introHello') }}</p>
      <p>{{ t('about.introLead') }}</p>
      <ul>
        <li v-for="item in introItems" :key="item.labelKey">
          <strong>{{ t(item.labelKey) }}</strong>：{{ t(item.descKey) }}
        </li>
      </ul>
    </div>

    <!-- 教育背景 -->
    <div class="card">
      <h2>{{ t('about.educationHeading') }}</h2>
      <p class="muted">{{ t('about.educationPlaceholder') }}</p>
    </div>

    <!-- 学习旅程 -->
    <div class="card">
      <h2>{{ t('about.journeyHeading') }}</h2>
      <div class="timeline">
        <div class="timeline-item">
          <div class="timeline-date">{{ t('about.journey.stage1') }}</div>
          <div>
            <p v-for="(item, i) in tm('about.journey.stage1Items')" :key="i">{{ item }}</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-date">{{ t('about.journey.stage2') }}</div>
          <div>
            <p v-for="(item, i) in tm('about.journey.stage2Items')" :key="i">{{ item }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 技能掌握度 -->
    <div class="card">
      <h2>{{ t('about.skillsHeading') }}</h2>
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
</template>
