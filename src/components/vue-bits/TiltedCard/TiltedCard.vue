<template>
  <div ref="rootRef" :class="rootClass" :style="[rootVars, style]">
    <div class="tilted-card__inner">
      <slot />
      <span class="tilted-card__sheen" aria-hidden="true" />
      <span class="tilted-card__rim" aria-hidden="true" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, useTemplateRef, type StyleValue } from 'vue';

interface TiltedCardProps {
  maxTilt?: number;
  perspective?: number;
  scale?: number;
  lift?: number;
  glareColor?: string;
  glareOpacity?: number;
  borderRadius?: string;
  borderColor?: string;
  background?: string;
  className?: string;
  style?: StyleValue;
}

const props = withDefaults(defineProps<TiltedCardProps>(), {
  maxTilt: 12,
  perspective: 900,
  scale: 1.04,
  lift: 4,
  glareColor: '#ffffff',
  glareOpacity: 0.22,
  borderRadius: '10px',
  borderColor: 'transparent',
  background: 'transparent',
  className: '',
  style: () => ({})
});

const rootRef = useTemplateRef<HTMLDivElement>('rootRef');
const rootClass = computed(() => `tilted-card ${props.className}`.trim());
const rootVars = computed(() => ({
  '--tc-br': props.borderRadius,
  '--tc-border': props.borderColor,
  '--tc-bg': props.background,
  '--tc-perspective': `${props.perspective}px`,
  '--tc-lift': `${-Math.abs(props.lift)}px`,
  '--tc-scale': props.scale,
  '--tc-glare': props.glareColor,
  '--tc-glare-opacity': props.glareOpacity
}));

let cleanup: (() => void) | null = null;

const start = () => {
  const root = rootRef.value;
  if (!root) return null;

  const state = { rx: 0, ry: 0, trx: 0, try: 0, presence: 0, target: 0, gx: 50, gy: 50 };
  let raf = 0;
  let last = 0;
  let active = false;

  const eligible = () =>
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const write = () => {
    root.style.setProperty('--tc-rx', `${state.rx.toFixed(2)}deg`);
    root.style.setProperty('--tc-ry', `${state.ry.toFixed(2)}deg`);
    root.style.setProperty('--tc-presence', state.presence.toFixed(3));
    root.style.setProperty('--tc-gx', `${state.gx.toFixed(1)}%`);
    root.style.setProperty('--tc-gy', `${state.gy.toFixed(1)}%`);
  };

  const frame = (now: number) => {
    raf = 0;
    const dt = last ? Math.min(0.1, Math.max(0, (now - last) / 1000)) : 1 / 60;
    last = now;
    const kTilt = 1 - Math.exp(-dt / 0.05);
    const kPresence = 1 - Math.exp(-dt / (state.target > state.presence ? 0.1 : 0.14));
    state.rx += (state.trx - state.rx) * kTilt;
    state.ry += (state.try - state.ry) * kTilt;
    state.presence += (state.target - state.presence) * kPresence;
    const settled =
      Math.abs(state.trx - state.rx) < 0.05 &&
      Math.abs(state.try - state.ry) < 0.05 &&
      Math.abs(state.target - state.presence) < 0.003;
    if (settled) {
      state.rx = state.trx;
      state.ry = state.try;
      state.presence = state.target;
    }
    write();
    if (!settled) {
      raf = requestAnimationFrame(frame);
    } else {
      last = 0;
    }
  };

  const wake = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };

  const point = (event: PointerEvent) => {
    const rect = root.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
    state.trx = -ny * props.maxTilt;
    state.try = -nx * props.maxTilt;
    state.gx = ((nx + 1) / 2) * 100;
    state.gy = ((ny + 1) / 2) * 100;
  };

  const activate = (event: PointerEvent) => {
    active = true;
    root.classList.add('is-active');
    point(event);
    state.target = 1;
    wake();
  };

  const onEnter = (event: PointerEvent) => {
    if (event.pointerType === 'touch' || !eligible()) return;
    activate(event);
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType === 'touch' || !eligible()) return;
    if (!active) {
      activate(event);
      return;
    }
    point(event);
    wake();
  };

  const onLeave = () => {
    if (!active) return;
    active = false;
    root.classList.remove('is-active');
    state.trx = 0;
    state.try = 0;
    state.target = 0;
    wake();
  };

  root.addEventListener('pointerenter', onEnter);
  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);
  root.addEventListener('pointercancel', onLeave);
  write();

  return () => {
    cancelAnimationFrame(raf);
    root.classList.remove('is-active');
    root.removeEventListener('pointerenter', onEnter);
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerleave', onLeave);
    root.removeEventListener('pointercancel', onLeave);
    for (const name of ['--tc-rx', '--tc-ry', '--tc-presence', '--tc-gx', '--tc-gy']) {
      root.style.removeProperty(name);
    }
  };
};

