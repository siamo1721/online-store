<script lang="ts" setup>
import type { ProductType } from '@/components/types/ProductType.ts'
import { AuthStore } from '@/stores/auth.store.ts'
import { ProductStore } from '@/stores/product.store.ts'

const authStore = AuthStore()
const productStore = ProductStore()
const props = defineProps<{
  product: ProductType
  isFavorite: boolean
}>()
const emit = defineEmits<{
  handleAddToFavorite: [id: number]
  handleAddToCart: [id: number]
}>()
const handleAddToFavorite = () => {
  if (authStore.isAuthenticated) {
    emit('handleAddToFavorite', props.product.id)
  }
  productStore.successWin('Пожалуйста, сначала авторизуйтесь')
}

const handleAddToCart = () => {
  if (authStore.isAuthenticated) {
    emit('handleAddToCart', props.product.id)
  }
  productStore.successWin('Пожалуйста, сначала авторизуйтесь')
}
</script>

<template>
  <div class="card__actions">
    <button class="cart__button" @click="handleAddToCart">
      <vue-feather class="cart__icon" stroke="#fff" type="shopping-cart" />
      В корзину
    </button>
    <div class="button" @click="handleAddToFavorite">
      <vue-feather
        :fill="props.isFavorite ? 'red' : '#fff'"
        :stroke="props.isFavorite ? 'red' : '#bba78e'"
        class="heart__button"
        type="heart"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/button-icon/button-icon' as *;
@use '@/assets/card/card_styles' as *;
</style>
