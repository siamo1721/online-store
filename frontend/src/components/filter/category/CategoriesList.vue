<script lang="ts" setup>
import FilterCategories from '@/components/filter/category/FilterCategories.vue'
import { ProductStore } from '@/stores/product.store.ts'
import { onMounted } from 'vue'

const productStore = ProductStore()
onMounted(() => {
  productStore.getCategories()
})
</script>

<template>
  <select
    v-model="productStore.categoryId"
    class="select__category"
    @change="productStore.changeCategory"
  >
    <option disabled value="">Выберите одну из категорий</option>
    <option :value="0">Все</option>
    <FilterCategories
      v-for="category in productStore.categories"
      :key="category.id"
      :categories="category"
    />
  </select>
</template>

<style lang="scss" scoped>
.select__category {
  outline: none;
  margin-top: 16px;
  border: #bba78e 3px solid;
  border-radius: 15px;
  padding: 7px;
  background-color: transparent;
  -webkit-appearance: none;
  width: 300px;
}

.select__category option {
  background-color: white;
  color: black;
  padding: 5px;
}
</style>
