<script lang="ts" setup>
import { ProductStore } from '@/stores/product.store.ts'

const productStore = ProductStore()
</script>

<template>
  <div class="search">
    <input v-model="productStore.searchProducts" placeholder="Поиск.." type="search" />
  </div>
</template>

<style lang="scss" scoped>
.search {
  display: flex;
  align-items: center;

  input {
    outline: none;
    margin-top: 16px;
    border: #bba78e 3px solid;
    border-radius: 15px;
    padding: 10px;
    background-color: transparent;
    width: 300px;
  }
}
</style>
