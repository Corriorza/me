<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()

const name = ref('')
const message = ref('')
const email = '1147730081@qq.com'

// 无后端表单：提交时唤起邮件客户端，由访客确认后发送。
function submit() {
  if (!message.value.trim()) return
  const subject = encodeURIComponent(t('contact.mailSubject', { name: name.value || '访客' }))
  const body = encodeURIComponent(message.value)
  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
}

const channels = [
  { name: 'Email', url: `mailto:${email}` },
  { name: 'Gitee', url: 'https://gitee.com/Corriorza' },
  { name: 'GitHub', url: 'https://github.com/Corriorza' },
]
</script>

<template>
  <section class="page page--contact">
    <header class="page-head">
      <p class="eyebrow">{{ t('contact.eyebrow') }}</p>
      <h1>{{ t('contact.title') }}</h1>
      <p class="page-head__deck">{{ t('contact.deck') }}</p>
    </header>

    <div class="contact-layout">
      <section class="contact-panel" v-reveal>
        <h2>{{ t('contact.formHeading') }}</h2>
        <form @submit.prevent="submit">
          <div class="field">
            <label for="name">{{ t('contact.nameLabel') }}</label>
            <input
              id="name"
              v-model="name"
              type="text"
              :placeholder="t('contact.namePlaceholder')"
              autocomplete="name"
            />
          </div>
          <div class="field">
            <label for="message">{{ t('contact.messageLabel') }}</label>
            <textarea
              id="message"
              v-model="message"
              rows="6"
              required
              :placeholder="t('contact.messagePlaceholder')"
            ></textarea>
          </div>
          <p class="form-note">{{ t('contact.formNote') }}</p>
          <button type="submit" class="btn">{{ t('contact.submit') }} <span aria-hidden="true">→</span></button>
        </form>
      </section>

      <aside class="contact-aside">
        <div class="contact-block">
          <p class="eyebrow">EMAIL</p>
          <p class="contact-email">{{ t('contact.directEmail') }}</p>
          <a class="contact-email__link" :href="`mailto:${email}`">{{ email }}</a>
        </div>
        <div class="contact-block">
          <h2>{{ t('contact.focusHeading') }}</h2>
          <ul class="contact-focus">
            <li v-for="item in tm('contact.focusItems')" :key="item">{{ item }}</li>
          </ul>
        </div>
        <div class="contact-block">
          <p class="eyebrow">{{ t('contact.channels') }}</p>
          <p class="contact-channels">
            <template v-for="(channel, index) in channels" :key="channel.name">
              <a
                class="social-link"
                :href="channel.url"
                :target="channel.url.startsWith('mailto:') ? undefined : '_blank'"
                :rel="channel.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
              >{{ channel.name }}</a>
              <span v-if="index < channels.length - 1" class="contact-channels__sep" aria-hidden="true">/</span>
            </template>
          </p>
        </div>
      </aside>
    </div>
  </section>
</template>