onMounted(() => {
  cleanup = start();
});

onBeforeUnmount(() => {
  cleanup?.();
  cleanup = null;
});
</script>

<style>
.tilted-card {
  position: relative;
  display: block;
  width: 100%;
  background: var(--tc-bg);
  border: 1px solid var(--tc-border);
  border-radius: var(--tc-br);
  perspective: var(--tc-perspective);
}

.tilted-card__inner {
  position: relative;
  display: block;
  border-radius: inherit;
  overflow: hidden;
  isolation: isolate;
  transform-origin: center center;
  transform: rotateX(var(--tc-rx, 0deg)) rotateY(var(--tc-ry, 0deg))
    translateY(calc(var(--tc-lift) * var(--tc-presence, 0)))
    scale(calc(1 + (var(--tc-scale) - 1) * var(--tc-presence, 0)));
  transition: box-shadow 0.38s ease;
  will-change: transform;
}

.tilted-card.is-active .tilted-card__inner {
  box-shadow: 0 18px 34px -18px rgb(8 12 20 / 0.42), 0 8px 14px -10px rgb(8 12 20 / 0.26);
}

.dark .tilted-card.is-active .tilted-card__inner {
  box-shadow: 0 20px 38px -16px rgb(0 0 0 / 0.68), 0 8px 16px -10px rgb(0 0 0 / 0.5);
}

.tilted-card__sheen {
  position: absolute;
  inset: 0;
  z-index: 2;
  border-radius: inherit;
  background: radial-gradient(
    circle at var(--tc-gx, 50%) var(--tc-gy, 50%),
    var(--tc-glare) 0%,
    color-mix(in srgb, var(--tc-glare) 38%, transparent) 32%,
    transparent 64%
  );
  mix-blend-mode: screen;
  opacity: calc(var(--tc-presence, 0) * var(--tc-glare-opacity));
  pointer-events: none;
}

.tilted-card__rim {
  position: absolute;
  inset: 0;
  z-index: 3;
  padding: 1px;
  border-radius: inherit;
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--tc-glare) 62%, transparent) 0%,
    transparent 36%,
    transparent 64%,
    color-mix(in srgb, var(--tc-glare) 40%, transparent) 100%
  );
  -webkit-mask-image: linear-gradient(#000 0 0), linear-gradient(#000 0 0);
  -webkit-mask-clip: content-box, border-box;
  -webkit-mask-composite: xor;
  mask-image: linear-gradient(#000 0 0), linear-gradient(#000 0 0);
  mask-clip: content-box, border-box;
  mask-composite: exclude;
  opacity: calc(var(--tc-presence, 0) * 0.72);
  pointer-events: none;
}

@media (prefers-reduced-motion: reduce) {
  .tilted-card__inner {
    transform: none;
    transition: none;
    will-change: auto;
  }

  .tilted-card__sheen,
  .tilted-card__rim {
    display: none;
  }
}
</style>
