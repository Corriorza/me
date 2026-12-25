const DWELL_ENDPOINT = '/me/events/dwell'
const MAX_DWELL_SECONDS = 3600
const MIN_DWELL_MS = 1000

let dwellActive = false
let dwellVisibleMs = 0
let segmentStartedAt = null
let dwellProjectId = null
let dwellListenersBound = false

function now() {
  return performance.now()
}

function accumulateSegment() {
  if (segmentStartedAt === null) return
  dwellVisibleMs += now() - segmentStartedAt
  segmentStartedAt = null
}

function resumeSegment() {
  if (!dwellActive || segmentStartedAt !== null || document.hidden) return
  segmentStartedAt = now()
}

function sendDwell(seconds, projectId) {
  const payload = JSON.stringify(
    projectId ? { durationSeconds: seconds, projectId } : { durationSeconds: seconds },
  )
  if (typeof navigator.sendBeacon === 'function') {
    const blob = new Blob([payload], { type: 'application/json' })
    if (navigator.sendBeacon(DWELL_ENDPOINT, blob)) return
  }
  void fetch(DWELL_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: payload,
    keepalive: true,
  }).catch(() => {})
}

function flushDwell() {
  if (!dwellActive) return
  accumulateSegment()
  const durationMs = dwellVisibleMs
  const projectId = dwellProjectId
  dwellVisibleMs = 0
  resumeSegment()
  if (durationMs < MIN_DWELL_MS) return
  sendDwell(Math.min(MAX_DWELL_SECONDS, Math.round(durationMs / 1000)), projectId)
}

function bindDwellListeners() {
  if (dwellListenersBound || typeof document === 'undefined') return
  dwellListenersBound = true
  document.addEventListener('visibilitychange', () => {
    if (!dwellActive) return
    if (document.hidden) {
      accumulateSegment()
    } else {
      resumeSegment()
    }
  })
  window.addEventListener('pagehide', finishPageDwell)
}

export function startPageDwell(projectId = null) {
  if (typeof document === 'undefined') return
  bindDwellListeners()
  finishPageDwell()
  dwellActive = true
  dwellVisibleMs = 0
  segmentStartedAt = null
  dwellProjectId = projectId || null
  resumeSegment()
}

export function finishPageDwell() {
  if (!dwellActive) return
  flushDwell()
  dwellActive = false
  dwellVisibleMs = 0
  segmentStartedAt = null
  dwellProjectId = null
}

// 访问统计不应阻塞导航，也不向用户暴露失败；后端按 IP 限流。
export function trackPageView() {
  void fetch('/me/events/pageview', {
    method: 'POST',
    headers: { Accept: 'application/json' },
    keepalive: true,
  }).catch(() => {})
}

export function trackProjectView(projectId) {
  if (!projectId) return
  void fetch('/me/events/project-view', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ projectId }),
    keepalive: true,
  }).catch(() => {})
}
