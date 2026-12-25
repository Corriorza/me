<template>
  <span
    ref="rootRef"
    :class="['fold-text', `fold-text--${foldStyle}`, { 'is-armed': armed }, className]"
    :style="rootStyle"
  >
    <span class="fold-text-sr-only">{{ fullText }}</span>
    <span class="fold-text-visual" aria-hidden="true">
      <template v-for="unit in units" :key="unit.key">
        <span v-if="unit.isSpace" class="fold-text-space">{{ unit.text }}</span>
        <span v-else :class="['fold-text-piece', unit.className]">
          <span class="fold-text-piece__text">{{ unit.text }}</span>
          <span class="fold-text-piece__shade" />
        </span>
      </template>
    </span>
  </span>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef, type StyleValue } from 'vue';

type FoldSplit = 'char' | 'word';
type FoldStyle = 'paper' | 'flip';
type FoldHinge = 'top' | 'bottom' | 'left' | 'right';
type FoldTrigger = 'mount' | 'view';

interface FoldPart {
  text: string;
  className?: string;
}

interface FoldTextProps {
  text?: string;
  parts?: FoldPart[];
  splitBy?: FoldSplit;
  foldStyle?: FoldStyle;
  hinge?: FoldHinge;
  duration?: number;
  stagger?: number;
  delay?: number;
  foldAngle?: number;
  perspective?: number;
  creaseShading?: number;
  trigger?: FoldTrigger;
  fontSize?: string;
  fontWeight?: string | number;
  lineHeight?: string | number;
  letterSpacing?: string;
  className?: string;
  style?: StyleValue;
}

interface FoldUnit {
  key: number;
  text: string;
  className?: string;
  isSpace: boolean;
}

const props = withDefaults(defineProps<FoldTextProps>(), {
  text: '',
  parts: undefined,
  splitBy: 'char',
  foldStyle: 'paper',
  hinge: 'top',
  duration: 0.72,
  stagger: 0.032,
  delay: 0,
  foldAngle: 88,
  perspective: 1000,
  creaseShading: 0.5,
  trigger: 'mount',
  fontSize: 'inherit',
  fontWeight: 'inherit',
  lineHeight: 'inherit',
  letterSpacing: 'inherit',
  className: '',
  style: undefined,
});

const ORIGINS: Record<FoldHinge, string> = {
  top: '50% 0%',
  bottom: '50% 100%',
  left: '0% 50%',
  right: '100% 50%',
};

const CLOSING = new Set(Array.from('，。、；：？！）》」』】…—'));
const OPENING = new Set(Array.from('（《「『【'));

function splitCharUnits(text: string): string[] {
  const units: string[] = [];
  let pending = '';
  for (const ch of Array.from(text)) {
    if (OPENING.has(ch)) {
      if (pending) units.push(pending);
      pending = ch;
      continue;
    }
    if (CLOSING.has(ch) && !pending) {
      if (units.length) units[units.length - 1] += ch;
      else units.push(ch);
      continue;
    }
    if (pending) {
      units.push(pending + ch);
      pending = '';
      continue;
    }
    units.push(ch);
  }
  if (pending) units.push(pending);
  return units;
}

const groups = computed<FoldPart[]>(() => {
  if (props.parts?.length) return props.parts;
  return [{ text: props.text }];
});

const fullText = computed(() => groups.value.map((group) => group.text || '').join(''));

const units = computed<FoldUnit[]>(() => {
  const result: FoldUnit[] = [];
  let key = 0;
  const pushSpace = (text: string) => {
    result.push({ key: key++, text, isSpace: true });
  };
  for (const group of groups.value) {
    const text = group.text || '';
    if (!text) continue;
    if (props.splitBy === 'word') {
      for (const token of text.split(/(\s+)/).filter(Boolean)) {
        if (/^\s+$/.test(token)) pushSpace(token);
        else result.push({ key: key++, text: token, className: group.className, isSpace: false });
      }
      continue;
    }
    for (const token of text.split(/(\s+)/).filter(Boolean)) {
      if (/^\s+$/.test(token)) {
        pushSpace(token);
        continue;
      }
      for (const unit of splitCharUnits(token)) {
        result.push({ key: key++, text: unit, className: group.className, isSpace: false });
      }
    }
  }
  return result;
});

const rootStyle = computed<StyleValue[]>(() => [
  {
    '--fold-origin': ORIGINS[props.hinge],
    fontWeight: props.fontWeight,
    lineHeight: props.lineHeight,
    letterSpacing: props.letterSpacing,
    fontSize: props.fontSize,
  },
  props.style,
]);

const rootRef = useTemplateRef<HTMLSpanElement>('rootRef');
const armed = ref(false);

let disposed = false;
let started = false;
let observer: IntersectionObserver | null = null;
let animations: Animation[] = [];

