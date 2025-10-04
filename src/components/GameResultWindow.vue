<script setup>
import { useCardStore } from '@/stores/card-store'

const cardStore = useCardStore()
</script>

<template>
  <div class="overlay">
    <div class="floating-window" @click.stop>
      <div class="inscription">{{ cardStore.victory ? 'Win' : 'Lose' }}</div>
      <div class="play-again-button" role="button" @click="cardStore.newGame">
        <div class="button-inscription">
          {{ cardStore.victory ? 'Play Again' : 'Try Again' }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  position: fixed;
  top: 0;
  z-index: 1000;
}
.floating-window {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: Arial;
  min-width: 350px;
  min-height: 190px;
  background-color: #fff;
  color: #434344;
}
.inscription {
  font-size: 48px;
  font-weight: 550;
  margin: 30px 0 40px;
}
.play-again-button {
  display: flex;
  align-items: center;
  background-image: radial-gradient(circle at top right, #22ab93, #19689d);
  height: 40px;
  box-shadow: 1px 1px 1px #000;
  margin: 0 0 30px;
  padding: 0 30px;
  border-radius: 9px;
  cursor: pointer;
}
.play-again-button:active {
  box-shadow: 2px 1px 8px #000;
}
.button-inscription {
  font-size: 20px;
  color: #fff;
}
</style>
