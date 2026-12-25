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
const caption = computed(() => l(props.figure.caption))
const LAYOUTS = ['wrap-left', 'wrap-right', 'side-left', 'side-right', 'half']
const layoutClass = computed(() =>
  LAYOUTS.includes(props.figure.layout) ? `case-figure--${props.figure.layout}` : null,
)
const items = computed(() =>
  props.figure.items
    .map((item) => ({ ...item, asset: media[item.media] }))
    .filter((item) => item.asset),
)

function zoom(item) {
  openLightbox({
    src: item.asset.src,
    srcset: item.asset.srcset || '',
    width: item.asset.width,
    height: item.asset.height,
    alt: l(item.label),
    caption: `${l(item.label)} · ${caption.value}`,
  })
}
</script>

<template>
  <figure
    v-if="items.length"
    v-reveal
    class="case-figure phone-strip"
    :class="[
      layoutClass,
      items.length === 1 ? 'phone-strip--single' : null,
      items.length === 2 ? 'phone-strip--pair' : null,
    ]"
  >
    <div class="phone-strip__track">
      <button
        v-for="(item, index) in items"
        :key="item.media"
        type="button"
        class="phone-strip__item"
        :style="{ '--phone-index': index }"
        :aria-label="`${t('common.zoomImage')}: ${l(item.label)}`"
        @click="zoom(item)"
      >
        <span class="phone-strip__frame">
          <img
            :src="item.asset.src"
            :srcset="item.asset.srcset"
            sizes="(max-width: 720px) 56vw, 260px"
            :width="item.asset.width"
            :height="item.asset.height"
            :alt="l(item.label)"
            loading="lazy"
            decoding="async"
          />
        </span>
        <span class="phone-strip__label">{{ l(item.label) }}</span>
      </button>
    </div>
    <figcaption class="case-figure__caption">{{ caption }}</figcaption>
  </figure>
</template>
