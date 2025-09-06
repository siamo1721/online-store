<script lang="ts" setup>
import { ProductStore } from '@/stores/product.store.ts'
import CartItem from '@/components/CartItem.vue'
import NothingWin from '@/components/nothing/NothingWin.vue'

const productStore = ProductStore()
</script>
<template>
  <div v-if="productStore.cart.length !== 0" class="container">
    <h1>Корзина товаров</h1>
    <div class="section-cart">
      <header class="cart-header">
        <span></span>
        <span class="cart-header__title">Наименование</span>
        <span class="cart-header__cost">Стоимость</span>
      </header>
      <CartItem
        v-for="product in productStore.isCartProduct"
        :key="product.id"
        :product="product"
        @removeFromCart="productStore.removeFromCart"
      />
    </div>
  </div>
  <div v-else>
    <NothingWin icon="shopping-cart" msg="Корзина пуста!" />
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/cart/cart_styles' as *;
</style>
