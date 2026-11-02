import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import i18n from './locales/i18n'
import reveal from './directives/reveal'
import './assets/main.css'

const app = createApp(App)

// 注册 Pinia（状态管理）和 Vue Router（路由）
app.use(createPinia())
app.use(router)
app.use(i18n)
app.directive('reveal', reveal)

app.mount('#app')
