<template>
  <main class="page">
    <RegisterForm />
  </main>
</template>

<script setup>
import RegisterForm from './components/RegisterForm.vue'
</script>

<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
body { min-height: 100vh; display: grid; place-items: center; background: #f0f2f5; font-family: sans-serif; }
.page { width: 100%; display: grid; place-items: center; padding: 40px 16px; }
</style>