const ease = 'cubic-bezier(0.22, 0.61, 0.36, 1)';

async function waitForFonts() {
  if (!document.fonts?.ready) return;
  await Promise.race([
    document.fonts.ready,
    new Promise<void>((resolve) => window.setTimeout(resolve, 350)),
  ]);
}

async function play() {
  if (started || disposed) return;
  started = true;
  await waitForFonts();
  if (disposed) return;
  const root = rootRef.value;
  if (!root) return;
  const pieces = Array.from(root.querySelectorAll<HTMLElement>('.fold-text-piece'));
  const shades = Array.from(root.querySelectorAll<HTMLElement>('.fold-text-piece__shade'));
  if (!pieces.length || typeof pieces[0].animate !== 'function') {
    armed.value = false;
    return;
  }

  const useRotateX = props.hinge === 'top' || props.hinge === 'bottom';
  const axis = props.foldStyle === 'flip' && !useRotateX ? 'rotateY' : useRotateX ? 'rotateX' : 'rotateY';
  const sign = props.hinge === 'top' || props.hinge === 'left' ? -1 : 1;
  const angle = sign * props.foldAngle;
  const perspective = `perspective(${props.perspective}px)`;
  const duration = Math.max(1, props.duration * 1000);
  const total = pieces.length;
  let finished = 0;
  let cleaned = false;

  const cleanup = () => {
    if (cleaned || disposed) return;
    cleaned = true;
    armed.value = false;
    nextTick(() => {
      if (disposed) return;
      for (const piece of pieces) {
        piece.style.removeProperty('opacity');
        piece.style.removeProperty('transform');
        piece.style.removeProperty('will-change');
      }
      for (const shade of shades) {
        shade.style.removeProperty('opacity');
        shade.style.removeProperty('will-change');
      }
      for (const animation of animations) {
        try {
          animation.cancel();
        } catch {
          // animation may already be finished
        }
      }
      animations = [];
    });
  };

  pieces.forEach((piece, index) => {
    const delay = Math.max(0, (props.delay + index * props.stagger) * 1000);
    piece.style.willChange = 'transform, opacity';
    const animation = piece.animate(
      [
        { opacity: 0, transform: `${perspective} ${axis}(${angle}deg)` },
        { opacity: 1, transform: `${perspective} ${axis}(0deg)` },
      ],
      { duration, delay, easing: ease, fill: 'both' },
    );
    animations.push(animation);
    animation.finished
      .then(() => {
        if (disposed) return;
        piece.style.opacity = '1';
        piece.style.transform = 'none';
        piece.style.removeProperty('will-change');
        animation.cancel();
        finished += 1;
        if (finished >= total) cleanup();
      })
      .catch(() => {});

    const shade = shades[index];
    if (shade && props.creaseShading > 0) {
      const shadeOpacity = Math.min(1, Math.max(0, props.creaseShading));
      shade.style.willChange = 'opacity';
      const shadeAnimation = shade.animate(
        [{ opacity: shadeOpacity }, { opacity: 0 }],
        { duration: duration * 0.8, delay, easing: 'ease-out', fill: 'both' },
      );
      animations.push(shadeAnimation);
      shadeAnimation.finished
        .then(() => {
          if (disposed) return;
          shade.style.opacity = '0';
          shade.style.removeProperty('will-change');
          shadeAnimation.cancel();
        })
        .catch(() => {});
    }
  });
}

onMounted(async () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  armed.value = true;
  await nextTick();
  if (disposed) return;
  if (props.trigger === 'view' && 'IntersectionObserver' in window && rootRef.value) {
    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer?.disconnect();
          observer = null;
          play();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(rootRef.value);
    return;
  }
  play();
});

onBeforeUnmount(() => {
  disposed = true;
  observer?.disconnect();
  observer = null;
  for (const animation of animations) {
    try {
      animation.cancel();
    } catch {
      // ignore
    }
  }
  animations = [];
});
</script>

<style>
.fold-text-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.fold-text-visual {
  pointer-events: none;
}

.fold-text-piece {
  position: relative;
  display: inline-block;
  transform-origin: var(--fold-origin, 50% 0%);
  transform-style: preserve-3d;
  backface-visibility: hidden;
}

.fold-text.is-armed .fold-text-piece {
  opacity: 0;
}

.fold-text-piece__text {
  display: inline-block;
}

.fold-text-space {
  white-space: pre;
}

.fold-text-piece__shade {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(to bottom, rgba(8, 14, 28, 0.34), rgba(8, 14, 28, 0) 70%);
  opacity: 0;
  pointer-events: none;
}

@media (prefers-reduced-motion: reduce) {
  .fold-text.is-armed .fold-text-piece {
    opacity: 1;
  }
}
</style>
