<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { projects } from '@/data/projects'

const TOKEN_KEY = 'me_admin_token'
const PAGE_SIZE = 10
const MESSAGE_PREVIEW_LENGTH = 24

const token = ref('')
const tokenInput = ref('')
const authenticated = ref(false)
const authChecking = ref(false)
const authError = ref('')
const pageError = ref('')

const rangeMode = ref('7d')
const scope = ref('others')
const from = ref('')
const to = ref('')
const overview = ref(null)
const projectStats = ref(null)
const statsLoading = ref(false)

const messages = ref([])
const messageTotal = ref(0)
const messagePage = ref(1)
const messagesLoading = ref(false)
const actionMessage = ref('')
const actionError = ref('')
const busyId = ref(null)

let previousTitle = ''
let previousRobots = null
let robotsMeta = null

const totalPages = computed(() => Math.max(1, Math.ceil(messageTotal.value / PAGE_SIZE)))
const scopeLabel = computed(() => (scope.value === 'owner' ? '我自己' : '其他人'))

const projectCards = computed(() =>
  projects.map((project) => {
    const stats = projectStats.value?.projects?.find((item) => item.projectId === project.id)
    const hasStats = Boolean(projectStats.value)
    return {
      projectId: project.id,
      name: project.shortTitle?.zh || project.title.zh,
      fullTitle: project.title.zh,
      views: hasStats ? (stats?.views ?? 0) : '—',
      avgDwell:
        stats && stats.dwellSamples > 0 ? formatDuration(stats.avgDwellSeconds) : '—',
    }
  }),
)

const trendRows = computed(() =>
  (overview.value?.daily || [])
    .filter(
      (row) =>
        row.pv > 0 ||
        row.uv > 0 ||
        row.dwellSamples > 0 ||
        (Array.isArray(row.guestbookMessages) && row.guestbookMessages.length > 0),
    )
    .sort((left, right) => right.date.localeCompare(left.date)),
)

function formatDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function formatDuration(totalSeconds) {
  const seconds = Math.max(0, Math.round(Number(totalSeconds) || 0))
  if (seconds < 60) return `${seconds} 秒`
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const remainSeconds = seconds % 60
  if (hours > 0) return minutes > 0 ? `${hours} 小时 ${minutes} 分` : `${hours} 小时`
  return remainSeconds > 0 ? `${minutes} 分 ${remainSeconds} 秒` : `${minutes} 分`
}

function joinMessages(messages) {
  return Array.isArray(messages) ? messages.join(' / ') : ''
}

function formatMessagePreview(messages) {
  const text = joinMessages(messages)
  if (!text) return '—'
  const chars = Array.from(text)
  return chars.length > MESSAGE_PREVIEW_LENGTH
    ? `${chars.slice(0, MESSAGE_PREVIEW_LENGTH).join('')}…`
    : text
}

function formatMessageTitle(messages) {
  return joinMessages(messages) || undefined
}

function applyDateRange(mode) {
  rangeMode.value = mode
  const today = new Date()
  const end = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  to.value = formatDate(end)
  if (mode === 'today') {
    from.value = to.value
  } else if (mode === '7d') {
    const start = new Date(end)
    start.setDate(end.getDate() - 6)
    from.value = formatDate(start)
  } else if (mode === '30d') {
    const start = new Date(end)
    start.setDate(end.getDate() - 29)
    from.value = formatDate(start)
  }
}

async function apiRequest(path, options = {}) {
  const headers = { ...(options.headers || {}) }
  if (options.body) headers['Content-Type'] = 'application/json'
  if (token.value) headers['X-Admin-Token'] = token.value
  let response
  try {
    response = await fetch(path, { ...options, headers })
  } catch {
    throw new Error('无法连接管理服务')
  }
  if (response.status === 401) {
    clearSession()
    authError.value = '管理密码无效或已失效，请重新验证'
    throw new Error(authError.value)
  }
  if (response.status === 204) return null
  const data = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(data?.message || `请求失败（${response.status}）`)
  }
  return data
}

function clearSession() {
  sessionStorage.removeItem(TOKEN_KEY)
  token.value = ''
  authenticated.value = false
  scope.value = 'others'
  overview.value = null
  projectStats.value = null
  messages.value = []
  messageTotal.value = 0
  messagePage.value = 1
  actionMessage.value = ''
  actionError.value = ''
  pageError.value = ''
}

