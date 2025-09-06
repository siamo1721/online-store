<script setup lang="ts">
import type {ProductType} from '@/components/types/ProductType'

const props = defineProps<{
  product: ProductType
}>()
const emit = defineEmits<{
  removeFromCart: [id: number]
}>()

const removeFromCart = () => {
  emit('removeFromCart', props.product.id)
}
</script>

<template>
  <div class="container">
    <div class="product">
      <div class="product__img">
        <img :src="props.product.image" alt=""/>
      </div>
      <router-link :to="`/info/${props.product.id}`">
        <span class="product__title">{{ props.product.title }}</span>
      </router-link>
        <span class="product__price">{{ props.product.price }} $.</span>
      <div class="product__controls">
        <vue-feather @click="removeFromCart" class="button" type="trash" stroke="red"></vue-feather>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/cart/cart_styles' as *;
@use '@/assets/button-icon/button-icon' as *;
</style>
