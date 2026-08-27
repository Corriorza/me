<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// 技能数据（初始宽度为 0，动画完成后显示实际值）
const skills = [
  { name: 'MySQL', level: 70 },
  { name: 'Spring Boot', level: 60 },
  { name: 'Flutter', level: 50 },
  { name: '机器学习', level: 80 },
  { name: '深度学习', level: 30 },
  { name: 'Vue 3', level: 70 }
]

const animatedLevels = ref(skills.map(() => 0))

let timer

onMounted(() => {
  // 延迟触发动画效果
  timer = setTimeout(() => {
    animatedLevels.value = skills.map((s) => s.level)
  }, 100)
})

onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <section class="page">
    <h1>关于我</h1>

    <div class="card">
      <p>你好！我是 AZ</p>
      <p>正在系统性地学习全栈开发 + AI 技术链：</p>
      <ul>
        <li><strong>数据分析</strong>：Python 数据分析</li>
        <li><strong>前端</strong>：Vue 3（router、pinia）</li>
        <li><strong>移动端</strong>：Flutter 跨平台开发</li>
        <li><strong>后端</strong>：Spring Boot Java</li>
        <li><strong>数据层</strong>：MySQL 关系型数据库</li>
        <li><strong>AI</strong>：机器学习、深度学习</li>
      </ul>
    </div>

    <!-- 学习路线时间轴 -->
    <div class="card">
      <h2>我的学习旅程</h2>
      <div class="timeline">
        <div class="timeline-item">
          <div class="timeline-date">第 1 阶段 · 初试软件开发</div>
          <div>
            <p>学习数据库原理：MySQL</p>
            <p>
              学习 Spring Boot：entity、mapper、vo、dto、aop、filter、
              intercepter、controller、JWT、springsecurity、maven、mybatis-plus
            </p>
            <p>学习 Vue：router、pinia；机器学习、深度学习</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-date">第 2 阶段 · Flutter 自学</div>
          <div>
            <p>自学 Flutter 基础语法与 Material 规范</p>
            <p>使用 lucide + 阿里普惠体 + bloc + go_router 搭建 APP demo</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 技能掌握度 -->
    <div class="card">
      <h2>技能掌握度</h2>
      <div v-for="(skill, index) in skills" :key="skill.name" class="skill-bar">
        <div class="skill-bar__label">
          <span>{{ skill.name }}</span>
          <span class="muted">{{ animatedLevels[index] }}%</span>
        </div>
        <div class="skill-bar__track">
          <div class="skill-bar__fill" :style="{ width: animatedLevels[index] + '%' }"></div>
        </div>
      </div>
    </div>
  </section>
</template>
