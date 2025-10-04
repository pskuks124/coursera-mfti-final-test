<template>
  <Transition name="menu-slide">
    <slot />
  </Transition>
</template>

<style scoped>
.menu-slide-enter-active,
.menu-slide-leave-active {
  transition: transform 0.3s ease-in-out;
}

.menu-slide-enter-from,
.menu-slide-leave-to {
  transform: translateX(-100%);
}
</style>
