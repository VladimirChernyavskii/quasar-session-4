<script setup>
const courses = [
  { id: 1, title: 'Введение в Vue', category: 'Фреймворки' },
  { id: 2, title: 'Компоненты и слоты', category: 'Фреймворки' },
  { id: 3, title: 'Маршрутизация', category: 'Навигация' },
  { id: 4, title: 'Введение в Quasar', category: 'Интерфейс' },
  { id: 5, title: 'Формы и проверка', category: 'Интерфейс' },
  { id: 6, title: 'Адаптивная сетка', category: 'Вёрстка' },
]
</script>

<template>
  <q-page padding>
    <h1 class="text-h5 q-mt-none q-mb-md">Курсы ({{ courses.length }})</h1>

    <div class="row q-col-gutter-md">
      <div
        v-for="course in courses"
        :key="course.id"
        class="col-12 col-sm-6 col-md-4"
      >
        <q-card flat bordered>
          <q-card-section>
            <div class="text-h6">{{ course.title }}</div>
            <div class="text-subtitle2 text-grey-7">{{ course.category }}</div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>
