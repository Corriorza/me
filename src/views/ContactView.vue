<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useThemeStore } from '@/stores/theme'
import Magnet from '@/components/vue-bits/Magnet/Magnet.vue'
import RippleGrid from '@/components/vue-bits/RippleGrid/RippleGrid.vue'
import ShinyText from '@/components/vue-bits/ShinyText/ShinyText.vue'
import SpotlightCard from '@/components/vue-bits/SpotlightCard/SpotlightCard.vue'
import GuestbookSection from '@/components/GuestbookSection.vue'

const { t, tm, locale } = useI18n()
const theme = useThemeStore()

const cardVars = {
  '--spotlight-card-surface': 'var(--surface)',
  '--spotlight-card-border': 'transparent',
  '--spotlight-card-shadow': 'none',
}

const email = '1147730081@qq.com'

const channels = [
  { name: 'Email', url: `mailto:${email}` },
  { name: 'Gitee', url: 'https://gitee.com/Corriorza' },
  { name: 'GitHub', url: 'https://github.com/Corriorza' },
]

const COPY_RESET_MS = 2200
const copyState = ref('idle')
let copyTimer = 0

const copyLabel = computed(() => {
  if (copyState.value === 'copied') return t('contact.copied')
  if (copyState.value === 'failed') return t('contact.copyFailed')
  return t('contact.copyEmail')
})

const copyLive = computed(() => {
  if (copyState.value === 'copied') return t('contact.copyLive')
  if (copyState.value === 'failed') return t('contact.copyFailedLive')
  return ''
})

async function writeClipboard() {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(email)
      return true
    } catch {
      // 非安全上下文或权限被拒时回退到选区复制
    }
  }
  try {
    const field = document.createElement('textarea')
    field.value = email
    field.setAttribute('readonly', '')
    field.style.position = 'fixed'
    field.style.opacity = '0'
    document.body.appendChild(field)
    field.select()
    const ok = document.execCommand('copy')
    field.remove()
    return ok
  } catch {
    return false
  }
}

async function copyEmail() {
  const ok = await writeClipboard()
  copyState.value = ok ? 'copied' : 'failed'
  window.clearTimeout(copyTimer)
  copyTimer = window.setTimeout(() => {
    copyState.value = 'idle'
  }, COPY_RESET_MS)
}

onBeforeUnmount(() => window.clearTimeout(copyTimer))
</script>

