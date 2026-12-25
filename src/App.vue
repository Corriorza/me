<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import NavBar from '@/components/NavBar.vue'
import ImageLightbox from '@/components/ImageLightbox.vue'
import Noise from '@/components/vue-bits/Noise/Noise.vue'
import TargetCursor from '@/components/vue-bits/TargetCursor/TargetCursor.vue'
import { useThemeStore } from '@/stores/theme'

const { t, locale } = useI18n()
const route = useRoute()
const router = useRouter()
const theme = useThemeStore()

const cursorEnabled = computed(() => !route.path.startsWith('/console'))

const consolePromptOpen = ref(false)
const consolePassword = ref('')
const consoleAuthError = ref('')
const consoleAuthChecking = ref(false)
const consolePasswordInput = ref(null)

let creditClicks = 0
let creditWindowStart = 0

function openConsolePrompt() {
  consolePassword.value = ''
  consoleAuthError.value = ''
  consolePromptOpen.value = true
  nextTick(() => {
    consolePasswordInput.value?.focus()
  })
}

function closeConsolePrompt() {
  if (consoleAuthChecking.value) return
  consolePromptOpen.value = false
  consolePassword.value = ''
  consoleAuthError.value = ''
}

function handleCreditClick() {
  const now = Date.now()
  if (now - creditWindowStart > 3000) {
    creditWindowStart = now
    creditClicks = 0
  }
  creditClicks += 1
  if (creditClicks >= 5) {
    creditClicks = 0
    creditWindowStart = 0
    openConsolePrompt()
  }
}

async function submitConsoleLogin() {
  if (consoleAuthChecking.value) return
  const password = consolePassword.value.trim()
  if (!password) {
    consoleAuthError.value = '请输入管理密码'
    return
  }
  consoleAuthChecking.value = true
  consoleAuthError.value = ''
  try {
    const response = await fetch('/me/admin/session', {
      headers: { 'X-Admin-Token': password },
    })
    if (response.status === 401) {
      consoleAuthError.value = '密码错误，请重试'
      return
    }
    if (response.status === 429) {
      consoleAuthError.value = '尝试次数过多，请稍后再试'
      return
    }
    if (!response.ok) {
      consoleAuthError.value = `验证失败（${response.status}）`
      return
    }
    sessionStorage.setItem('me_admin_token', password)
    consolePassword.value = ''
    consolePromptOpen.value = false
    await router.push('/console')
  } catch {
    consoleAuthError.value = '无法连接管理服务'
  } finally {
    consoleAuthChecking.value = false
  }
}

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
      <p @click="handleCreditClick">{{ t('footer.credit', { year: new Date().getFullYear() }) }}</p>
      <p class="footer__links">
        <a class="social-link cursor-target" href="mailto:1147730081@qq.com">Email</a>
        <span aria-hidden="true">/</span>
        <a class="social-link cursor-target" href="https://gitee.com/Corriorza" target="_blank" rel="noopener noreferrer">Gitee</a>
        <span aria-hidden="true">/</span>
        <a class="social-link cursor-target" href="https://github.com/Corriorza" target="_blank" rel="noopener noreferrer">GitHub</a>
      </p>
      <!-- ICP 备案号：按工信部要求，必须在首页底部可见并链接到备案系统 -->
      <p class="footer__icp">
        <a class="cursor-target" href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">蒙ICP备2026010054号-1</a>
      </p>
    </footer>
    <Noise
      fixed
      :z-index="30"
      :opacity="theme.isDark ? 0.03 : 0.02"
      :blend-mode="theme.isDark ? 'overlay' : 'multiply'"
      :size="1"
      :fps="12"
      :contrast="0.5"
      :flicker="0"
      :dust="0"
      :scanlines="0"
    />
    <TargetCursor :enabled="cursorEnabled" :color="theme.isDark ? '#7aa2ff' : '#1d4fd8'" />
    <ImageLightbox />
    <Teleport to="body">
      <div
        v-if="consolePromptOpen"
        class="console-gate"
        @click.self="closeConsolePrompt"
        @keydown.esc="closeConsolePrompt"
      >
        <form
          class="console-gate__card"
          role="dialog"
          aria-modal="true"
          aria-labelledby="console-gate-title"
          @submit.prevent="submitConsoleLogin"
        >
          <p class="console-gate__eyebrow">Corriorza · Console</p>
          <h2 id="console-gate-title">管理登录</h2>
          <p class="console-gate__hint">请输入管理密码进入管理页。</p>
          <label class="console-gate__field">
            <span>管理密码</span>
            <input
              ref="consolePasswordInput"
              v-model="consolePassword"
              type="password"
              autocomplete="off"
              :disabled="consoleAuthChecking"
            />
          </label>
          <p v-if="consoleAuthError" class="console-gate__error" role="alert">{{ consoleAuthError }}</p>
          <div class="console-gate__actions">
            <button
              class="console-gate__btn"
              type="button"
              :disabled="consoleAuthChecking"
              @click="closeConsolePrompt"
            >
              取消
            </button>
            <button
              class="console-gate__btn console-gate__btn--primary"
              type="submit"
              :disabled="consoleAuthChecking"
            >
              {{ consoleAuthChecking ? '验证中…' : '进入' }}
            </button>
          </div>
        </form>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.console-gate {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 1.25rem;
  background: rgba(8, 12, 20, 0.55);
  backdrop-filter: blur(4px);
}

.console-gate__card {
  width: min(380px, 100%);
  display: grid;
  gap: 0.65rem;
  padding: 1.25rem 1.3rem;
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
}

.console-gate__eyebrow {
  margin: 0;
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.console-gate__card h2 {
  margin: 0;
  font-size: 1.15rem;
  line-height: 1.3;
}

.console-gate__hint {
  margin: 0;
  color: var(--muted);
  font-size: 0.8rem;
  line-height: 1.6;
}

.console-gate__field {
  display: grid;
  gap: 0.35rem;
  margin-top: 0.2rem;
  color: var(--muted);
  font-size: 0.78rem;
}

.console-gate__field input {
  width: 100%;
  padding: 0.5rem 0.6rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--bg);
  color: var(--text);
  font: inherit;
}

.console-gate__field input:focus {
  outline: 2px solid var(--accent-soft);
  border-color: var(--accent);
}

.console-gate__error {
  margin: 0;
  padding: 0.45rem 0.6rem;
  border-radius: var(--radius-sm);
  background: rgba(190, 45, 45, 0.08);
  color: #b52d2d;
  font-size: 0.78rem;
}

:global(.dark) .console-gate__error {
  background: rgba(255, 120, 120, 0.12);
  color: #ff9b9b;
}

.console-gate__actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
  margin-top: 0.15rem;
}

.console-gate__btn {
  padding: 0.48rem 0.9rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text);
  font: inherit;
  font-size: 0.8rem;
  line-height: 1.2;
  cursor: pointer;
}

.console-gate__btn--primary {
  border-color: var(--accent);
  background: var(--accent);
  color: var(--on-accent);
}

.console-gate__btn--primary:hover:not(:disabled) {
  border-color: var(--accent-strong);
  background: var(--accent-strong);
}

.console-gate__btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
</style>