async function logout() {
  const currentToken = token.value
  clearSession()
  tokenInput.value = ''
  authError.value = ''
  if (!currentToken) return
  try {
    await fetch('/me/admin/session', {
      method: 'DELETE',
      headers: { 'X-Admin-Token': currentToken },
    })
  } catch {
    // 本地会话已清除，网络失败不影响退出
  }
}

async function login() {
  const candidate = tokenInput.value.trim()
  if (!candidate) {
    authError.value = '请输入管理密码'
    return
  }
  authChecking.value = true
  authError.value = ''
  try {
    const response = await fetch('/me/admin/session', {
      headers: { 'X-Admin-Token': candidate },
    })
    if (!response.ok) {
      authError.value =
        response.status === 401
          ? '管理密码无效'
          : response.status === 429
            ? '尝试次数过多，请稍后再试'
            : `验证失败（${response.status}）`
      return
    }
    token.value = candidate
    sessionStorage.setItem(TOKEN_KEY, candidate)
    tokenInput.value = ''
    authenticated.value = true
    applyDateRange('7d')
    await loadAll()
  } catch {
    authError.value = '无法连接管理服务'
  } finally {
    authChecking.value = false
  }
}

async function loadAll() {
  if (!authenticated.value) return
  pageError.value = ''
  await Promise.allSettled([loadOverview(), loadProjects(), loadMessages()])
}

async function loadOverview() {
  statsLoading.value = true
  try {
    const query = new URLSearchParams({ from: from.value, to: to.value, scope: scope.value })
    overview.value = await apiRequest(`/me/admin/stats/overview?${query}`)
  } catch (error) {
    if (authenticated.value) pageError.value = error.message
  } finally {
    statsLoading.value = false
  }
}

async function loadProjects() {
  try {
    const query = new URLSearchParams({ from: from.value, to: to.value, scope: scope.value })
    projectStats.value = await apiRequest(`/me/admin/stats/projects?${query}`)
  } catch (error) {
    if (authenticated.value) pageError.value = error.message
  }
}

async function loadMessages() {
  messagesLoading.value = true
  try {
    const query = new URLSearchParams({
      page: String(messagePage.value),
      size: String(PAGE_SIZE),
    })
    const data = await apiRequest(`/me/admin/guestbook?${query}`)
    messages.value = data.items || []
    messageTotal.value = data.total || 0
  } catch (error) {
    if (authenticated.value) pageError.value = error.message
  } finally {
    messagesLoading.value = false
  }
}

function selectRange(mode) {
  if (mode === 'custom') {
    rangeMode.value = 'custom'
    return
  }
  applyDateRange(mode)
  if (authenticated.value) {
    loadOverview()
    loadProjects()
  }
}

function selectScope(nextScope) {
  if (nextScope === scope.value) return
  scope.value = nextScope
  if (authenticated.value) {
    loadOverview()
    loadProjects()
  }
}

function applyCustomRange() {
  if (!from.value || !to.value) {
    pageError.value = '请选择完整的开始和结束日期'
    return
  }
  rangeMode.value = 'custom'
  if (from.value > to.value) {
    pageError.value = '开始日期不能晚于结束日期'
    return
  }
  pageError.value = ''
  loadOverview()
  loadProjects()
}

async function deleteMessage(item) {
  if (!window.confirm(`确认删除留言「${item.nickname}」吗？此操作不可恢复。`)) return
  busyId.value = item.id
  actionMessage.value = ''
  actionError.value = ''
  try {
    await apiRequest(`/me/admin/guestbook/${item.id}`, { method: 'DELETE' })
    actionMessage.value = '留言已删除'
    if (messages.value.length === 1 && messagePage.value > 1) {
      messagePage.value -= 1
    }
    await loadMessages()
  } catch (error) {
    if (authenticated.value) actionError.value = error.message
  } finally {
    busyId.value = null
  }
}

function goPage(page) {
  if (page < 1 || page > totalPages.value) return
  messagePage.value = page
  loadMessages()
}

