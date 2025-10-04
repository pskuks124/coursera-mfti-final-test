import { defineStore } from 'pinia'
import { ref, reactive, computed } from 'vue'
import { createShuffledEmojiPairs } from '@/create-shuffled-emoji-pairs'
import { useGameStore } from '@/stores/game-store'

export const useCardStore = defineStore('card-store', () => {
  const gameStore = useGameStore()

  const columns = ref(4)
  const rows = ref(3)
  const selectCount = ref(2)
  const setSize = computed(() => (columns.value * rows.value) / selectCount.value)
  const emojis = reactive(createShuffledEmojiPairs(selectCount.value, setSize.value))
  const currentSelect = reactive([])
  const tempDisable = ref(false)

  const mismatch = computed(
    () => !currentSelect.every((emoji, _, array) => array[0].content === emoji.content)
  )
  const match = computed(
    () =>
      currentSelect.length === selectCount.value &&
      currentSelect.every((emoji, _, array) => array[0].content === emoji.content)
  )
  const victory = computed(() => emojis.every((emoji) => emoji.background === '#5AD66F'))
  const defeat = computed(() => gameStore.actualTimeLeft <= 0)

  function openCard(index) {
    emojis[index].flipped = true
    currentSelect.push(emojis[index])
  }
  function closeCard(index) {
    emojis[index].flipped = false
    currentSelect.splice(currentSelect.indexOf(emojis[index]), 1)
  }
  function closeAllCards() {
    currentSelect.map((emoji) => (emoji.flipped = false))
    whiteBckg()
    currentSelect.splice(0, selectCount.value)
  }
  function redBckg() {
    currentSelect.map((emoji) => (emoji.background = '#F44336'))
  }
  function greenBckg() {
    currentSelect.map((emoji) => (emoji.background = '#5AD66F'))
  }
  function whiteBckg() {
    currentSelect.map((emoji) => (emoji.background = '#fff'))
  }
  function handleClick(index) {
    if (tempDisable.value) return undefined
    tempDisable.value = true
    setTimeout(() => {
      tempDisable.value = false
    }, 200)
    if (!gameStore.gameStarted) gameStore.gameStarted = true
    if (mismatch.value) {
      closeAllCards()
    }
    if (!emojis[index].flipped) {
      openCard(index)
      if (mismatch.value) {
        redBckg()
      } else if (match.value) {
        greenBckg()
        currentSelect.splice(0, selectCount.value)
      }
    } else {
      if (emojis[index].background !== '#5AD66F') {
        closeCard(index)
      }
    }
  }
  function newGame() {
    emojis.splice(0, emojis.length, ...createShuffledEmojiPairs(selectCount.value, setSize.value))
    currentSelect.splice(0, selectCount.value)
    gameStore.actualTimeLeft = gameStore.defaultTimer
    gameStore.gameStarted = false
  }
  return {
    columns,
    rows,
    selectCount,
    emojis,
    tempDisable,
    victory,
    defeat,
    handleClick,
    newGame
  }
})
