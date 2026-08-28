<script setup>
import { RouterView } from 'vue-router'
import { useI18n } from 'vue-i18n'
import NavBar from '@/components/NavBar.vue'

const { t } = useI18n()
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
    </footer>
  </div>
</template>
