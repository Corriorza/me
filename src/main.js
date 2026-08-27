import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './assets/main.css'

const app = createApp(App)

// 注册 Pinia（状态管理）和 Vue Router（路由）
app.use(createPinia())
app.use(router)

app.mount('#app')
