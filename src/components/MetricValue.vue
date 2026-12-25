<script setup>
import { computed } from 'vue'
import Counter from '@/components/vue-bits/Counter/Counter.vue'

const props = defineProps({
  value: { type: [String, Number], required: true },
  duration: { type: Number, default: 0.8 },
})

// 解析「前导数字 + 后缀」，如 0.0747、3 端、6 年；LIVE、双边、C + B 等保持静态原文
const parsed = computed(() => {
  const text = String(props.value ?? '').trim()
  const match = text.match(/^(\d+(?:\.\d+)?)([\s\S]*)$/)
  if (!match) return null
  const numeric = match[1]
  const decimalIndex = numeric.indexOf('.')
  const decimals = decimalIndex === -1 ? 0 : numeric.length - decimalIndex - 1
  return {
    to: Number(numeric),
    decimals,
    suffix: match[2],
  }
})
</script>

<template>
  <span class="metric-value">
    <Counter
      v-if="parsed"
      :value="parsed.to"
      :decimals="parsed.decimals"
      :suffix="parsed.suffix"
      :duration="duration"
      font-size="inherit"
      font-weight="inherit"
      text-color="inherit"
      tabular
    />
    <template v-else>{{ value }}</template>
  </span>
</template>
