<script setup>
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()

const email = '1147730081@qq.com'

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
        <h2>{{ t('contact.infoHeading') }}</h2>
        <div class="contact-block">
          <p class="eyebrow">EMAIL</p>
          <p class="contact-email">{{ t('contact.directEmail') }}</p>
          <a class="contact-email__link" :href="`mailto:${email}`">{{ email }}</a>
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
      </section>

      <aside class="contact-aside">
        <div class="contact-block">
          <h2>{{ t('contact.focusHeading') }}</h2>
          <ul class="contact-focus">
            <li v-for="item in tm('contact.focusItems')" :key="item">{{ item }}</li>
          </ul>
        </div>
      </aside>
    </div>
  </section>
</template>
