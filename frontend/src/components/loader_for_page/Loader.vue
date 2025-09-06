<script setup lang="ts">
</script>

<template>
  <div class="loader__container">
    <vue-feather class="icon" type="loader" animation="spin" animation-speed="fast"></vue-feather>
  </div>
</template>

<style scoped lang="scss">
.loader__container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300px;

  .icon {
    height: 70px;
  }
}

</style>
