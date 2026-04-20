<template>
  <div class="q-pa-md">
    <!-- 🔹 Header -->
    <q-card class="q-mb-md shadow-3 rounded-borders">
      <q-card-section class="row items-center q-gutter-md">
        <q-avatar size="70px">
          <img :src="avatar" />
        </q-avatar>

        <div>
          <div class="text-h6">{{ operador.nombre }}</div>
          <div class="text-subtitle2 text-grey">
            {{ operador.usuario }}
          </div>
        </div>
      </q-card-section>
    </q-card>

    <!-- 🔹 Información -->
    <q-card class="q-mb-md shadow-2 rounded-borders">
      <q-card-section>
        <div class="text-subtitle1 q-mb-sm">Información</div>

        <div class="row q-col-gutter-md">
          <div class="col-12 col-md-6">
            <q-item>
              <q-item-section>
                <q-item-label caption>Correo</q-item-label>
                <q-item-label>{{ operador.correo }}</q-item-label>
              </q-item-section>
            </q-item>
          </div>

          <div class="col-12 col-md-6">
            <q-item>
              <q-item-section>
                <q-item-label caption>Teléfono</q-item-label>
                <q-item-label>{{ operador.telefono }}</q-item-label>
              </q-item-section>
            </q-item>
          </div>

          <div class="col-12">
            <q-item>
              <q-item-section>
                <q-item-label caption>Dirección</q-item-label>
                <q-item-label>{{ operador.direccion }}</q-item-label>
              </q-item-section>
            </q-item>
          </div>
        </div>
      </q-card-section>
    </q-card>

    <!-- 🔹 Acciones -->
    <div class="q-mb-md">
      <q-btn
        label="Cerrar sesión"
        color="negative"
        outline
        class="full-width"
        icon="logout"
        @click="cerrarSesion"
      />
    </div>

    <!-- 🔹 Evidencias -->
    <!--q-card class="shadow-2 rounded-borders">
      <q-card-section>
        <div class="text-subtitle1 q-mb-md">Evidencias</div>

        <div class="row q-col-gutter-md">
          <div v-for="ev in evidencias" :key="ev.id" class="col-6 col-sm-4 col-md-3">
            <q-img :src="ev.url" ratio="1" class="rounded-borders" />
          </div>
        </div>
      </q-card-section>
    </q-card -->
  </div>
</template>

<script setup lang="ts">
import { useQuasar } from 'quasar';
import avatar from 'src/assets/avatar.jpg';
const operador = JSON.parse(localStorage.getItem('user') || '{}');
const $q = useQuasar();
const cerrarSesion = () => {
  $q.dialog({
    title: 'Cerrar Sesión',
    message: '¿Estás seguro de que deseas salir?',
    cancel: true,
    persistent: true,
  }).onOk(() => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    // redirigir a login
    window.location.href = '/login';
  });
};
</script>
