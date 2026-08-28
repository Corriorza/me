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
      <RouterView />
    </main>
    <footer class="footer">
      <p>{{ t('footer.credit', { year: new Date().getFullYear() }) }}</p>
    </footer>
  </div>
</template>
