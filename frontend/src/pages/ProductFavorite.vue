<script lang="ts" setup>
import { ProductStore } from '@/stores/product.store.ts'
import ProductItem from '@/components/ProductItem.vue'
import NothingWin from '@/components/nothing/NothingWin.vue'
import SuccessWin from '@/components/succesfull_window/SuccessWin.vue'

const productStore = ProductStore()
</script>

<template>
  <div v-if="productStore.isFavoriteProduct.length !== 0">
    <div class="container">
      <h1>Избранные товары</h1>
      <div class="cards">
        <ProductItem
          v-for="product in productStore.isFavoriteProduct"
          :key="product.id"
          :isFavorite="true"
          :product="product"
          @addToCart="productStore.addToCart(product.id)"
          @addToFavorite="productStore.addToFavorite(product.id)"
        />
      </div>
    </div>
    <SuccessWin :massage="productStore.message" :visible="productStore.visible" />
  </div>
  <div v-else>
    <NothingWin icon="heart" msg="Избранных товаров нет" />
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/card/card_styles' as *;
</style>
