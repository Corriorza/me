<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()

const PAGE_SIZE = 10
const NICKNAME_MAX = 24
const CONTENT_MAX = 500

const ERROR_KEYS = {
  sensitive_content: 'sensitive',
  invalid_nickname: 'nicknameInvalid',
  invalid_content: 'contentInvalid',
  invalid_request: 'invalidRequest',
  rate_limited: 'rateLimited',
}

const messages = ref([])
const total = ref(0)
const page = ref(1)
const loading = ref(true)
const loadError = ref('')
const submitting = ref(false)
const submitError = ref('')
const submitNotice = ref('')
const form = reactive({ nickname: '', content: '', website: '' })

let loadToken = 0

const totalPages = computed(() => Math.max(1, Math.ceil(total.value / PAGE_SIZE)))
const dateFormatter = computed(
  () =>
    new Intl.DateTimeFormat(locale.value === 'en' ? 'en-US' : 'zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }),
)

function formatDate(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value || ''
  return dateFormatter.value.format(date)
}

function clearFeedback() {
  submitError.value = ''
  submitNotice.value = ''
}

async function loadMessages(targetPage = page.value) {
  const currentToken = ++loadToken
  loading.value = true
  loadError.value = ''
  try {
    const response = await fetch(`/me/guestbook?page=${targetPage}&size=${PAGE_SIZE}`, {
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    })
    if (!response.ok) throw new Error('guestbook_load_failed')
    const data = await response.json()
    if (currentToken !== loadToken) return
    const items = Array.isArray(data?.items) ? data.items : []
    const nextTotal = Number.isFinite(data?.total) ? data.total : items.length
    const maxPage = Math.max(1, Math.ceil(nextTotal / PAGE_SIZE))
    if (targetPage > maxPage) {
      await loadMessages(maxPage)
      return
    }
    messages.value = items
    total.value = nextTotal
    page.value = targetPage
  } catch {
    if (currentToken !== loadToken) return
    loadError.value = t('guestbook.errors.load')
  } finally {
    if (currentToken === loadToken) loading.value = false
  }
}

function changePage(nextPage) {
  if (loading.value || nextPage === page.value || nextPage < 1 || nextPage > totalPages.value) return
  loadMessages(nextPage)
}

async function resolveSubmitError(response) {
  try {
    const payload = await response.json()
    const key = ERROR_KEYS[payload?.code]
    if (key) return t(`guestbook.errors.${key}`)
  } catch {
    // 非 JSON 错误响应使用通用提示
  }
  return t('guestbook.errors.generic')
}

async function submit() {
  if (submitting.value) return
  submitError.value = ''
  submitNotice.value = ''

  const nickname = form.nickname.trim()
  const content = form.content.trim()
  if (!nickname) {
    submitError.value = t('guestbook.errors.nicknameRequired')
    return
  }
  if (nickname.length > NICKNAME_MAX) {
    submitError.value = t('guestbook.errors.nicknameTooLong', { max: NICKNAME_MAX })
    return
  }
  if (!content) {
    submitError.value = t('guestbook.errors.contentRequired')
    return
  }
  if (content.length > CONTENT_MAX) {
    submitError.value = t('guestbook.errors.contentTooLong', { max: CONTENT_MAX })
    return
  }
  if (/[\u0000-\u001f\u007f]/.test(content)) {
    submitError.value = t('guestbook.errors.contentControl')
    return
  }

  submitting.value = true
  try {
    const response = await fetch('/me/guestbook', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ nickname, content, website: form.website }),
    })
    if (!response.ok) {
      submitError.value = await resolveSubmitError(response)
      return
    }
    form.content = ''
    form.website = ''
    submitNotice.value = t('guestbook.success')
    await loadMessages(1)
  } catch {
    submitError.value = t('guestbook.errors.network')
  } finally {
    submitting.value = false
  }
}

onMounted(() => loadMessages(1))
onBeforeUnmount(() => {
  loadToken += 1
})
</script>

