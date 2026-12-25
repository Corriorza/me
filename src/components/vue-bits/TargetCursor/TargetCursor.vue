<template>
  <Teleport to="body">
    <div ref="rootRef" class="target-cursor" :style="{ '--tc-color': color }" aria-hidden="true">
      <div ref="frameRef" class="target-cursor__frame">
        <span class="target-cursor__corner target-cursor__corner--tl" />
        <span class="target-cursor__corner target-cursor__corner--tr" />
        <span class="target-cursor__corner target-cursor__corner--bl" />
        <span class="target-cursor__corner target-cursor__corner--br" />
      </div>
      <span ref="dotRef" class="target-cursor__dot" />
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef, watch } from 'vue';

interface TargetCursorProps {
  enabled?: boolean;
  color?: string;
  targetSelector?: string;
  padding?: number;
}

const props = withDefaults(defineProps<TargetCursorProps>(), {
  enabled: true,
  color: '#1d4fd8',
  targetSelector: '.cursor-target',
  padding: 4,
});

const rootRef = useTemplateRef<HTMLDivElement>('rootRef');
const frameRef = useTemplateRef<HTMLDivElement>('frameRef');
const dotRef = useTemplateRef<HTMLSpanElement>('dotRef');

let disposed = false;
let attached = false;
let fineMql: MediaQueryList | null = null;
let reduceMql: MediaQueryList | null = null;

let raf = 0;
let last = 0;
let active = false;
let pressed = false;
let activeEl: Element | null = null;
let presence = 0;
let hasFrame = false;

let frameX = 0;
let frameY = 0;
let frameW = 0;
let frameH = 0;
let targetX = 0;
let targetY = 0;
let targetW = 0;
let targetH = 0;

let dotX = 0;
let dotY = 0;
let targetDotX = 0;
let targetDotY = 0;

let lastPointerX = 0;
let lastPointerY = 0;
let lastPointerValid = false;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function ensureLoop() {
  if (raf || disposed || !attached) return;
  last = performance.now();
  raf = requestAnimationFrame(tick);
}

function stopLoop() {
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
}

function readTarget(el: Element) {
  const rect = el.getBoundingClientRect();
  const padding = Math.max(0, props.padding);
  const radius = window.getComputedStyle(el).borderTopLeftRadius || '10px';
  targetX = rect.left - padding;
  targetY = rect.top - padding;
  targetW = Math.max(rect.width + padding * 2, 12);
  targetH = Math.max(rect.height + padding * 2, 12);
  if (frameRef.value) {
    frameRef.value.style.setProperty('--tc-r', radius.split(' ')[0] || '10px');
  }
}

function updateTargetFromActive() {
  if (!activeEl || !activeEl.isConnected) return;
  readTarget(activeEl);
}

function activate(el: Element, x: number, y: number) {
  const wasActive = active;
  active = true;
  activeEl = el;
  targetDotX = x;
  targetDotY = y;
  readTarget(el);
  if (!wasActive && (presence <= 0.01 || !hasFrame)) {
    frameX = targetX;
    frameY = targetY;
    frameW = targetW;
    frameH = targetH;
    dotX = x;
    dotY = y;
    hasFrame = true;
  }
  if (rootRef.value) rootRef.value.style.visibility = 'visible';
  ensureLoop();
}

function deactivate() {
  active = false;
  activeEl = null;
  if (presence > 0.01) ensureLoop();
}

function findTarget(event: PointerEvent) {
  const direct = event.target instanceof Element ? event.target.closest(props.targetSelector) : null;
  if (direct) return direct;
  const hit = document.elementFromPoint(event.clientX, event.clientY);
  return hit instanceof Element ? hit.closest(props.targetSelector) : null;
}

function apply() {
  if (frameRef.value) {
    frameRef.value.style.opacity = String(presence);
    frameRef.value.style.transform = `translate3d(${frameX.toFixed(2)}px, ${frameY.toFixed(2)}px, 0)`;
    frameRef.value.style.width = `${Math.max(0, frameW).toFixed(2)}px`;
    frameRef.value.style.height = `${Math.max(0, frameH).toFixed(2)}px`;
  }
  if (dotRef.value) {
    dotRef.value.style.opacity = String(presence * 0.9);
    dotRef.value.style.transform = `translate3d(${dotX.toFixed(2)}px, ${dotY.toFixed(2)}px, 0) scale(${pressed ? 0.65 : 1})`;
  }
}

function tick(now: number) {
  raf = 0;
  if (!attached || disposed) return;
  const dt = clamp((now - last) / 1000 || 0.016, 0.001, 0.05);
  last = now;

  if (active) {
    if (activeEl && activeEl.isConnected) updateTargetFromActive();
    else deactivate();
  }

  const frameEase = 1 - Math.exp(-dt * 20);
  const dotEase = 1 - Math.exp(-dt * 30);
  presence += ((active ? 1 : 0) - presence) * frameEase;
  frameX += (targetX - frameX) * frameEase;
  frameY += (targetY - frameY) * frameEase;
  frameW += (targetW - frameW) * frameEase;
  frameH += (targetH - frameH) * frameEase;
  dotX += (targetDotX - dotX) * dotEase;
  dotY += (targetDotY - dotY) * dotEase;
  apply();

  const settling =
    active ||
    presence > 0.01 ||
    Math.abs(frameX - targetX) > 0.3 ||
    Math.abs(frameY - targetY) > 0.3 ||
    Math.abs(frameW - targetW) > 0.3 ||
    Math.abs(frameH - targetH) > 0.3 ||
    Math.abs(dotX - targetDotX) > 0.3 ||
    Math.abs(dotY - targetDotY) > 0.3;

  if (settling) {
    raf = requestAnimationFrame(tick);
  } else {
    presence = 0;
    apply();
    if (rootRef.value) rootRef.value.style.visibility = 'hidden';
  }
}

