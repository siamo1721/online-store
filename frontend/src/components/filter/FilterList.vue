<script lang="ts" setup>
import CategoriesList from '@/components/filter/category/CategoriesList.vue'
import SearchField from '@/components/filter/search/SearchField.vue'
</script>

<template>
  <div class="container">
    <div class="filters">
      <SearchField />
      <CategoriesList />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.filters {
  display: flex;
  justify-content: space-between;
}

@media (max-width: 768px) {
  .filters {
    display: flex;
    flex-direction: column;
    align-items: self-start;

  }
}
</style>
