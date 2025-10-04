import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useGameStore = defineStore('game-store', () => {
  const actualTimeLeft = ref(60)
  const defaultTimer = ref(60)
  let countdown = null
  const gameStarted = ref(false)

  const displayedTime = computed(
    () =>
      `${Math.floor(actualTimeLeft.value / 60)
        .toString()
        .padStart(2, '0')}:${(actualTimeLeft.value % 60).toString().padStart(2, '0')}`
  )

  return {
    actualTimeLeft,
    defaultTimer,
    countdown,
    gameStarted,
    displayedTime
  }
})
