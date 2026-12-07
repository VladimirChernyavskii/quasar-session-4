<script setup>
import { ref, nextTick } from 'vue'

const formRef = ref(null)
const name = ref('')
const email = ref('')
const age = ref(null)
const agree = ref(false)
const submitted = ref(null)

const nameRules = [
  (val) => (val && val.trim().length >= 2) || 'Имя: минимум 2 символа',
]
const emailRules = [
  (val) =>
    (val && val.includes('@') && val.includes('.')) ||
    'Почта: должны быть @ и точка',
]
const ageRules = [
  (val) =>
    (val !== null && val !== '' && val >= 18 && val <= 100) ||
    'Возраст: число от 18 до 100',
]

function onReset() {
  name.value = ''
  email.value = ''
  age.value = null
  agree.value = false
  submitted.value = null
  nextTick(() => formRef.value && formRef.value.resetValidation())
}

function onSubmit() {
  submitted.value = {
    name: name.value.trim(),
    email: email.value.trim(),
    age: age.value,
  }
}
</script>

<template>
  <q-page padding>
    <div class="page">
      <h1 class="text-h5 q-mt-none q-mb-md">Регистрация</h1>

      <q-card flat bordered>
        <q-card-section>
          <q-form
            ref="formRef"
            class="q-gutter-md"
            @submit="onSubmit"
            @reset="onReset"
          >
            <q-input
              v-model="name"
              label="Имя"
              outlined
              dense
              lazy-rules
              :rules="nameRules"
            />
            <q-input
              v-model="email"
              type="email"
              label="Почта"
              outlined
              dense
              lazy-rules
              :rules="emailRules"
            />
            <q-input
              v-model.number="age"
              type="number"
              label="Возраст"
              outlined
              dense
              lazy-rules
              :rules="ageRules"
            />

            <q-toggle v-model="agree" label="Согласен с условиями" />

            <div class="q-gutter-sm">
              <q-btn
                type="submit"
                color="primary"
                label="Отправить"
                :disable="!agree"
                no-caps
              />
              <q-btn type="reset" flat label="Очистить" no-caps />
            </div>
          </q-form>
        </q-card-section>
      </q-card>

      <q-banner
        v-if="submitted"
        rounded
        class="bg-positive text-white q-mt-md"
      >
        Регистрация успешна: {{ submitted.name }}, {{ submitted.email }},
        {{ submitted.age }}
      </q-banner>
    </div>
  </q-page>
</template>

<style scoped>
.page {
  max-width: 720px;
  margin: 0 auto;
}
</style>
