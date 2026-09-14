<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import MediaFrame from '@/components/MediaFrame.vue'
import { clubs } from '@/data/clubs'
import { certificates } from '@/data/certificates'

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

let timer

onMounted(() => {
  if (reduceMotion) return
  timer = setTimeout(() => {
    animatedLevels.value = skills.map((s) => s.level)
  }, 100)
})

onUnmounted(() => clearTimeout(timer))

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
    <section class="section" data-no="04">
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

    <!-- 社团经历：左侧时间段，右侧职务、描述与活动照 -->
    <section class="section" data-no="05">
      <h2 class="section__meta">
        <span class="section-no">05</span>
        <span>{{ t('about.clubsHeading') }}</span>
      </h2>
      <div class="section__body">
        <div class="timeline">
          <article v-for="club in clubs" :key="club.id" v-reveal class="timeline-item">
            <div class="timeline-date">{{ t(club.periodKey) }}</div>
            <div>
              <h3>{{ t(club.roleKey) }}</h3>
              <p>{{ t(club.descKey) }}</p>
              <div
                class="media-grid"
                :class="{ 'media-grid--single': club.srcs.length === 1 }"
              >
                <MediaFrame
                  v-for="(src, index) in club.srcs"
                  :key="index"
                  :src="src"
                  :alt="t(club.roleKey)"
                  :label="t(club.roleKey)"
                />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 荣誉证书：左侧证书名，右侧证书图 -->
    <section class="section" data-no="06">
      <h2 class="section__meta">
        <span class="section-no">06</span>
        <span>{{ t('about.certificatesHeading') }}</span>
      </h2>
      <div class="section__body">
        <div class="timeline">
          <article
            v-for="cert in certificates"
            :key="cert.id"
            v-reveal
            class="timeline-item"
          >
            <div class="timeline-date">{{ t(cert.nameKey) }}</div>
            <div>
              <div class="media-grid media-grid--single">
                <MediaFrame
                  v-for="(src, index) in cert.srcs"
                  :key="index"
                  :src="src"
                  :alt="t(cert.nameKey)"
                  :label="t(cert.nameKey)"
                />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

  </section>
</template>
