<template>
  <div>
    <nav class="topnav">
      <RouterLink v-for="link in links" :key="link.to" :to="link.to">{{ link.text }}</RouterLink>
    </nav>
    <main class="content">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'

const links = [
  { to: '/', text: 'Все задачи' },
  { to: '/add', text: 'Добавить' },
  { to: '/about', text: 'О нас' }
]
</script>

<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
body { background: #f5f5f5; font-family: sans-serif; }
.topnav { display: flex; gap: 24px; padding: 14px 24px; background: #7c4dff; }
.topnav a { color: #fff; text-decoration: none; font-size: 15px; }
.topnav a:hover { text-decoration: underline; }
.topnav a.router-link-exact-active { border-bottom: 2px solid #fff; font-weight: 700; }
.content { max-width: 600px; margin: 32px auto; padding-inline: 16px; }
</style>
