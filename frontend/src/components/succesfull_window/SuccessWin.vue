<script lang="ts" setup>
const props = defineProps<{
  visible: boolean
  massage: string
}>()
</script>

<template>
  <transition>
    <div v-if="visible" class="success__window">
      <div class="success__window__content">
        <h2>{{ props.massage }}</h2>
      </div>
    </div>
  </transition>
</template>

<style lang="scss" scoped>
.success__window {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  background-color: #28a745;
  color: white;
  padding: 14px 24px;
  border-radius: 8px;
  font-size: 16px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}
</style>
