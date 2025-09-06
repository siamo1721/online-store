<script lang="ts" setup>
import type { ProductType } from '@/components/types/ProductType.ts'
import { onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ProductStore } from '@/stores/product.store.ts'
import Loader from '@/components/loader_for_page/Loader.vue'
import ProductActions from '@/components/product_actions/ProductActions.vue'
import SuccessWin from '@/components/succesfull_window/SuccessWin.vue'
import ProductItem from '@/components/ProductItem.vue'

const productStore = ProductStore()

const route = useRoute()
const product = ref<ProductType>()

const handleAddToFavorite = (id: number) => {
  productStore.addToFavorite(id)
}
const handleAddToCart = (id: number) => {
  productStore.addToCart(id)
}

onMounted(async () => {
  const id = Number(route.params.id)
  product.value = await productStore.getProduct(id)
  if (product.value) {
    await productStore.getProductByCategory(product.value.category.id)
  }
  watch(
    () => route.params.id,
    async (newId) => {
      const id = Number(newId)
      product.value = await productStore.getProduct(id)
    },
  )
})
</script>

<template>
  <div class="container">
    <Loader v-if="productStore.isLoading"></Loader>
    <div v-else-if="product">
      <div class="info">
        <div class="img">
          <img :src="product.image" alt="img" />
        </div>
        <div class="info__text">
          <div class="info__title">
            <h1>{{ product.title }}</h1>
          </div>
          <div class="info__description">
            <p>{{ product.description }}</p>
          </div>
          <div class="info__rate">
            <div class="rate__text">Рейтинг</div>
            <div class="info__count__rate">
              <div class="rate__stars">
                <span>{{ product.rating.rate }}</span>
                <vue-feather class="icon__star" fill="#FFD700" stroke="#FFD700" type="star" />
              </div>
              <div class="rate__count">{{ product.rating.count }} оценок</div>
            </div>
          </div>
          <div class="cart__btn">
            <ProductActions
              v-if="product"
              :is-favorite="productStore.isProductFavorite(product.id)"
              :product="product"
              @handleAddToCart="handleAddToCart"
              @handleAddToFavorite="handleAddToFavorite"
            />
          </div>
        </div>
      </div>
      <h1>Смотрите также</h1>
      <div class="cards">
        <ProductItem
          v-for="product in productStore.productsInCategory"
          :key="product.id"
          :isFavorite="productStore.favorites.includes(product.id)"
          :product="product"
          @addToCart="productStore.addToCart"
          @addToFavorite="productStore.addToFavorite"
        />
      </div>
      <SuccessWin :massage="productStore.message" :visible="productStore.visible" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/product-info/product-info' as *;
@use '@/assets/card/card_styles' as *;
</style>
