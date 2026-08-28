<script setup>
import { useI18n } from 'vue-i18n'
import { useCertificatesStore } from '@/stores/certificates'

const { t } = useI18n()
const certificatesStore = useCertificatesStore()
</script>

<template>
  <section class="page">
    <h1>{{ t('certificates.title') }}</h1>

    <div class="card">
      <h2>{{ t('certificates.heading') }}</h2>

      <div v-if="certificatesStore.certificates.length > 0" class="timeline">
        <article
          v-for="cert in certificatesStore.certificates"
          :key="cert.id"
          class="timeline-item"
        >
          <div class="timeline-date">{{ cert.date }}</div>
          <div>
            <h3>{{ cert.title }}</h3>
            <p v-if="cert.description">{{ cert.description }}</p>
          </div>
        </article>
      </div>

      <!-- 空状态：内容待补充 -->
      <div v-else class="empty">
        <p class="eyebrow">{{ t('certificates.emptyTitle') }}</p>
        <p class="muted">{{ t('certificates.emptyHint') }}</p>
      </div>
    </div>
  </section>
</template>
