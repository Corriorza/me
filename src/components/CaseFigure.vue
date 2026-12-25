<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { media } from '@/data/media'
import { localize } from '@/utils/localize'
import { openLightbox } from '@/utils/lightbox'

const props = defineProps({
  figure: { type: Object, required: true },
})

const { t, locale } = useI18n()
const l = (value) => localize(value, locale.value)
const asset = computed(() => media[props.figure.media])

function zoom() {
  if (!asset.value) return
  openLightbox({
    src: asset.value.src,
    srcset: asset.value.srcset || '',
    width: asset.value.width,
    height: asset.value.height,
    alt: l(props.figure.alt),
    caption: l(props.figure.caption),
  })
}
</script>

<template>
  <figure
    v-if="asset"
    v-reveal
    class="case-figure"
    :class="figure.layout ? `case-figure--${figure.layout}` : null"
  >
    <button type="button" class="case-figure__zoom" :aria-label="t('common.zoomImage')" @click="zoom">
      <img
        :src="asset.src"
        :srcset="asset.srcset"
        sizes="(max-width: 900px) 100vw, 1120px"
        :width="asset.width"
        :height="asset.height"
        :alt="l(figure.alt)"
        loading="lazy"
        decoding="async"
      />
      <span class="case-figure__hint" aria-hidden="true">{{ t('common.zoomImage') }}</span>
    </button>
    <figcaption class="case-figure__caption">{{ l(figure.caption) }}</figcaption>
  </figure>
</template>
