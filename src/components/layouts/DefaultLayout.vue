<script setup>
import NavbarSection from '@/components/menu/NavbarSection.vue'
import NavigationMenu from '@/components/menu/NavigationMenu.vue'
import { ref } from 'vue'

const showMenu = ref(false)

const openMenu = () => {
  showMenu.value = true
}
const closeMenu = () => {
  showMenu.value = false
}
</script>

<template>
  <div class="container">
    <NavbarSection @open-menu="openMenu" />

    <div
      class="menu-wrapper-overlay"
      @click="closeMenu"
      :style="{ 'pointer-events': showMenu ? 'all' : 'none' }"
    >
      <NavigationMenu :show-menu="showMenu" @close-menu="closeMenu" @click.stop />
    </div>
    <slot />
  </div>
</template>
<style scoped>
.container {
  display: contents;
}
.menu-wrapper-overlay {
  width: 100%;
  height: 100vh;
  position: fixed;
  top: 0;
  z-index: 100;
}
</style>
