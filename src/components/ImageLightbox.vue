<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { lightbox, closeLightbox } from '@/utils/lightbox'

const { t } = useI18n()
const closeBtn = ref(null)
let previousOverflow = ''
let previousFocus = null

function onKeydown(event) {
  if (event.key === 'Escape') closeLightbox()
}

watch(
  () => lightbox.open,
  async (open) => {
    if (open) {
      previousFocus = document.activeElement
      previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKeydown)
      await nextTick()
      closeBtn.value?.focus()
    } else {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeydown)
      previousFocus?.focus?.()
    }
  },
)

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  if (lightbox.open) document.body.style.overflow = previousOverflow
})
</script>

<template>
  <Teleport to="body">
    <Transition name="lightbox">
      <div
        v-if="lightbox.open"
        class="lightbox"
        role="dialog"
        aria-modal="true"
        :aria-label="lightbox.alt"
        @click.self="closeLightbox"
      >
        <div class="lightbox__panel">
          <button ref="closeBtn" type="button" class="lightbox__close" @click="closeLightbox">
            {{ t('common.close') }} <span aria-hidden="true">×</span>
          </button>
          <img
            class="lightbox__img"
            :src="lightbox.src"
            :srcset="lightbox.srcset"
            sizes="100vw"
            :width="lightbox.width"
            :height="lightbox.height"
            :alt="lightbox.alt"
          />
          <p v-if="lightbox.caption" class="lightbox__caption">{{ lightbox.caption }}</p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
