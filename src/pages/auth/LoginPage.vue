<template>
  <q-page class="flex flex-center bg-gradient">
    <div class="login-container">
      <!-- Logo / Header -->
      <div class="text-center q-mb-lg">
        <q-avatar size="80px" class="bg-white q-mb-md">
          <q-icon name="local_gas_station" size="40px" color="primary" />
        </q-avatar>

        <div class="text-h4 text-primary text-weight-bold">GASCONTROL</div>
        <div class="text-subtitle2 text-grey-7">GESTIÓN DE OPERADORES</div>
      </div>

      <!-- Card -->
      <q-card class="q-pa-lg login-card">
        <!-- Usuario -->
        <div class="text-subtitle2 text-grey-8 q-mb-xs">USUARIO</div>
        <q-input filled v-model="usuario" placeholder="Ingrese su usuario" dense class="q-mb-md">
          <template v-slot:prepend>
            <q-icon name="person" />
          </template>
        </q-input>

        <!-- Contraseña -->
        <div class="text-subtitle2 text-grey-8 q-mb-xs">CONTRASEÑA</div>
        <q-input
          filled
          v-model="password"
          type="password"
          dense
          class="q-mb-sm"
          placeholder="Ingrese su contraseña"
        >
          <template v-slot:prepend>
            <q-icon name="lock" />
          </template>
        </q-input>

        <!-- Olvidé contraseña -->
        <div class="text-right q-mb-md">
          <q-btn flat dense label="Olvidé mi contraseña" color="primary" />
        </div>

        <!-- Botón -->
        <q-btn
          label="Iniciar Sesión"
          color="primary"
          class="full-width q-py-sm text-weight-bold"
          unelevated
          @click="login"
          :loading="loading"
        />
      </q-card>

      <!-- Footer -->
      <div class="text-center q-mt-lg text-grey-7">
        <div class="text-caption q-mt-md">
          V1.1.1 | © {{ fechaActual.getFullYear() }} NOVASOFTWARE
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { loginRequest } from 'src/services/auth.service';
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from 'src/store/auth.store';
const route = useRouter();
const auth = useAuthStore();
const fechaActual = new Date();
const usuario = ref('');
const password = ref('');
const loading = ref(false);

const login = async () => {
  try {
    loading.value = true;
    const res = await loginRequest(usuario.value, password.value);
    const { data } = res.data;
    auth.setAuth(data.id, data);
    loading.value = false;
    await route.replace('/home');
  } catch (e) {
    loading.value = false;
    alert('Error al iniciar sesión' + (e instanceof Error ? e.message : ''));
  }
};
</script>

<style scoped>
.bg-gradient {
  background: linear-gradient(to bottom, #e6eef5, #cfdbe6);
}

.login-container {
  width: 100%;
  max-width: 380px;
}

.login-card {
  border-radius: 16px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}
</style>
