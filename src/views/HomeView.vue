<script setup>
import { RouterLink } from 'vue-router'
import { useThemeStore } from '@/stores/theme'

const theme = useThemeStore()

const hour = new Date().getHours()
const greeting =
  hour < 6 ? '夜深了' : hour < 12 ? '早上好' : hour < 18 ? '下午好' : '晚上好'

// 项目统计数据
const stats = [
  { label: '学习天数', value: '600+' },
  { label: '技术栈', value: '6+' }
]

// 社交链接
const socialLinks = [
  { name: 'GitHub', url: 'https://github.com' },
  { name: 'Email', url: 'mailto:1147730081@qq.com' },
  { name: 'Twitter', url: 'https://twitter.com' }
]
</script>

<template>
  <section class="page page--home">
    <!-- 头像 -->
    <div class="avatar">
      <div class="avatar__inner">AZ</div>
    </div>

    <!-- 打招呼（打字机效果） -->
    <h1>{{ greeting }}，我是 AZ <span class="typing-cursor"></span></h1>

    <!-- 简介 -->
    <p class="lead">
      一名正在学习全栈开发的爱好者，正用
      <strong>Python 数据分析</strong>、<strong>机器学习</strong>、
      <strong>深度学习</strong>、<strong>Spring Boot</strong>、
      <strong>Flutter</strong> 和 <strong>MySQL</strong> 构建个人成长轨迹。
    </p>

    <!-- 统计数据 -->
    <div class="grid">
      <article v-for="s in stats" :key="s.label" class="card">
        <div class="stat__value">{{ s.value }}</div>
        <div class="eyebrow">{{ s.label }}</div>
      </article>
    </div>

    <p class="muted eyebrow" style="margin-top: 1.5rem;">
      当前主题：{{ theme.isDark ? '暗色' : '亮色' }}，点右上角按钮切换
    </p>

    <!-- 行动按钮 -->
    <div class="actions">
      <RouterLink to="/about" class="btn">关于我</RouterLink>
      <RouterLink to="/projects" class="btn btn--ghost">查看项目</RouterLink>
    </div>

    <!-- 社交链接 -->
    <div class="social-links">
      <a
        v-for="link in socialLinks"
        :key="link.name"
        :href="link.url"
        target="_blank"
        rel="noopener noreferrer"
        class="social-link"
        :aria-label="link.name"
      >
        {{ link.name }}
      </a>
    </div>
  </section>
</template>
