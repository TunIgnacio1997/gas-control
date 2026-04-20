<template>
  <q-layout view="lHh Lpr lFf">
    <q-page-container class="bg-auth">
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
// No necesitas lógica aquí (por ahora)
</script>

<style scoped>
.bg-auth {
  min-height: 100vh;
  background: linear-gradient(to bottom, #e6eef5, #cfdbe6);
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
