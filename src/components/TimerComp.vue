<script setup>
import { useGameStore } from '@/stores/game-store'
import { useCardStore } from '@/stores/card-store'
import { onUnmounted, watch } from 'vue'

const gameStore = useGameStore()
const cardStore = useCardStore()

watch(
  () => gameStore.gameStarted,
  (started) => {
    if (started) {
      gameStore.countdown = setInterval(() => {
        gameStore.actualTimeLeft--
        if (cardStore.defeat || cardStore.victory) {
          clearInterval(gameStore.countdown)
          gameStore.gameStarted = false
        }
      }, 1000)
    } else if (gameStore.countdown) {
      clearInterval(gameStore.countdown)
    }
  }
)
onUnmounted(() => clearInterval(gameStore.countdown))
</script>

<template>
  <div class="timer-container">{{ gameStore.displayedTime }}</div>
</template>

<style scoped>
.timer-container {
  font-family: Arial;
  line-height: 36px;
  font-size: 32px;
  margin-top: 21.5px;
  font-weight: 550;
  color: #434344;
}
</style>
