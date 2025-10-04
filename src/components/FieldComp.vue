<script setup>
import CardComp from './CardComp.vue'
import { computed } from 'vue'
import { useCardStore } from '@/stores/card-store'

const cardStore = useCardStore()

const gridStyle = computed(() => {
  const columnsValue = `${100 / cardStore.columns}%`
  const rowValue = `${100 / cardStore.rows}%`

  return {
    gridTemplateColumns: `repeat(${cardStore.columns}, ${columnsValue})`,
    gridTemplateRows: `repeat(${cardStore.rows}, ${rowValue})`
  }
})
</script>

<template>
  <div class="field-container" :style="gridStyle">
    <CardComp v-for="emoji in cardStore.emojis" :key="emoji.key" :index="emoji.key">{{
      emoji.content
    }}</CardComp>
  </div>
</template>

<style scoped>
.field-container {
  display: grid;
}
</style>
