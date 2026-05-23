<template>
  <section class="card">
    <div class="icon">✓</div>
    <h1>Task status has been changed</h1>
    <RouterLink to="/" class="btn">← К списку</RouterLink>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useTaskStore } from '../stores/taskStore'

const route = useRoute()
const store = useTaskStore()

onMounted(() => store.toggleTask(route.params.id))
</script>

<style scoped>
.card { padding: 40px 24px; text-align: center; background: #fff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,.08); }
.icon { margin-bottom: 12px; color: #4caf50; font-size: 48px; }
h1 { margin-bottom: 20px; color: #4caf50; }
.btn { padding: 10px 24px; background: #7c4dff; color: #fff; border-radius: 6px; text-decoration: none; }
</style>
