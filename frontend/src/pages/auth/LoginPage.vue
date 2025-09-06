<script lang="ts" setup>
import { AuthStore } from '@/stores/auth.store.ts'
import SuccessWin from '@/components/succesfull_window/SuccessWin.vue'
import { ProductStore } from '@/stores/product.store.ts'

const authStore = AuthStore()
const productStore = ProductStore()
const loginForm = async () => {
  await authStore.login(authStore.email, authStore.password)
}
</script>

<template>
  <div class="container">
    <form @submit.prevent="loginForm">
      <h1>Вход</h1>
      <input v-model="authStore.email" placeholder="Введите ваш email" type="email" />
      <input v-model="authStore.password" placeholder="Введите ваш пароль" type="password" />
      <button type="submit">Войти</button>
    </form>
    <SuccessWin :massage="productStore.message" :visible="productStore.visible" />
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/form/form-styles' as *;
</style>
