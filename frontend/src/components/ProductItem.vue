<script setup lang="ts">
import type {ProductType} from '@/components/types/ProductType.ts'
import ProductActions from "@/components/product_actions/ProductActions.vue"

const props = defineProps<{
  product: ProductType
  isFavorite: boolean
}>()
const emit = defineEmits<{
  addToFavorite: [id: number]
  addToCart: [id: number]
}>()
const addToFavorite = () => {
  emit('addToFavorite', props.product.id)
}
const addToCart = () => {
  emit('addToCart', props.product.id)
}
</script>

<template>
  <div class="card">
    <div class="card__inner">
      <router-link :to="`/info/${props.product.id}`">
        <div class="card__head_info">
          <img :src="props.product.image" alt=""/>
          <div class="card__title">
            {{ props.product.title }}
          </div>
        </div>
      </router-link>
      <div class="card__foot_info">
        <div class="card__price">
          {{ props.product.price }} $
        </div>
        <div class="card__rate">
          {{ props.product.rating.rate }}
          <vue-feather
            class="icon__star"
            type="star"
            stroke="#FFD700"
            fill="#FFD700"
          />
        </div>
      </div>
      <ProductActions
        @handleAddToFavorite="addToFavorite"
        @handleAddToCart="addToCart"
        :is-favorite="props.isFavorite"
        :product="product"
      />
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/card/card_styles' as *;
</style>
