<script setup>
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

  </section>
</template>