<template>
  <section class="guestbook" aria-labelledby="guestbook-title">
    <header class="guestbook__head">
      <p class="eyebrow">{{ t('guestbook.eyebrow') }}</p>
      <h2 id="guestbook-title">{{ t('guestbook.title') }}</h2>
      <p class="guestbook__deck">{{ t('guestbook.deck') }}</p>
    </header>

    <div class="guestbook__layout">
      <form class="guestbook-form" novalidate @submit.prevent="submit">
        <h3>{{ t('guestbook.formHeading') }}</h3>
        <div class="guestbook-field">
          <label for="guestbook-nickname">{{ t('guestbook.nicknameLabel') }}</label>
          <input
            id="guestbook-nickname"
            v-model="form.nickname"
            type="text"
            name="nickname"
            :maxlength="NICKNAME_MAX"
            autocomplete="off"
            :placeholder="t('guestbook.nicknamePlaceholder')"
            @input="clearFeedback"
          />
        </div>
        <div class="guestbook-field">
          <div class="guestbook-field__label">
            <label for="guestbook-content">{{ t('guestbook.contentLabel') }}</label>
            <span class="guestbook-field__count">
              {{ t('guestbook.contentCount', { count: form.content.length, max: CONTENT_MAX }) }}
            </span>
          </div>
          <textarea
            id="guestbook-content"
            v-model="form.content"
            name="content"
            rows="4"
            :maxlength="CONTENT_MAX"
            :placeholder="t('guestbook.contentPlaceholder')"
            @input="clearFeedback"
          />
        </div>
        <div class="guestbook__hp" aria-hidden="true">
          <label for="guestbook-website">Website</label>
          <input
            id="guestbook-website"
            v-model="form.website"
            type="text"
            name="website"
            tabindex="-1"
            autocomplete="off"
          />
        </div>
        <p v-if="submitError" class="guestbook-feedback guestbook-feedback--error" role="alert">
          {{ submitError }}
        </p>
        <p
          v-else-if="submitNotice"
          class="guestbook-feedback guestbook-feedback--success"
          role="status"
          aria-live="polite"
        >
          {{ submitNotice }}
        </p>
        <button type="submit" class="btn guestbook__submit" :disabled="submitting">
          {{ submitting ? t('guestbook.submitting') : t('guestbook.submit') }}
        </button>
      </form>

      <div
        class="guestbook-board"
        role="region"
        :aria-label="t('guestbook.listHeading')"
        :aria-busy="loading"
      >
        <div class="guestbook-board__head">
          <h3>{{ t('guestbook.listHeading') }}</h3>
          <p v-if="!loading && !loadError" class="guestbook-board__total">
            {{ t('guestbook.total', { total }) }}
          </p>
        </div>

        <p v-if="loading" class="guestbook-state" role="status">{{ t('guestbook.loading') }}</p>
        <div v-else-if="loadError" class="guestbook-state guestbook-state--error" role="alert">
          <p>{{ loadError }}</p>
          <button type="button" class="guestbook-retry" @click="loadMessages(page)">
            {{ t('guestbook.retry') }}
          </button>
        </div>
        <div v-else-if="!messages.length" class="guestbook-state guestbook-state--empty">
          <p class="guestbook-state__title">{{ t('guestbook.emptyTitle') }}</p>
          <p>{{ t('guestbook.emptyHint') }}</p>
        </div>
        <template v-else>
          <ul class="guestbook-list">
            <li v-for="message in messages" :key="message.id" class="guestbook-item">
              <header class="guestbook-item__head">
                <span class="guestbook-item__nickname">{{ message.nickname }}</span>
                <time class="guestbook-item__time" :datetime="message.createdAt">
                  {{ formatDate(message.createdAt) }}
                </time>
              </header>
              <p class="guestbook-item__content">{{ message.content }}</p>
            </li>
          </ul>
          <nav
            v-if="totalPages > 1"
            class="guestbook-pager"
            :aria-label="t('guestbook.paginationLabel')"
          >
            <button
              type="button"
              class="guestbook-pager__btn"
              :disabled="loading || page <= 1"
              @click="changePage(page - 1)"
            >
              {{ t('guestbook.prev') }}
            </button>
            <span class="guestbook-pager__status">
              {{ t('guestbook.pageIndicator', { page, pages: totalPages }) }}
            </span>
            <button
              type="button"
              class="guestbook-pager__btn"
              :disabled="loading || page >= totalPages"
              @click="changePage(page + 1)"
            >
              {{ t('guestbook.next') }}
            </button>
          </nav>
        </template>
      </div>
    </div>
  </section>
</template>

<style scoped>
.guestbook {
  margin-top: 2.8rem;
  padding-top: 2.2rem;
  border-top: 1px solid var(--border-strong);
}

.guestbook__head {
  margin-bottom: 1.5rem;
}

.guestbook__head .eyebrow {
  margin-bottom: 0.7rem;
}

.guestbook__head h2 {
  margin: 0;
  font-size: clamp(1.3rem, 2vw, 1.6rem);
  line-height: 1.35;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.guestbook__deck {
  margin: 0.65rem 0 0;
  max-width: 64ch;
  color: var(--muted);
  font-size: 0.9rem;
  line-height: 1.8;
}

.guestbook__layout {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 1.25rem;
  align-items: start;
}

.guestbook-form,
.guestbook-board {
  padding: 1.5rem 1.6rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}

.guestbook-form h3,
.guestbook-board h3 {
  margin: 0;
  font-size: 1rem;
  line-height: 1.4;
  font-weight: 800;
}

.guestbook-form h3 {
  margin-bottom: 1.1rem;
}

.guestbook-field {
  display: grid;
  gap: 0.4rem;
  margin-bottom: 0.95rem;
}

.guestbook-field__label {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
}

.guestbook-field label {
  color: var(--text);
  font-size: 0.8rem;
  font-weight: 700;
  line-height: 1.5;
}

.guestbook-field__count {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.66rem;
  line-height: 1.5;
}

.guestbook-field input,
.guestbook-field textarea {
  width: 100%;
  padding: 0.7rem 0.8rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-sans);
  font-size: 0.87rem;
  line-height: 1.7;
  transition: border-color 0.18s ease, background-color 0.18s ease;
}

