<script setup>
import DefaultLayout from './components/layouts/DefaultLayout.vue'
import FieldComp from './components/FieldComp.vue'
import TimerComp from './components/TimerComp.vue'
import GameResultWindow from './components/GameResultWindow.vue'
import { useCardStore } from './stores/card-store'

const cardStore = useCardStore()
</script>

<template>
  <DefaultLayout>
    <h1 class="heading">Memoji</h1>
    <GameResultWindow v-if="cardStore.victory || cardStore.defeat" />
    <FieldComp />
    <TimerComp />
  </DefaultLayout>
</template>

<style scoped>
.heading {
  line-height: 47px;
  font-family: Arial;
  font-size: 48px;
  margin: 47px;
  font-weight: 550;
  color: #434344;
}
</style>