function handlePointerMove(event: PointerEvent) {
  if (!attached) return;
  lastPointerX = event.clientX;
  lastPointerY = event.clientY;
  lastPointerValid = true;
  const target = findTarget(event);
  if (target) {
    activate(target, event.clientX, event.clientY);
    return;
  }
  targetDotX = event.clientX;
  targetDotY = event.clientY;
  if (active) deactivate();
}

function handlePointerDown() {
  if (!attached || !active) return;
  pressed = true;
  ensureLoop();
}

function handlePointerUp() {
  if (!attached || !pressed) return;
  pressed = false;
  ensureLoop();
}

function handleBlur() {
  if (!attached) return;
  pressed = false;
  lastPointerValid = false;
  deactivate();
}

function handleScroll() {
  if (!attached || !active) return;
  if (!activeEl || !activeEl.isConnected) {
    deactivate();
    return;
  }
  if (lastPointerValid) {
    const hit = document.elementFromPoint(lastPointerX, lastPointerY);
    const target = hit instanceof Element ? hit.closest(props.targetSelector) : null;
    if (!target) {
      deactivate();
      return;
    }
    activeEl = target;
  }
  updateTargetFromActive();
  ensureLoop();
}

function hideNow() {
  stopLoop();
  active = false;
  activeEl = null;
  pressed = false;
  presence = 0;
  hasFrame = false;
  lastPointerValid = false;
  if (rootRef.value) rootRef.value.style.visibility = 'hidden';
  if (frameRef.value) frameRef.value.style.opacity = '0';
  if (dotRef.value) dotRef.value.style.opacity = '0';
}

function attach() {
  if (attached || disposed) return;
  attached = true;
  document.documentElement.classList.add('target-cursor-active');
  window.addEventListener('pointermove', handlePointerMove, { passive: true });
  window.addEventListener('pointerdown', handlePointerDown, { passive: true });
  window.addEventListener('pointerup', handlePointerUp, { passive: true });
  window.addEventListener('pointercancel', handlePointerUp, { passive: true });
  window.addEventListener('blur', handleBlur);
  window.addEventListener('scroll', handleScroll, { passive: true, capture: true });
}

function detach() {
  if (attached) {
    attached = false;
    document.documentElement.classList.remove('target-cursor-active');
    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerdown', handlePointerDown);
    window.removeEventListener('pointerup', handlePointerUp);
    window.removeEventListener('pointercancel', handlePointerUp);
    window.removeEventListener('blur', handleBlur);
    window.removeEventListener('scroll', handleScroll, true);
  }
  hideNow();
}

function sync() {
  if (disposed) return;
  if (props.enabled && fineMql?.matches && !reduceMql?.matches) attach();
  else detach();
}

watch(
  () => props.enabled,
  () => sync(),
);

onMounted(() => {
  fineMql = window.matchMedia('(hover: hover) and (pointer: fine)');
  reduceMql = window.matchMedia('(prefers-reduced-motion: reduce)');
  fineMql.addEventListener?.('change', sync);
  reduceMql.addEventListener?.('change', sync);
  sync();
});

onBeforeUnmount(() => {
  disposed = true;
  fineMql?.removeEventListener?.('change', sync);
  reduceMql?.removeEventListener?.('change', sync);
  detach();
  stopLoop();
});
</script>

<style>
@media (hover: hover) and (pointer: fine) {
  html.target-cursor-active .cursor-target,
  html.target-cursor-active .cursor-target * {
    cursor: none !important;
  }
}

.target-cursor {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 150;
  width: 0;
  height: 0;
  visibility: hidden;
  pointer-events: none;
}

.target-cursor__frame {
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 0;
  opacity: 0;
  pointer-events: none;
  will-change: transform, width, height, opacity;
}

.target-cursor__corner {
  position: absolute;
  width: 9px;
  height: 9px;
  border: 0 solid var(--tc-color, #1d4fd8);
  pointer-events: none;
}

.target-cursor__corner--tl {
  top: 0;
  left: 0;
  border-top-width: 2px;
  border-left-width: 2px;
  border-top-left-radius: var(--tc-r, 10px);
}

.target-cursor__corner--tr {
  top: 0;
  right: 0;
  border-top-width: 2px;
  border-right-width: 2px;
  border-top-right-radius: var(--tc-r, 10px);
}

.target-cursor__corner--bl {
  bottom: 0;
  left: 0;
  border-bottom-width: 2px;
  border-left-width: 2px;
  border-bottom-left-radius: var(--tc-r, 10px);
}

.target-cursor__corner--br {
  right: 0;
  bottom: 0;
  border-right-width: 2px;
  border-bottom-width: 2px;
  border-bottom-right-radius: var(--tc-r, 10px);
}

.target-cursor__dot {
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 4px;
  margin: -2px 0 0 -2px;
  border-radius: 50%;
  background: var(--tc-color, #1d4fd8);
  opacity: 0;
  pointer-events: none;
  will-change: transform, opacity;
}

@media (prefers-reduced-motion: reduce) {
  .target-cursor {
    display: none;
  }
}
</style>
