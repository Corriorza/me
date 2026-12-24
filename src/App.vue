<script setup>
import { watch } from 'vue'
import { RouterView } from 'vue-router'
import { useI18n } from 'vue-i18n'
import NavBar from '@/components/NavBar.vue'
import ImageLightbox from '@/components/ImageLightbox.vue'

const { t, locale } = useI18n()

// 语言切换时同步 <title> 与 SEO / 社交分享 meta，避免英文模式下仍是中文摘要
function applyMeta() {
  document.title = t('site.title')

  const setMeta = (selector, content) => {
    const el = document.querySelector(selector)
    if (el) el.setAttribute('content', content)
  }

  setMeta('meta[name="description"]', t('site.description'))
  setMeta('meta[name="keywords"]', t('site.keywords'))
  setMeta('meta[property="og:title"]', t('site.title'))
  setMeta('meta[property="og:description"]', t('site.description'))
  setMeta('meta[property="og:locale"]', locale.value === 'en' ? 'en_US' : 'zh_CN')
  setMeta('meta[name="twitter:title"]', t('site.title'))
  setMeta('meta[name="twitter:description"]', t('site.description'))
}

watch(locale, applyMeta, { immediate: true })
</script>

<template>
  <div class="layout">
    <NavBar />
    <main class="main">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>
    <footer class="footer">
      <p>{{ t('footer.credit', { year: new Date().getFullYear() }) }}</p>
      <p class="footer__links">
        <a class="social-link" href="mailto:1147730081@qq.com">Email</a>
        <span aria-hidden="true">/</span>
        <a class="social-link" href="https://gitee.com/Corriorza" target="_blank" rel="noopener noreferrer">Gitee</a>
        <span aria-hidden="true">/</span>
        <a class="social-link" href="https://github.com/Corriorza" target="_blank" rel="noopener noreferrer">GitHub</a>
      </p>
      <!-- ICP 备案号：按工信部要求，必须在首页底部可见并链接到备案系统 -->
      <p class="footer__icp">
        <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">蒙ICP备2026010054号-1</a>
      </p>
    </footer>
    <ImageLightbox />
  </div>
</template>
