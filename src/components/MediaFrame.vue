<script setup>
import { useI18n } from 'vue-i18n'

// 图片框：有图就等比展示（不裁剪），没图就显示虚线占位框，
// 让页面在图片补上之前也能正常预览版式。
defineProps({
  src: { type: String, default: null },
  alt: { type: String, required: true },
  label: { type: String, required: true },
})

const { t } = useI18n()
</script>

<template>
  <div class="media-frame" :class="{ 'media-frame--empty': !src }">
    <img
      v-if="src"
      class="media-frame__img"
      :src="src"
      :alt="alt"
      loading="lazy"
      decoding="async"
    />
    <div
      v-else
      class="media-frame__empty"
      role="img"
      :aria-label="`${label} · ${t('about.imagePending')}`"
    >
      <span class="media-frame__label">{{ label }}</span>
      <span class="media-frame__hint">{{ t('about.imagePending') }}</span>
    </div>
  </div>
</template>
