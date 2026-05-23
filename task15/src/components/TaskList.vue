<template>
  <section class="card">
    <h1>ToDo List (Pinia)</h1>
    <ul v-if="store.tasks.length">
      <li v-for="{ id, title, completed } in store.tasks" :key="id">
        <RouterLink :to="`/task/${id}`">
          <span :class="{ done: completed }">{{ title }}</span>
        </RouterLink>
        <div class="actions">
          <RouterLink :to="`/task/${id}/complete`" class="btn-complete">✓</RouterLink>
          <RouterLink :to="`/task/${id}/delete`" class="btn-delete">✕</RouterLink>
        </div>
      </li>
    </ul>
    <p v-else class="empty">Нет задач. <RouterLink to="/add">Добавить</RouterLink></p>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { useTaskStore } from '../stores/taskStore'

const store = useTaskStore()
</script>

<style scoped>
.card { padding: 24px; background: #fff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,.08); }
h1 { margin-bottom: 20px; }
ul { list-style: none; }
li { display: flex; align-items: center; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #eee; }
li a { color: #333; text-decoration: none; }
span.done { color: #aaa; text-decoration: line-through; }
.actions { display: flex; gap: 8px; }
.btn-complete, .btn-delete { text-decoration: none; font-size: 18px; font-weight: 700; }
.btn-complete { color: #4caf50; }
.btn-delete { color: #e53935; }
.empty { color: #888; }
</style>
