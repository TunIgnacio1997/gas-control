<template>
  <q-layout view="lHh Lpr lFf">
    <!-- CONTENIDO -->
    <q-page-container>
      <router-view />
    </q-page-container>

    <!-- BOTTOM MENU -->
    <q-footer class="bg-white footer shadow-top">
      <q-tabs
        v-model="tab"
        align="justify"
        indicator-color="primary"
        active-color="primary"
        class="text-grey-7"
      >
        <q-tab name="home" icon="home" label="Inicio" @click="goTo('/home')" />

        <!--q-tab name="history" icon="history" label="Historial" @click="goTo('/app/history')" / -->

        <q-tab
          name="solicitudes"
          icon="notifications"
          label="Solicitudes"
          @click="goTo('/solicitudes')"
        />

        <q-tab name="profile" icon="person" label="Perfil" @click="goTo('/profile')" />
      </q-tabs>
    </q-footer>
  </q-layout>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();

const tab = ref('home');

// sincroniza tab con ruta actual
watch(
  () => route.path,
  (newPath) => {
    if (newPath.includes('home')) tab.value = 'home';
    else if (newPath.includes('history')) tab.value = 'history';
    else if (newPath.includes('solicitudes')) tab.value = 'solicitudes';
    else if (newPath.includes('profile')) tab.value = 'profile';
  },
  { immediate: true },
);

const goTo = async (path: string) => {
  await router.replace(path);
  console.log('Navegando a:', path);
};
</script>

<style scoped>
.footer {
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
}
</style>
