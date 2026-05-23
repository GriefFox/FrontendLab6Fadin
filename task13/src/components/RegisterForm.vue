<template>
  <section class="card">
    <h1>Регистрация</h1>
    <Form v-slot="{ meta }" :validation-schema="schema" @submit="submit">
      <div class="field">
        <label>Email</label>
        <Field v-slot="{ field, meta: state }" name="email" type="email">
          <input v-bind="field" placeholder="example@mail.com" :class="mark(state)" />
        </Field>
        <ErrorMessage name="email" class="err" />
      </div>

      <div class="field">
        <label>Password</label>
        <div class="pw-row">
          <Field v-slot="{ field, meta: state }" name="password" type="password">
            <input v-bind="field" placeholder="Пароль" :class="mark(state)" />
          </Field>
          <ul v-if="password" class="criteria">
            <li v-for="{ label, test } in rules" :key="label" :class="test(password) ? 'ok' : 'fail'">
              → {{ label }}
            </li>
          </ul>
        </div>
        <ErrorMessage name="password" class="err" />
      </div>

      <div class="field checkbox-row">
        <Field v-slot="{ field }" name="agree" type="checkbox" :value="true">
          <input id="agree" v-bind="field" type="checkbox" />
        </Field>
        <label for="agree">I agree with license agreement</label>
      </div>

      <button type="submit" :disabled="!meta.valid">Зарегистрироваться</button>
    </Form>
  </section>
</template>

<script setup>
import { ErrorMessage, Field, Form, useFieldValue } from 'vee-validate'
import * as yup from 'yup'

const checks = [
  ['Длина не менее 8', value => value.length >= 8],
  ['Цифры', value => /[0-9]/.test(value)],
  ['Буквы нижнего регистра', value => /[a-z]/.test(value)],
  ['Буквы верхнего регистра', value => /[A-Z]/.test(value)],
  ['Спецсимволы', value => /[^a-zA-Z0-9]/.test(value)]
]

const rules = checks.map(([label, test]) => ({ label, test }))
const password = useFieldValue('password')

const schema = yup.object({
  email: yup.string().required('Email обязателен').email('Некорректный email'),
  password: yup.string()
    .required('Пароль обязателен')
    .min(8, 'Минимум 8 символов')
    .matches(/[0-9]/, 'Нужна цифра')
    .matches(/[a-z]/, 'Нужна буква нижнего регистра')
    .matches(/[A-Z]/, 'Нужна буква верхнего регистра')
    .matches(/[^a-zA-Z0-9]/, 'Нужен спецсимвол'),
  agree: yup.boolean().oneOf([true], 'Необходимо согласие')
})

const mark = meta => ({
  valid: meta.dirty && meta.valid,
  invalid: meta.dirty && !meta.valid
})

function submit({ email }) {
  alert(`Зарегистрирован: ${email}`)
}
</script>

<style scoped>
.card { width: 480px; padding: 36px 32px; background: #fff; border-radius: 10px; box-shadow: 0 4px 20px rgba(0,0,0,.1); }
h1 { margin-bottom: 24px; font-size: 22px; }
.field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 18px; }
label { color: #333; font-size: 14px; font-weight: 600; }
input[type="email"], input[type="password"] { width: 100%; padding: 9px 12px; border: 2px solid #ccc; border-radius: 6px; outline: 0; font-size: 15px; }
input.valid { border-color: #4caf50; }
input.invalid { border-color: #e53935; }
.err { color: #e53935; font-size: 12px; }
.checkbox-row { flex-direction: row; align-items: center; gap: 10px; }
.checkbox-row label { cursor: pointer; font-weight: 400; }
button { width: 100%; padding: 11px; margin-top: 8px; background: #2196f3; color: #fff; border: 0; border-radius: 6px; cursor: pointer; font-size: 16px; }
button:disabled { background: #90caf9; cursor: not-allowed; }
.pw-row { display: flex; align-items: flex-start; gap: 16px; }
.pw-row input { flex: 1; }
.criteria { min-width: 190px; padding-top: 6px; list-style: none; font-size: 13px; }
.criteria li { margin-bottom: 3px; }
.criteria li.ok { color: #4caf50; }
.criteria li.fail { color: #e53935; }
</style>
