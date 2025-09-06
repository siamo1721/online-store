<script lang="ts" setup>
import { AuthStore } from '@/stores/auth.store.ts'

const authStore = AuthStore()

const registerForm = async () => {
  await authStore.register(authStore.registerType)
}
</script>

<template>
  <div class="container">
    <form @submit.prevent="registerForm">
      <h1>Регистрация</h1>
      <input
        v-model="authStore.registerType.firstname"
        placeholder="Введите ваше имя"
        type="text"
      />
      <input
        v-model="authStore.registerType.lastname"
        placeholder="Введите вашу фамилию"
        type="text"
      />
      <input v-model="authStore.registerType.email" placeholder="Введите ваш email" type="email" />
      <input
        v-model="authStore.registerType.password"
        placeholder="Введите пароль"
        type="password"
      />
      <input
        v-model="authStore.registerType.password_confirmation"
        placeholder="Повторите пароль"
        type="password"
      />
      <button type="submit">Зарегистрироваться</button>
    </form>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/form/form-styles' as *;
</style>