.guestbook-field input::placeholder,
.guestbook-field textarea::placeholder {
  color: var(--muted);
  opacity: 0.78;
}

.guestbook-field input {
  min-height: 42px;
}

.guestbook-field textarea {
  min-height: 7rem;
  resize: vertical;
}

.guestbook-field input:hover,
.guestbook-field textarea:hover {
  border-color: var(--muted);
}

.guestbook-field input:focus,
.guestbook-field textarea:focus {
  border-color: var(--accent);
  background: var(--surface);
}

.guestbook__hp {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

.guestbook-feedback {
  margin: 0 0 0.8rem;
  padding: 0.5rem 0.65rem;
  border-radius: var(--radius-sm);
  font-size: 0.78rem;
  line-height: 1.6;
}

.guestbook-feedback--error {
  color: #b52d2d;
  background: rgba(190, 45, 45, 0.08);
}

.guestbook-feedback--success {
  color: var(--accent-strong);
  background: var(--accent-soft);
}

.guestbook__submit {
  width: 100%;
  min-height: 44px;
}

.guestbook__submit:disabled,
.guestbook__submit:disabled:hover {
  border-color: var(--text);
  background: var(--text);
  color: var(--bg);
  box-shadow: none;
  opacity: 0.6;
  cursor: wait;
  transform: none;
}

.guestbook-board__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
}

.guestbook-board__total {
  margin: 0;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.66rem;
  line-height: 1.5;
  letter-spacing: 0.02em;
}

.guestbook-list {
  display: grid;
  gap: 0;
  max-height: 33rem;
  margin: 0;
  padding: 0;
  overflow-y: auto;
  list-style: none;
  overscroll-behavior: contain;
}

.guestbook-item {
  padding: 0.9rem 0.35rem 0.9rem 0;
  border-top: 1px solid var(--border);
}

.guestbook-item:first-child {
  border-top: none;
  padding-top: 0.15rem;
}

.guestbook-item__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.3rem;
}

.guestbook-item__nickname {
  min-width: 0;
  color: var(--text);
  font-size: 0.86rem;
  font-weight: 700;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.guestbook-item__time {
  flex: none;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.65rem;
  line-height: 1.5;
  letter-spacing: 0.01em;
}

.guestbook-item__content {
  margin: 0;
  color: var(--text);
  font-size: 0.86rem;
  line-height: 1.75;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.guestbook-state {
  margin: 0;
  padding: 1.6rem 0.75rem;
  color: var(--muted);
  font-size: 0.82rem;
  line-height: 1.7;
  text-align: center;
}

.guestbook-state p {
  margin: 0;
}

.guestbook-state--empty {
  border: 1px dashed var(--border);
  border-radius: var(--radius-md);
  background: var(--bg);
}

.guestbook-state__title {
  margin-bottom: 0.2rem !important;
  color: var(--text);
  font-size: 0.88rem;
  font-weight: 700;
}

.guestbook-state--error {
  color: #b52d2d;
}

.guestbook-retry {
  margin-top: 0.7rem;
  padding: 0.36rem 0.8rem;
  border: 1px solid var(--border-strong);
  border-radius: 999px;
  background: transparent;
  color: var(--text);
  font-family: var(--font-sans);
  font-size: 0.74rem;
  line-height: 1.5;
  cursor: pointer;
  transition: border-color 0.18s ease, color 0.18s ease;
}

.guestbook-retry:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.guestbook-pager {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: 0.85rem;
  padding-top: 0.85rem;
  border-top: 1px solid var(--border);
}

.guestbook-pager__btn {
  padding: 0.34rem 0.75rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: transparent;
  color: var(--muted);
  font-family: var(--font-sans);
  font-size: 0.74rem;
  line-height: 1.5;
  cursor: pointer;
  transition: border-color 0.18s ease, color 0.18s ease, opacity 0.18s ease;
}

.guestbook-pager__btn:hover:not(:disabled) {
  border-color: var(--accent);
  color: var(--accent);
}

.guestbook-pager__btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.guestbook-pager__status {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.66rem;
  line-height: 1.5;
}

@media (max-width: 900px) {
  .guestbook__layout {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 720px) {
  .guestbook {
    margin-top: 2.2rem;
    padding-top: 1.7rem;
  }

  .guestbook-form,
  .guestbook-board {
    padding: 1.3rem 1.35rem;
  }

  .guestbook-item__head {
    flex-direction: column;
    gap: 0.1rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .guestbook-field input,
  .guestbook-field textarea,
  .guestbook-retry,
  .guestbook-pager__btn {
    transition: none;
  }
}
</style>

<style>
.dark .guestbook-feedback--error,
.dark .guestbook-state--error {
  color: #ff9b9b;
}

.dark .guestbook-feedback--error {
  background: rgba(255, 120, 120, 0.12);
}
</style>
