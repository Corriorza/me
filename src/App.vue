<script setup>
import { RouterView } from 'vue-router'
import NavBar from '@/components/NavBar.vue'
</script>

<template>
  <div class="layout">
    <NavBar />
    <main class="main">
      <RouterView />
    </main>
    <footer class="footer">
      <p>© 2026 · 用 Vue 3 + Vue Router + Pinia 搭建</p>
    </footer>
  </div>
</template>
