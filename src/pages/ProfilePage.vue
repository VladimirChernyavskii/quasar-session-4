<script setup>
import { ref, computed } from 'vue'

const subscribed = ref(false)

const subscribeLabel = computed(() =>
  subscribed.value ? 'Вы подписаны' : 'Подписаться'
)
const subscribeColor = computed(() =>
  subscribed.value ? 'positive' : 'primary'
)
const subscribeIcon = computed(() =>
  subscribed.value ? 'check' : 'person_add'
)

function toggleSubscribe() {
  subscribed.value = !subscribed.value
}
</script>

<template>
  <q-page padding>
    <div class="page">
      <h1 class="text-h5 q-mt-none q-mb-md">Профиль</h1>

      <q-card flat bordered style="max-width: 360px">
        <q-card-section>
          <div class="text-h6">Анна Иванова</div>
          <div class="text-subtitle2 text-grey-7">Веб-программирование</div>
        </q-card-section>

        <q-card-section>
          <q-badge color="primary" label="Vue" class="q-mr-sm" />
          <q-badge color="secondary" label="Quasar" class="q-mr-sm" />
          <q-badge color="accent" label="JavaScript" />
        </q-card-section>

        <q-separator />

        <q-card-actions>
          <q-btn
            :color="subscribeColor"
            :label="subscribeLabel"
            :icon="subscribeIcon"
            no-caps
            @click="toggleSubscribe"
          />
          <q-btn flat color="primary" label="Написать" no-caps />
        </q-card-actions>
      </q-card>
    </div>
  </q-page>
</template>

<style scoped>
.page {
  max-width: 720px;
  margin: 0 auto;
}
</style>