function formatTime(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

onMounted(async () => {
  previousTitle = document.title
  document.title = '管理控制台 · Corriorza'
  robotsMeta = document.querySelector('meta[name="robots"]')
  if (robotsMeta) {
    previousRobots = robotsMeta.getAttribute('content')
    robotsMeta.setAttribute('content', 'noindex, nofollow')
  }
  applyDateRange('7d')
  const stored = sessionStorage.getItem(TOKEN_KEY)
  if (!stored) return
  token.value = stored
  try {
    const response = await fetch('/me/admin/session', {
      headers: { 'X-Admin-Token': stored },
    })
    if (response.ok) {
      authenticated.value = true
      await loadAll()
    } else {
      clearSession()
      authError.value =
        response.status === 401
          ? '会话已失效，请重新输入管理密码'
          : response.status === 429
            ? '尝试次数过多，请稍后再试'
            : '无法连接管理服务'
    }
  } catch {
    clearSession()
    authError.value = '无法连接管理服务'
  }
})

onBeforeUnmount(() => {
  document.title = previousTitle
  if (robotsMeta && previousRobots !== null) {
    robotsMeta.setAttribute('content', previousRobots)
  }
})
</script>

<template>
  <section class="admin">
    <header class="admin__head">
      <div>
        <p class="admin__eyebrow">Corriorza · Console</p>
        <h1>管理控制台</h1>
      </div>
      <div v-if="authenticated" class="admin__actions">
        <button class="btn btn--ghost" type="button" :disabled="statsLoading || messagesLoading" @click="loadAll">
          刷新
        </button>
        <button class="btn btn--ghost" type="button" @click="logout">退出</button>
      </div>
    </header>

    <form v-if="!authenticated" class="panel login" @submit.prevent="login">
      <h2>管理员验证</h2>
      <p class="muted">输入服务器环境变量中配置的管理密码。密码只保存在当前浏览器会话；验证通过后，此浏览器访问公开页面时会单独计入“我自己”。</p>
      <label class="field">
        <span>管理密码</span>
        <input
          v-model="tokenInput"
          type="password"
          autocomplete="off"
          placeholder="请输入管理密码"
          :disabled="authChecking"
        />
      </label>
      <p v-if="authError" class="msg msg--error">{{ authError }}</p>
      <button class="btn btn--primary" type="submit" :disabled="authChecking">
        {{ authChecking ? '验证中…' : '进入' }}
      </button>
    </form>

    <template v-else>
      <p v-if="pageError" class="msg msg--error">{{ pageError }}</p>

      <section class="panel toolbar">
        <div class="toolbar__ranges">
          <span class="muted">统计范围</span>
          <button
            v-for="mode in ['today', '7d', '30d']"
            :key="mode"
            class="chip"
            :class="{ 'is-active': rangeMode === mode }"
            type="button"
            @click="selectRange(mode)"
          >
            {{ mode === 'today' ? '今日' : mode === '7d' ? '近 7 天' : '近 30 天' }}
          </button>
          <button class="chip" :class="{ 'is-active': rangeMode === 'custom' }" type="button" @click="selectRange('custom')">
            自定义
          </button>
        </div>
        <div v-if="rangeMode === 'custom'" class="toolbar__custom">
          <input v-model="from" type="date" aria-label="开始日期" />
          <span class="muted">至</span>
          <input v-model="to" type="date" aria-label="结束日期" />
          <button class="btn btn--primary btn--small" type="button" @click="applyCustomRange">查询</button>
        </div>
        <p v-else class="muted toolbar__date">{{ from }} 至 {{ to }}</p>
      </section>

      <section class="stats-area" aria-label="核心指标与项目统计">
        <div class="scope-bar">
          <div class="scope-bar__copy">
            <span class="scope-bar__label">统计对象</span>
            <p class="muted">登录管理后台后，当前浏览器在公开页面的访问会归入“我自己”。</p>
          </div>
          <div class="scope-switch" role="group" aria-label="切换统计对象">
            <button
              class="chip"
              :class="{ 'is-active': scope === 'others' }"
              type="button"
              :aria-pressed="scope === 'others'"
              @click="selectScope('others')"
            >
              其他人
            </button>
            <button
              class="chip"
              :class="{ 'is-active': scope === 'owner' }"
              type="button"
              :aria-pressed="scope === 'owner'"
              @click="selectScope('owner')"
            >
              我自己
            </button>
          </div>
        </div>
        <div class="stats-grid">
          <article class="panel stat">
            <p>页面浏览 PV</p>
            <strong>{{ overview ? overview.totalPv : '—' }}</strong>
          </article>
          <article class="panel stat">
            <p>访客 UV</p>
            <strong>{{ overview ? overview.totalUv : '—' }}</strong>
          </article>
          <article class="panel stat">
            <p>平均停留时长</p>
            <strong>{{ overview && overview.totalDwellSamples ? formatDuration(overview.avgDwellSeconds) : '—' }}</strong>
          </article>
          <article class="panel stat">
            <p>留言总数</p>
            <strong>{{ messageTotal }}</strong>
          </article>
        </div>
        <div class="project-stats-grid" aria-label="项目统计">
          <article v-for="item in projectCards" :key="item.projectId" class="panel stat project-stat">
            <p class="project-stat__title" :title="item.fullTitle">{{ item.name }}</p>
            <div class="project-stat__row">
              <span>浏览次数</span>
              <strong>{{ item.views }}</strong>
            </div>
            <div class="project-stat__row">
              <span>平均停留</span>
              <strong>{{ item.avgDwell }}</strong>
            </div>
          </article>
        </div>
      </section>

      <section class="panel">
        <div class="panel__head">
          <h2>访问趋势 · {{ scopeLabel }}</h2>
          <span class="muted">{{ statsLoading ? '加载中…' : `${overview?.from || ''} 至 ${overview?.to || ''}` }}</span>
        </div>
        <div v-if="trendRows.length" class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>日期</th>
                <th>PV</th>
                <th>UV</th>
                <th>平均停留时长</th>
                <th>留言内容</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in trendRows" :key="row.date">
                <td>{{ row.date }}</td>
                <td>{{ row.pv }}</td>
                <td>{{ row.uv }}</td>
                <td>{{ row.dwellSamples ? formatDuration(row.avgDwellSeconds) : '—' }}</td>
                <td class="trend-message" :title="formatMessageTitle(row.guestbookMessages)">
                  {{ formatMessagePreview(row.guestbookMessages) }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p v-else class="empty">暂无访问数据</p>
      </section>

      <section class="panel">
        <div class="panel__head">
          <h2>留言管理</h2>
          <span class="muted">共 {{ messageTotal }} 条 · 提交后直接公开展示</span>
        </div>
        <p v-if="actionMessage" class="msg msg--ok">{{ actionMessage }}</p>
        <p v-if="actionError" class="msg msg--error">{{ actionError }}</p>

        <div v-if="messagesLoading" class="empty">加载中…</div>
        <p v-else-if="!messages.length" class="empty">暂无留言</p>
        <ul v-else class="messages">
          <li v-for="item in messages" :key="item.id" class="message">
            <div class="message__meta">
              <strong>{{ item.nickname }}</strong>
              <time class="muted">{{ formatTime(item.createdAt) }}</time>
            </div>
            <p class="message__content">{{ item.content }}</p>
            <div class="message__actions">
              <button
                class="btn btn--small btn--danger"
                type="button"
                :disabled="busyId === item.id"
                @click="deleteMessage(item)"
              >
                删除
              </button>
            </div>
          </li>
        </ul>

        <div v-if="messageTotal > PAGE_SIZE" class="pager">
          <button
            class="btn btn--small btn--ghost"
            type="button"
            :disabled="messagePage <= 1 || messagesLoading"
            @click="goPage(messagePage - 1)"
          >
            上一页
          </button>
          <span class="muted">{{ messagePage }} / {{ totalPages }}</span>
          <button
            class="btn btn--small btn--ghost"
            type="button"
            :disabled="messagePage >= totalPages || messagesLoading"
            @click="goPage(messagePage + 1)"
          >
            下一页
          </button>
        </div>
      </section>
    </template>
  </section>
</template>

<style scoped>
.admin {
  width: min(960px, 100%);
  margin: 0 auto;
  display: grid;
  gap: 1rem;
}

.admin__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.admin__head h1 {
  margin: 0.2rem 0 0;
  font-size: clamp(1.6rem, 3vw, 2.1rem);
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.admin__eyebrow {
  margin: 0;
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.admin__actions {
  display: flex;
  gap: 0.5rem;
}

.panel {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 1rem 1.1rem;
  box-shadow: var(--shadow-sm);
}

.panel h2 {
  margin: 0;
  font-size: 0.98rem;
  line-height: 1.4;
}

.panel__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 0.75rem;
}

.muted {
  color: var(--muted);
  font-size: 0.78rem;
}

.login {
  max-width: 460px;
  margin: 0 auto;
  display: grid;
  gap: 0.85rem;
}

.login h2 {
  font-size: 1.1rem;
}

.login p {
  margin: 0;
}

.field {
  display: grid;
  gap: 0.35rem;
  font-size: 0.78rem;
  color: var(--muted);
}

.field input,
.toolbar__custom input {
  width: 100%;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--bg);
  color: var(--text);
  font: inherit;
  padding: 0.55rem 0.65rem;
}

.field input:focus,
.toolbar__custom input:focus {
  outline: 2px solid var(--accent-soft);
  border-color: var(--accent);
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text);
  font: inherit;
  font-size: 0.8rem;
  line-height: 1.2;
  padding: 0.5rem 0.85rem;
  cursor: pointer;
  transition: background-color 0.15s, border-color 0.15s, color 0.15s;
}

.btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.btn--small {
  padding: 0.4rem 0.65rem;
  font-size: 0.74rem;
}

.btn--primary {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--on-accent);
}