<template>
  <section class="page page--contact">
    <div class="contact-backdrop" aria-hidden="true">
      <RippleGrid
        variant="lines"
        :cell-size="72"
        :line-width="1"
        :color="theme.isDark ? '#7aa2ff' : '#1d4fd8'"
        :opacity="0.55"
        :light-mode="!theme.isDark"
        :ripple-strength="0.45"
        :ripple-speed="0.65"
        :glow="0.15"
        auto-ripple="center"
        :ripple-interval="8"
        :click-ripple="false"
      />
    </div>
    <header class="contact-hero">
      <div class="contact-hero__top">
        <p class="eyebrow">{{ t('contact.eyebrow') }}</p>
        <p class="contact-hero__edition">CORRIORZA / 2027</p>
      </div>
      <div class="contact-hero__rule" aria-hidden="true" />
      <div class="contact-hero__main">
        <div class="contact-hero__copy">
          <h1 :key="locale" class="contact-hero__title">
            <span class="contact-hero__line-wrap">
              <span class="contact-hero__line-mask"><span class="contact-hero__line contact-hero__line--1">{{ t('contact.motionLine1') }}</span></span>
            </span>
            <span class="contact-hero__line-wrap">
              <span class="contact-hero__line-mask"><span class="contact-hero__line contact-hero__line--2">{{ t('contact.motionLine2') }}</span></span>
              <span class="contact-hero__underline" aria-hidden="true" />
            </span>
          </h1>
          <p class="contact-hero__deck">{{ t('contact.deck') }}</p>
        </div>
        <div class="contact-hero__visual" aria-hidden="true">
          <div class="contact-hero__envelope">
            <svg viewBox="0 0 360 260">
              <rect class="hr-stroke hr-env__body" x="30" y="30" width="300" height="200" rx="2" />
              <path class="hr-stroke hr-env__flap" d="M30 30 L180 145 L330 30" />
              <circle class="hr-stroke hr-status__ring" cx="180" cy="30" r="16" />
              <circle class="hr-status__dot" cx="180" cy="30" r="6.5" />
            </svg>
          </div>
          <svg class="contact-hero__arrow" viewBox="0 0 288 36">
            <path class="hr-arrow__line" d="M0 18H288M264 0L288 18L264 36" />
          </svg>
        </div>
      </div>
    </header>

    <div class="contact-layout">
      <SpotlightCard
        v-reveal
        class-name="contact-panel"
        role="region"
        :aria-label="t('contact.infoHeading')"
        :theme="theme.isDark ? 'dark' : 'light'"
        spotlight-color="var(--accent)"
        :intensity="0.16"
        :spotlight-size="280"
        :softness="0.85"
        :border-glow="0.5"
        :proximity="60"
        :style="cardVars"
      >
        <h2>{{ t('contact.infoHeading') }}</h2>
        <div class="contact-block">
          <p class="eyebrow">EMAIL</p>
          <p class="contact-email">{{ t('contact.directEmail') }}</p>
          <div class="contact-email__row">
            <a class="contact-email__link cursor-target" :href="`mailto:${email}`">
              <ShinyText
                :text="email"
                trigger="hover"
                :color="theme.isDark ? '#edf1f7' : '#11161d'"
                :shine-color="theme.isDark ? '#7aa2ff' : '#1d4fd8'"
                :speed="1.6"
                :glow="0"
              />
            </a>
            <button
              type="button"
              class="contact-copy cursor-target"
              :class="{ 'is-copied': copyState === 'copied', 'is-failed': copyState === 'failed' }"
              @click="copyEmail"
            >
              {{ copyLabel }}
            </button>
          </div>
          <p class="contact-email__tip">{{ t('contact.emailTip') }}</p>
          <p class="sr-only" role="status" aria-live="polite">{{ copyLive }}</p>
        </div>
        <div class="contact-block">
          <p class="eyebrow">{{ t('contact.channels') }}</p>
          <p class="contact-channels">
            <template v-for="(channel, index) in channels" :key="channel.name">
              <Magnet
                wrapper-class-name="contact-channel"
                :magnet-strength="1.2"
                :max-offset="6"
                :padding="30"
              >
                <a
                  class="social-link cursor-target"
                  :href="channel.url"
                  :target="channel.url.startsWith('mailto:') ? undefined : '_blank'"
                  :rel="channel.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
                >{{ channel.name }}</a>
              </Magnet>
              <span v-if="index < channels.length - 1" class="contact-channels__sep" aria-hidden="true">/</span>
            </template>
          </p>
        </div>
      </SpotlightCard>

      <SpotlightCard
        v-reveal="90"
        class-name="contact-aside"
        role="complementary"
        :theme="theme.isDark ? 'dark' : 'light'"
        spotlight-color="var(--accent)"
        :intensity="0.16"
        :spotlight-size="280"
        :softness="0.85"
        :border-glow="0.5"
        :proximity="60"
        :style="cardVars"
      >
        <div class="contact-block">
          <p class="eyebrow">{{ t('contact.statusEyebrow') }}</p>
          <p class="contact-status">
            <span class="contact-status__dot" aria-hidden="true" />
            {{ t('contact.statusValue') }}
          </p>
          <p class="contact-status__note">{{ t('contact.statusNote') }}</p>
          <dl class="contact-facts">
            <div>
              <dt>{{ t('contact.citiesLabel') }}</dt>
              <dd>{{ t('contact.cities') }}</dd>
            </div>
            <div>
              <dt>{{ t('contact.arrivalLabel') }}</dt>
              <dd>{{ t('contact.arrivalValue') }}</dd>
            </div>
            <div>
              <dt>{{ t('contact.daysLabel') }}</dt>
              <dd>{{ t('contact.daysValue') }}</dd>
            </div>
            <div>
              <dt>{{ t('contact.durationLabel') }}</dt>
              <dd>{{ t('contact.durationValue') }}</dd>
            </div>
            <div>
              <dt>{{ t('contact.replyLabel') }}</dt>
              <dd>{{ t('contact.replyValue') }}</dd>
            </div>
          </dl>
        </div>
        <div class="contact-block">
          <h2>{{ t('contact.focusHeading') }}</h2>
          <ul class="contact-focus">
            <li v-for="item in tm('contact.focusItems')" :key="item">{{ item }}</li>
          </ul>
        </div>
      </SpotlightCard>
    </div>

    <GuestbookSection />

    <section class="contact-profile" aria-labelledby="contact-profile-title">
      <header class="contact-profile__head" v-reveal>
        <p class="eyebrow">{{ t('contact.profileEyebrow') }}</p>
        <h2 id="contact-profile-title">{{ t('contact.profileHeading') }}</h2>
      </header>
      <div class="contact-profile__grid">
        <article class="contact-profile__item" v-reveal>
          <h3>{{ t('contact.educationHeading') }}</h3>
          <p class="contact-profile__main">{{ t('contact.educationSchool') }}</p>
          <p class="contact-profile__sub">{{ t('contact.educationMajor') }}</p>
          <dl class="contact-facts">
            <div>
              <dt>{{ t('contact.languageLabel') }}</dt>
              <dd>{{ t('contact.languageValue') }}</dd>
            </div>
            <div>
              <dt>{{ t('contact.coursesLabel') }}</dt>
              <dd>{{ t('contact.coursesValue') }}</dd>
            </div>
          </dl>
        </article>
        <article class="contact-profile__item" v-reveal="90">
          <h3>{{ t('contact.skillsHeading') }}</h3>
          <dl class="contact-facts">
            <div>
              <dt>{{ t('contact.skillsDataLabel') }}</dt>
              <dd>{{ t('contact.skillsData') }}</dd>
            </div>
            <div>
              <dt>{{ t('contact.skillsProductLabel') }}</dt>
              <dd>{{ t('contact.skillsProduct') }}</dd>
            </div>
            <div>
              <dt>{{ t('contact.skillsLangLabel') }}</dt>
              <dd>{{ t('contact.skillsLang') }}</dd>
            </div>
            <div>
              <dt>{{ t('contact.skillsFrameworkLabel') }}</dt>
              <dd>{{ t('contact.skillsFramework') }}</dd>
            </div>
            <div>
              <dt>{{ t('contact.skillsToolsLabel') }}</dt>
              <dd>{{ t('contact.skillsTools') }}</dd>
            </div>
            <div>
              <dt>{{ t('contact.skillsAgentLabel') }}</dt>
              <dd>{{ t('contact.skillsAgent') }}</dd>
            </div>
            <div>
              <dt>{{ t('contact.skillsBusinessLabel') }}</dt>
              <dd>{{ t('contact.skillsBusiness') }}</dd>
            </div>
          </dl>
        </article>
        <article class="contact-profile__item contact-profile__item--wide" v-reveal="150">
          <h3>{{ t('contact.campusHeading') }}</h3>
          <ul class="contact-campus">
            <li>
              <div>
                <p class="contact-campus__role">{{ t('contact.campusClubRole') }}</p>
                <p class="contact-campus__meta">{{ t('contact.campusClubMeta') }}</p>
              </div>
              <p class="contact-campus__desc">{{ t('contact.campusClubDesc') }}</p>
            </li>
            <li>
              <div>
                <p class="contact-campus__role">{{ t('contact.campusClassRole') }}</p>
              </div>
              <p class="contact-campus__desc">{{ t('contact.campusClassDesc') }}</p>
            </li>
            <li>
              <div>
                <p class="contact-campus__role">{{ t('contact.campusVolunteerRole') }}</p>
                <p class="contact-campus__meta">{{ t('contact.campusVolunteerMeta') }}</p>
              </div>
              <p class="contact-campus__desc">{{ t('contact.campusVolunteerDesc') }}</p>
            </li>
          </ul>
        </article>
      </div>
    </section>
  </section>
</template>
