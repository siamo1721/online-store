<script lang="ts" setup>
import { onMounted } from 'vue'
import { ProductStore } from '../stores/product.store.ts'
import ProductItem from '@/components/ProductItem.vue'
import Loader from '@/components/loader_for_page/Loader.vue'
import SuccessWin from '@/components/succesfull_window/SuccessWin.vue'
import FilterList from '@/components/filter/FilterList.vue'

const productStore = ProductStore()

onMounted(() => {
  productStore.loadProducts()
})
</script>

<template>
  <div class="container">
    <Loader v-if="productStore.isLoading"></Loader>
    <div v-else>
      <div class="sort">
        <FilterList />
      </div>
      <div class="cards">
        <div v-if="productStore.filterProducts.length === 0">
          <h1>Ничего не найдено</h1>
        </div>
        <ProductItem
          v-for="product in productStore.filterProducts"
          :key="product.id"
          :isFavorite="productStore.favorites.includes(product.id)"
          :product="product"
          @addToCart="productStore.addToCart"
          @addToFavorite="productStore.addToFavorite"
        />
        <SuccessWin :massage="productStore.message" :visible="productStore.visible" />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/card/card_styles' as *;
</style>