.btn--primary:hover:not(:disabled) {
  background: var(--accent-strong);
  border-color: var(--accent-strong);
}

.btn--ghost:hover:not(:disabled) {
  border-color: var(--accent);
  color: var(--accent);
}

.btn--danger {
  border-color: rgba(190, 45, 45, 0.45);
  color: #b52d2d;
}

.dark .btn--danger {
  color: #ff8f8f;
  border-color: rgba(255, 143, 143, 0.45);
}

.btn--danger:hover:not(:disabled) {
  background: rgba(190, 45, 45, 0.08);
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.toolbar__ranges {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  flex-wrap: wrap;
}

.toolbar__custom {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;
}

.toolbar__custom input {
  width: auto;
  padding: 0.4rem 0.5rem;
  font-size: 0.78rem;
}

.toolbar__date {
  margin: 0;
}

.chip {
  border: 1px solid var(--border);
  border-radius: 999px;
  background: transparent;
  color: var(--muted);
  font: inherit;
  font-size: 0.75rem;
  line-height: 1.2;
  padding: 0.35rem 0.65rem;
  cursor: pointer;
}

.chip:hover,
.chip.is-active {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--accent-soft);
}

.stats-area {
  display: grid;
  gap: 0.75rem;
}

.scope-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
  padding: 0.75rem 0.9rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
}

