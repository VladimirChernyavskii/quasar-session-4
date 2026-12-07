<template>
  <q-page padding>
    <div class="page">
      <h1 class="text-h5 q-mt-none q-mb-md">Контакты</h1>

      <q-list bordered separator>
        <q-item>
          <q-item-section avatar>
            <q-icon name="email" color="primary" />
          </q-item-section>
          <q-item-section>
            <q-item-label>student@example.com</q-item-label>
            <q-item-label caption>Почта</q-item-label>
          </q-item-section>
        </q-item>

        <q-item>
          <q-item-section avatar>
            <q-icon name="call" color="primary" />
          </q-item-section>
          <q-item-section>
            <q-item-label>+7 999 123-45-67</q-item-label>
            <q-item-label caption>Телефон</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </div>
  </q-page>
</template>

<style scoped>
.page {
  max-width: 720px;
  margin: 0 auto;
}
</style>
