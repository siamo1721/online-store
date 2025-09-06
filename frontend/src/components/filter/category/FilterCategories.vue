<script lang="ts" setup>
import type { CategoryType } from '@/components/types/CategoryType.ts'

const props = defineProps<{
  categories: CategoryType
}>()
</script>
<template>
  <option :value="props.categories.id">{{ props.categories.name }}</option>
</template>

<style lang="scss" scoped></style>
