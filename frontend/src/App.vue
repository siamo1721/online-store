<script lang="ts" setup>
import TheFooter from '@/components/TheFooter.vue'
import TheHeader from '@/components/TheHeader.vue'
import { onMounted } from 'vue'
import { AuthStore } from '@/stores/auth.store.ts'

const authStore = AuthStore()

onMounted(() => {
  authStore.refreshToken()
  authStore.checkAuth()
})
</script>

<template>
  <div class="app">
    <TheHeader />
    <main>
      <RouterView />
    </main>
    <TheFooter />
  </div>
</template>

<style lang="scss" scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

main {
  flex: 1;
}
</style>
