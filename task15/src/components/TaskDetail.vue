<template>
  <section class="card">
    <div v-if="task">
      <h1>Задача #{{ task.id }}</h1>
      <p class="title">{{ task.title }}</p>
      <p class="status">Статус: <b>{{ task.completed ? 'Выполнена' : 'Активна' }}</b></p>
      <div class="actions">
        <RouterLink :to="`/task/${task.id}/complete`" class="btn-complete">Изменить статус</RouterLink>
        <RouterLink :to="`/task/${task.id}/delete`" class="btn-delete">Удалить</RouterLink>
        <RouterLink to="/" class="btn-back">← Назад</RouterLink>
      </div>
    </div>
    <div v-else>
      <p>Задача не найдена.</p>
      <RouterLink to="/">← Назад</RouterLink>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useTaskStore } from '../stores/taskStore'

const route = useRoute()
const store = useTaskStore()
const task = computed(() => store.getTask(route.params.id))
</script>

<style scoped>
.card { padding: 24px; background: #fff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,.08); }
h1 { margin-bottom: 12px; }
.title { margin-bottom: 8px; font-size: 18px; }
.status { margin-bottom: 20px; color: #555; }
.actions { display: flex; gap: 12px; }
.btn-complete, .btn-delete, .btn-back { padding: 8px 16px; color: #fff; border-radius: 6px; text-decoration: none; }
.btn-complete { background: #4caf50; }
.btn-delete { background: #e53935; }
.btn-back { background: #eee; color: #333; }
</style>
