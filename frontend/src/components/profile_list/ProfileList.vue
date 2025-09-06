<script setup lang="ts"></script>

<template>
    <div class="user-dropdown">
      <router-link to="/profile" class="user-dropdown__item">Мой профиль</router-link>
      <router-link to="/orders" class="user-dropdown__item">Мои заказы</router-link>
      <div class="user-dropdown__item">Выход</div>
    </div>
</template>

<style scoped lang="scss">
.user-dropdown {
  position: absolute;
  right: 130px;
  background-color: white;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  margin-top: 10px;
  min-width: 160px;
  display: flex;
  flex-direction: column;
  padding: 10px 0;

  &__item {
    padding: 10px 20px;
    cursor: pointer;
    color: black;
    text-decoration: none;

    &:hover {
      background-color: #f5f5f5;
    }
  }
}
</style>
