<script setup>
import IconButton from '../reusable/IconButton.vue'
import MenuIcon from '../icons/MenuIcon.vue'

const emit = defineEmits(['open-menu'])

const openMenuEmit = () => {
  emit('open-menu')
}
</script>

<template>
  <div class="navbar-container">
    <IconButton @click="openMenuEmit" class="icon"><MenuIcon /></IconButton>
  </div>
</template>
<style scoped>
.navbar-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 46px;
  position: fixed;
  top: 0;
  padding: 0 15px;
}
.icon {
  position: absolute;
  left: 15px;
  cursor: pointer;
}
.brain-image {
  margin-right: 16px;
}
.yellow-inscription {
  font-family: Yeseva One;
  font-size: 12px;
  line-height: 13.86px;
  letter-spacing: 0.05em;
  text-align: left;
  text-transform: uppercase;
  color: #ffc700;
}
</style>
