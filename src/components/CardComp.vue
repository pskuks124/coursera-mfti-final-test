<script setup>
import { useCardStore } from '@/stores/card-store'

const cardStore = useCardStore()
defineProps({ index: Number })

const flippedStyle = (index) => (cardStore.emojis[index].flipped ? 'is-flipped' : '')
</script>

<template>
  <div class="card-container" @click.stop="cardStore.handleClick(index)" role="button">
    <div class="card" :class="flippedStyle(index)">
      <div class="face front"></div>
      <div class="face back" :style="{ backgroundColor: cardStore.emojis[index].background }">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.card-container {
  width: 120px;
  height: 120px;
  margin: 12.5px;
  perspective: 600px;
  cursor: pointer;
  transform-origin: center;
  user-select: none;
}
.card {
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
  box-shadow: 1px 1px 5px rgba(0, 0, 0, 0.5);
  transition: transform 0.2s linear;
  border-radius: 9px;
}
.card.is-flipped {
  transform: rotateY(0.5turn);
}
.face {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 9px;
}

.front {
  background-image: radial-gradient(circle at bottom left, #22ab93, #19689d);
  border: 5px solid #fff;
}

.back {
  transform: rotateY(0.5turn);
  font-size: 75px;
}
</style>
