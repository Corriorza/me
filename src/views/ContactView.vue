<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const name = ref('')
const message = ref('')
const email = '1147730081@qq.com'

// 没有后端，提交时通过 mailto 唤起邮件客户端发送
function submit() {
  const subject = encodeURIComponent(t('contact.mailSubject', { name: name.value || 'Corriorza' }))
  const body = encodeURIComponent(message.value)
  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
}

function openCollab() {
  const subject = encodeURIComponent(t('contact.collabSubject'))
  window.location.href = `mailto:${email}?subject=${subject}`
}

const channels = [
  { name: 'Email', url: `mailto:${email}` },
  { name: 'Gitee', url: 'https://gitee.com/Corriorza' },
  { name: 'GitHub', url: 'https://github.com/Corriorza' },
]

const services = [
  { titleKey: 'home.services.web.title', descKey: 'home.services.web.desc' },
  { titleKey: 'home.services.flutter.title', descKey: 'home.services.flutter.desc' },
  { titleKey: 'home.services.backend.title', descKey: 'home.services.backend.desc' },
  { titleKey: 'home.services.ml.title', descKey: 'home.services.ml.desc' },
]
</script>

<template>
  <section class="page">
    <h1>{{ t('contact.title') }}</h1>

    <section class="section" data-no="01">
      <h2 class="section__meta">
        <span class="section-no">01</span>
        <span>{{ t('contact.formHeading') }}</span>
      </h2>
      <div class="section__body" v-reveal>
        <form @submit.prevent="submit">
          <div class="field">
            <label for="name">{{ t('contact.nameLabel') }}</label>
            <input id="name" v-model="name" type="text" :placeholder="t('contact.namePlaceholder')" />
          </div>
          <div class="field">
            <label for="message">{{ t('contact.messageLabel') }}</label>
            <textarea
              id="message"
              v-model="message"
              rows="4"
              :placeholder="t('contact.messagePlaceholder')"
            ></textarea>
          </div>
          <button type="submit" class="btn">{{ t('contact.submit') }}</button>
        </form>

        <p class="muted" style="margin-top: 1.5rem;">
          {{ t('contact.directEmail') }}
          <a class="social-link" :href="'mailto:' + email">{{ email }}</a>
        </p>
        <p class="muted" style="margin-top: 1rem;">
          {{ t('contact.channels') }}
          <span v-for="(c, i) in channels" :key="c.name">
            <a
              class="social-link"
              :href="c.url"
              target="_blank"
              rel="noopener noreferrer"
            >{{ c.name }}</a>
            <span v-if="i < channels.length - 1"> / </span>
          </span>
        </p>
      </div>
    </section>

    <!-- 合作邀约 -->
    <section class="section" data-no="02">
      <h2 class="section__meta">
        <span class="section-no">02</span>
        <span>{{ t('contact.collabHeading') }}</span>
      </h2>
      <div class="section__body" v-reveal>
        <div class="services-grid">
          <div v-for="s in services" :key="s.titleKey" class="service-card">
            <h3>{{ t(s.titleKey) }}</h3>
            <p class="muted">{{ t(s.descKey) }}</p>
          </div>
        </div>
        <div class="actions">
          <button type="button" class="btn" @click="openCollab">{{ t('contact.collabCta') }}</button>
        </div>
      </div>
    </section>
  </section>
</template>
