<script lang="ts" setup></script>

<template>
  <router-link to="/login">
    <button>Войти</button>
  </router-link>
  <router-link to="/registration">
    <button>Регистрация</button>
  </router-link>
</template>

<style lang="scss" scoped>
@use '@/assets/auth-button/auth-button' as *;
</style>
