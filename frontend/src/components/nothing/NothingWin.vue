<script setup lang="ts">
const props = defineProps<{
  msg: string
  icon: string
}>()
</script>

<template>
  <div class="container__length">
    <div class="length__0">
      <vue-feather class="icon" :type="props.icon" stroke="#bba78e"></vue-feather>
      <div class="length__inner">
        <div class="length__text">
          {{ props.msg }}
        </div>
        <div class="length__btn">
          <router-link to="/home">
            <button class="btn">Вперед за покупками!</button>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/nothing/nothing__styles' as *;
</style>