.scope-bar__copy {
  display: grid;
  gap: 0.15rem;
}

.scope-bar__label {
  font-size: 0.82rem;
  font-weight: 600;
}

.scope-bar__copy p {
  margin: 0;
}

.scope-switch {
  display: inline-flex;
  gap: 0.35rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.75rem;
}

.project-stats-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0.75rem;
}

.project-stat {
  display: grid;
  align-content: start;
  gap: 0.45rem;
  padding: 0.85rem 0.9rem;
}

.stat .project-stat__title {
  margin: 0;
  overflow: hidden;
  color: var(--text);
  font-size: 0.82rem;
  font-weight: 600;
  line-height: 1.35;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.project-stat__row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
}

.project-stat__row span {
  color: var(--muted);
  font-size: 0.72rem;
}

.stat .project-stat__row strong {
  font-size: 0.95rem;
  line-height: 1.2;
  text-align: right;
}

.stat p {
  margin: 0 0 0.25rem;
  color: var(--muted);
  font-size: 0.76rem;
}

.stat strong {
  display: block;
  font-family: var(--font-mono);
  font-size: 1.55rem;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}

.table-wrap {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.8rem;
}

th,
td {
  text-align: left;
  padding: 0.45rem 0.5rem;
  border-bottom: 1px solid var(--border);
  white-space: nowrap;
}

th {
  color: var(--muted);
  font-weight: 500;
}

.trend-message {
  max-width: 280px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

tbody tr:last-child td {
  border-bottom: none;
}

.empty {
  margin: 0;
  color: var(--muted);
  font-size: 0.8rem;
  padding: 0.75rem 0;
  text-align: center;
}

.msg {
  margin: 0;
  font-size: 0.78rem;
  line-height: 1.6;
  padding: 0.5rem 0.65rem;
  border-radius: var(--radius-sm);
}

.msg--error {
  color: #b52d2d;
  background: rgba(190, 45, 45, 0.08);
}

.dark .msg--error {
  color: #ff9b9b;
  background: rgba(255, 120, 120, 0.12);
}

.msg--ok {
  color: var(--accent-strong);
  background: var(--accent-soft);
}

.messages {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.75rem;
}

.message {
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 0.75rem 0.85rem;
  background: var(--bg);
}

.message__meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  font-size: 0.8rem;
}

.message__meta time {
  margin-left: auto;
}

.message__content {
  margin: 0.5rem 0 0.65rem;
  font-size: 0.86rem;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.message__actions {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
}

.pager {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 0.85rem;
}

@media (max-width: 900px) {
  .project-stats-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .project-stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .project-stat:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }

  .message__meta time {
    margin-left: 0;
    width: 100%;
  }
}
</style>
