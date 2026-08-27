<script setup>
import { ref } from 'vue'

const name = ref('')
const message = ref('')

const email = '1147730081@qq.com'

// 没有后端，提交时通过 mailto 唤起邮件客户端发送
function submit() {
  const subject = encodeURIComponent(`来自 ${name.value || '访客'} 的留言`)
  const body = encodeURIComponent(message.value)
  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
}
</script>

<template>
  <section class="page">
    <h1>联系我</h1>
    <div class="card">
      <form @submit.prevent="submit">
        <div class="field">
          <label for="name">你的名字</label>
          <input id="name" v-model="name" type="text" placeholder="请输入名字" />
        </div>
        <div class="field">
          <label for="message">留言</label>
          <textarea
            id="message"
            v-model="message"
            rows="4"
            placeholder="想对我说点什么？"
          ></textarea>
        </div>
        <button type="submit" class="btn">发送留言</button>
      </form>
      <p class="muted" style="margin-top: 1.5rem;">
        或直接发送邮件至
        <a class="social-link" :href="'mailto:' + email">{{ email }}</a>
      </p>
    </div>
  </section>
</template>
