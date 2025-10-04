<script setup>
import { reactive } from 'vue'
import ClosingIcon from '../icons/ClosingIcon.vue'
import IconButton from '../reusable/IconButton.vue'
import MenuSlideTransition from '../transitions/MenuSlideTransition.vue'
import { useCardStore } from '@/stores/card-store'
import { useGameStore } from '@/stores/game-store'

const cardStore = useCardStore()
const gameStore = useGameStore()

const menuOptions = reactive({
  selectCount: [2, 3, 4],
  columns: [4, 5, 6, 7, 8],
  rows: [3, 4, 5, 6, 7, 8],
  timer: [
    { label: '0:30', value: 30 },
    { label: '1:00', value: 60 },
    { label: '1:30', value: 90 },
    { label: '2:00', value: 120 },
    { label: '3:00', value: 180 }
  ]
})

const selectClass = (num, param) => (param === num ? 'selected' : '')

const disable = () => {
  const setSize = (selected.columns * selected.rows) / selected.selectCount
  return Math.floor(setSize) !== setSize || setSize > 23
}

const selected = reactive({
  columns: cardStore.columns,
  rows: cardStore.rows,
  selectCount: cardStore.selectCount,

  setColumns(num) {
    selected.columns = num
  },
  setRows(num) {
    selected.rows = num
  },
  setSelectCount(num) {
    selected.selectCount = num
  },
  setTimer(num) {
    gameStore.defaultTimer = num
  },
  reloadSettings() {
    cardStore.columns = selected.columns
    cardStore.rows = selected.rows
    cardStore.selectCount = selected.selectCount
    gameStore.actualTimeLeft = gameStore.defaultTimer
    clearInterval(gameStore.countdown)
    cardStore.newGame()
  }
})

defineProps({
  showMenu: Boolean
})
const emit = defineEmits(['close-menu'])

const closeMenuEmit = () => {
  emit('close-menu')
}
</script>

<template>
  <MenuSlideTransition>
    <div v-if="showMenu" class="collapsible-menu-container">
      <IconButton class="closing-button" @click="closeMenuEmit"><ClosingIcon /></IconButton>
      <div class="menu-option">
        <div class="option-label">Select Count</div>
        <div class="option-buttons-container">
          <button
            v-for="count of menuOptions.selectCount"
            :key="count"
            class="option-button"
            :class="selectClass(count, selected.selectCount)"
            @click="selected.setSelectCount(count)"
          >
            <span>{{ count }}</span>
          </button>
        </div>
      </div>
      <div class="menu-option">
        <div class="option-label">Columns</div>
        <div class="option-buttons-container">
          <button
            v-for="column of menuOptions.columns"
            :key="column"
            class="option-button"
            :class="selectClass(column, selected.columns)"
            @click="selected.setColumns(column)"
          >
            <span>{{ column }}</span>
          </button>
        </div>
      </div>
      <div class="menu-option">
        <div class="option-label">Rows</div>
        <div class="option-buttons-container">
          <button
            v-for="row of menuOptions.rows"
            :key="row"
            class="option-button"
            :class="selectClass(row, selected.rows)"
            @click="selected.setRows(row)"
          >
            <span>{{ row }}</span>
          </button>
        </div>
      </div>
      <div class="menu-option">
        <div class="option-label">Timer</div>
        <div class="option-buttons-container">
          <button
            v-for="timer of menuOptions.timer"
            :key="timer.value"
            class="option-button"
            :class="selectClass(timer.value, gameStore.defaultTimer)"
            @click="selected.setTimer(timer.value)"
          >
            <span>{{ timer.label }}</span>
          </button>
        </div>
      </div>
      <div v-if="disable()" class="error-message">
        Please choose different field dimensions for the current select count
      </div>
      <div class="reload-settings-button-container">
        <button
          class="reload-settings-button"
          @click="selected.reloadSettings()"
          :disabled="disable()"
        >
          <span>Reload Settings</span>
        </button>
      </div>
    </div>
  </MenuSlideTransition>
</template>
<style scoped>
.collapsible-menu-container {
  position: fixed;
  top: 0;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 400px;
  height: 100vh;
  background-color: #fff;
}
.closing-button {
  align-self: flex-end;
  padding: 18px 13px;
  cursor: pointer;
}
.menu-option {
  display: flex;
  flex-direction: column;

  padding: 25px;
}
.option-label {
  margin: 0 40px 10px;
}
.option-buttons-container {
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
}
.option-button {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 40px;
  height: 40px;
  background-color: #19689d;
  color: #fff;
}
.selected {
  background-color: #22ab93;
  color: #434344;
}
.error-message {
  color: #f44336;
}
.reload-settings-button-container {
  display: flex;
  justify-content: center;
  width: 100%;
  height: 50px;
}
.reload-settings-button {
  width: 40%;
  background-color: #22ab93;
}
[disabled] {
  background-color: grey;
}
</style>
