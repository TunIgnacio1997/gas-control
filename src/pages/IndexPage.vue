<template>
  <q-page class="bg-page q-pa-md">
    <!-- HEADER -->
    <div class="row items-center justify-between q-mb-md">
      <div class="row items-center q-gutter-sm">
        <div class="text-h6 text-primary text-weight-bold">GASCONTROL</div>
      </div>

      <q-avatar>
        <img :src="avatar" />
      </q-avatar>
    </div>

    <!-- BIENVENIDA -->
    <div class="q-mb-md">
      <div class="text-caption text-grey-7">PANEL DE OPERADOR</div>

      <div class="text-h4 text-primary text-weight-bold">Bienvenido, {{ nameUser }}</div>
    </div>

    <!-- ESTADO ACTUAL -->
    <div class="row items-center justify-between q-mb-sm">
      <div class="text-caption text-grey-7">ESTADO ACTUAL</div>
    </div>

    <q-card class="q-pa-md status-card q-mb-md" v-if="solicitudActual">
      <!-- Header -->
      <div class="row items-center justify-between">
        <div class="row items-center q-gutter-sm">
          <q-icon name="event" color="primary" />
          <div class="text-subtitle1 text-weight-bold">Solicitud #{{ solicitudActual?.folio }}</div>
        </div>
      </div>

      <!-- Info -->
      <div class="row q-mt-md">
        <div class="col col-6">
          <div class="text-caption text-grey-6">UNIDAD</div>
          <div class="text-weight-bold">{{ solicitudActual?.unidad.id_unidad }}</div>
        </div>

        <div class="col col-6">
          <div class="text-caption text-grey-6">RUTA</div>
          <div class="text-weight-bold">
            {{ solicitudActual?.rutas.map((r) => r.desc_ruta).join(', ') }}
          </div>
        </div>
        <div class="col col-6">
          <div class="text-caption text-grey-6">ESTATUS</div>
          <q-badge
            :color="solicitudActual?.estatus.clave === 'AUTORIZADA' ? 'positive' : 'orange'"
            class="q-mt-xs"
          >
            {{ solicitudActual?.estatus.descripcion }}
          </q-badge>
        </div>
      </div>

      <!-- Progreso -->
      <div class="q-mt-md">
        <div class="text-caption text-grey-6">PROGRESO DE APROBACIÓN</div>

        <q-linear-progress :value="getProgreso()" color="primary" class="q-mt-xs" />
      </div>

      <!-- Supervisor -->
      <div class="row items-center justify-between q-mt-md">
        <div class="row items-center q-gutter-sm">
          <q-avatar size="40px">
            <img :src="avatar" />
          </q-avatar>

          <div>
            <div class="text-caption text-grey-6">SUPERVISOR ASIGNADO</div>
            <div class="text-weight-bold">{{ solicitudActual?.creador.nombre }}</div>
          </div>
        </div>

        <q-icon name="chat" />
      </div>
    </q-card>

    <!-- STATS -->
    <div class="row q-col-gutter-md">
      <div class="col-6">
        <q-card class="q-pa-md stat-card">
          <q-icon name="local_gas_station" color="primary" size="34" />
          <div class="text-h5 text-weight-bold q-mt-sm">
            {{ resumenOperador?.litros_total || 0 }}
          </div>
          <div class="text-caption text-grey-7">LTS MES</div>
        </q-card>
      </div>

      <div class="col-6">
        <q-card class="q-pa-md stat-card">
          <q-icon name="verified" color="orange" size="34" />
          <div class="text-h5 text-weight-bold q-mt-sm">
            {{ resumenOperador?.solicitudes_total || 0 }}
          </div>
          <div class="text-caption text-grey-7">COMPLETADAS</div>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useQuasar } from 'quasar';
import { api } from 'src/boot/axios';
import type { ResumenOperador, Solicitud } from 'src/types/solicitud';
import avatar from 'src/assets/avatar.jpg';

const $q = useQuasar();
// luego conectas datos reales
const user = JSON.parse(localStorage.getItem('user') || '{}');
const nameUser = user.nombre || 'Usuario';
const solicitudActual = ref<Solicitud | null>(null);
const resumenOperador = ref<ResumenOperador | null>(null);
const getLastSolicitud = async () => {
  try {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const res = await api.get('/diesel/solicitudes/' + user.id + '/last-solicitud');
    solicitudActual.value = res.data;
  } catch {
    $q.notify({
      type: 'negative',
      message: 'Error al cargar datos',
    });
  }
};

const getResumenOperador = async () => {
  try {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const month = new Date().getMonth() + 1;
    const year = new Date().getFullYear();
    const res = await api.get('/diesel/operador/' + user.id + '/resumen', {
      params: { mes: year + '-' + month, year },
    });
    // aquí podrías guardar el resumen en un estado para mostrarlo
    resumenOperador.value = res.data;
    console.log('Resumen operador:', resumenOperador.value);
  } catch {
    $q.notify({
      type: 'negative',
      message: 'Error al cargar datos',
    });
  }
};

const getProgreso = () => {
  if (!solicitudActual.value) return 0;
  switch (solicitudActual.value?.estatus.clave) {
    case 'CREADA':
      return 0.25;
    case 'LISTA_PARA_CALCULO':
      return 0.5;
    case 'CALCULADA':
      return 0.8;
    case 'AUTORIZADA':
      return 1;
    default:
      return 0.1;
  }
};

void getLastSolicitud();
void getResumenOperador();
</script>

<style scoped>
.bg-page {
  background: linear-gradient(to bottom, #e6eef5, #cfdbe6);
  min-height: 100vh;
}

/* Card principal */
.main-card {
  border-radius: 20px;
  background: linear-gradient(to bottom right, #dbe7f3, #cfdbe6);
}

/* Card estado */
.status-card {
  border-radius: 16px;
}

/* Stats */
.stat-card {
  border-radius: 16px;
  text-align: center;
}

/* Footer */
.footer {
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
}
</style>
