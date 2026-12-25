<template>
  <component
    :is="tag"
    ref="rootRef"
    :class="['split-text', { 'is-armed': armed }, className]"
    :style="style"
  >
    <span class="split-text-sr-only">{{ fullText }}</span>
    <span class="split-text-visual" aria-hidden="true">
      <template v-for="item in items" :key="item.key">
        <span v-if="item.type === 'space'" class="split-text-space">{{ item.text }}</span>
        <span v-else-if="item.type === 'group'" class="split-text__word">
          <span
            v-for="(piece, index) in item.pieces"
            :key="index"
            :class="['split-text-piece', piece.className]"
          >{{ piece.text }}</span>
        </span>
        <span v-else :class="['split-text-piece', item.className]">{{ item.text }}</span>
      </template>
    </span>
  </component>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef, type StyleValue } from 'vue';

type SplitType = 'chars' | 'words';
type SplitEffect = 'rise' | 'fade' | 'blur';
type SplitTrigger = 'mount' | 'view';
type StaggerFrom = 'start' | 'center' | 'end';

interface SplitPart {
  text: string;
  className?: string;
}

interface SplitTextProps {
  text?: string;
  parts?: SplitPart[];
  tag?: string;
  splitType?: SplitType;
  effect?: SplitEffect;
  duration?: number;
  stagger?: number;
  delay?: number;
  staggerFrom?: StaggerFrom;
  trigger?: SplitTrigger;
  className?: string;
  style?: StyleValue;
}

interface RenderPiece {
  text: string;
  className?: string;
}

type RenderItem =
  | { key: number; type: 'space'; text: string }
  | { key: number; type: 'piece'; text: string; className?: string }
  | { key: number; type: 'group'; pieces: RenderPiece[] };

const props = withDefaults(defineProps<SplitTextProps>(), {
  text: '',
  parts: undefined,
  tag: 'span',
  splitType: 'chars',
  effect: 'rise',
  duration: 0.68,
  stagger: 24,
  delay: 0,
  staggerFrom: 'start',
  trigger: 'mount',
  className: '',
  style: undefined,
});

const CLOSING = new Set(Array.from('，。、；：？！）》」』】…—'));
const OPENING = new Set(Array.from('（《「『【'));
const CJK_RE = /[\u3400-\u9fff\uf900-\ufaff]/;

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

const groups = computed<SplitPart[]>(() => {
  if (props.parts?.length) return props.parts;
  return [{ text: props.text }];
});

const fullText = computed(() => groups.value.map((group) => group.text || '').join(''));

const items = computed<RenderItem[]>(() => {
  const result: RenderItem[] = [];
  let key = 0;
  for (const group of groups.value) {
    const text = group.text || '';
    if (!text) continue;
    const tokens = text.split(/(\s+)/).filter(Boolean);
    for (const token of tokens) {
      if (/^\s+$/.test(token)) {
        result.push({ key: key++, type: 'space', text: token });
        continue;
      }
      const hasCjk = CJK_RE.test(token);
      if (props.splitType === 'words' && !hasCjk) {
        result.push({ key: key++, type: 'piece', text: token, className: group.className });
        continue;
      }
      if (hasCjk) {
        for (const unit of splitCharUnits(token)) {
          result.push({ key: key++, type: 'piece', text: unit, className: group.className });
        }
        continue;
      }
      result.push({
        key: key++,
        type: 'group',
        pieces: Array.from(token).map((ch) => ({ text: ch, className: group.className })),
      });
    }
  }
  return result;
});

const rootRef = useTemplateRef<HTMLElement>('rootRef');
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

function framesFor(effect: SplitEffect): Keyframe[] {
  if (effect === 'fade') {
    return [
      { opacity: 0, transform: 'translate3d(0, 0.08em, 0)' },
      { opacity: 1, transform: 'translate3d(0, 0, 0)' },
    ];
  }
  if (effect === 'blur') {
    return [
      { opacity: 0, filter: 'blur(0.12em)', transform: 'translate3d(0, 0.16em, 0)' },
      { opacity: 1, filter: 'blur(0em)', transform: 'translate3d(0, 0, 0)' },
    ];
  }
  return [
    { opacity: 0, transform: 'translate3d(0, 0.38em, 0)' },
    { opacity: 1, transform: 'translate3d(0, 0, 0)' },
  ];
}

async function play() {
  if (started || disposed) return;
  started = true;
  await waitForFonts();
  if (disposed) return;
  const root = rootRef.value;
  if (!root) return;
  const pieces = Array.from(root.querySelectorAll<HTMLElement>('.split-text-piece'));
  if (!pieces.length || typeof pieces[0].animate !== 'function') {
    armed.value = false;
    return;
  }

  const total = pieces.length;
  const center = (total - 1) / 2;
  const duration = Math.max(1, props.duration * 1000);
  const keyframes = framesFor(props.effect);
  const hasFilter = props.effect === 'blur';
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
        piece.style.removeProperty('filter');
        piece.style.removeProperty('will-change');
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
    const order =
      props.staggerFrom === 'center'
        ? Math.abs(index - center)
        : props.staggerFrom === 'end'
          ? total - 1 - index
          : index;
    const delay = Math.max(0, props.delay * 1000 + order * props.stagger);
    piece.style.willChange = hasFilter ? 'transform, opacity, filter' : 'transform, opacity';
    const animation = piece.animate(keyframes, {
      duration,
      delay,
      easing: ease,
      fill: 'both',
    });
    animations.push(animation);
    animation.finished
      .then(() => {
        if (disposed) return;
        piece.style.opacity = '1';
        piece.style.transform = 'none';
        if (hasFilter) piece.style.filter = 'none';
        piece.style.removeProperty('will-change');
        animation.cancel();
        finished += 1;
        if (finished >= total) cleanup();
      })
      .catch(() => {});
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
.split-text-sr-only {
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

.split-text-visual {
  pointer-events: none;
}

.split-text-piece {
  display: inline-block;
}

.split-text__word {
  display: inline-block;
  white-space: nowrap;
}

.split-text.is-armed .split-text-piece {
  opacity: 0;
}

.split-text-space {
  white-space: pre;
}

@media (prefers-reduced-motion: reduce) {
  .split-text.is-armed .split-text-piece {
    opacity: 1;
  }
}
</style>
