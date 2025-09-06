<script lang="ts" setup>
import { AuthStore } from '@/stores/auth.store.ts'
import AuthButton from '@/components/auth_button/AuthButton.vue'
import ProfileList from '@/components/profile_list/ProfileList.vue';

const authStore = AuthStore()

</script>

<template>
  <header>
    <div class="header__top">
      <div class="container">
        <div class="header__items">
          <div class="header__logo">
            <router-link to="/home">
              <img alt="logo" src="../assets/img/logo.svg" />
            </router-link>
          </div>
          <div v-if="authStore.isAuthenticated === true" class="header__inner__left">
            <div class="header__cart">
              <router-link to="/favorite">
                <vue-feather stroke="white" type="heart"></vue-feather>
              </router-link>
            </div>
            <div class="header__favorite">
              <router-link to="/cart">
                <vue-feather stroke="white" type="shopping-cart"></vue-feather>
              </router-link>
            </div>
            <div class="header__user" @click="authStore.toggleUserMenu">
              <div class="header__user-icon" >
                <vue-feather stroke="white" type="user" />
              </div>
                <ProfileList v-if="authStore.showUserMenu"/>
            </div>
          </div>
          <div v-else class="button-left">
            <AuthButton />
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<style lang="scss" scoped>
@use '@/assets/auth-button/auth-button' as *;
@use '@/assets/header/header-styles' as *;

</style>
