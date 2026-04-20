<template>
  <q-page class="bg-grey-2 q-pa-md">
    <!-- HEADER -->
    <div class="row items-center justify-between q-mb-md">
      <div class="text-h6 text-primary text-weight-bold">MIS SOLICITUDES</div>

      <q-btn icon="refresh" flat round @click="getSolicitudes" />
    </div>

    <!-- LOADING -->
    <q-inner-loading :showing="loading" />

    <!-- LISTA -->
    <div v-if="solicitudes.length">
      <q-card v-for="item in solicitudes" :key="item.id" class="q-mb-md solicitud-card shadow-100">
        <q-card-section class="row items-center justify-between">
          <!-- INFO -->
          <div>
            <div class="text-subtitle1 text-weight-bold">
              {{ item.folio }}
            </div>

            <div class="text-caption text-grey-7">
              {{ item.rutas.map((r) => r.desc_ruta).join(', ') }}
            </div>
            <div class="text-caption text-grey-6 q-mt-xs">Unidad - {{ item.unidad.id_unidad }}</div>
            <div class="text-caption text-grey-6 q-mt-xs">
              {{ parseDate(item.fecha_solicitud) }}
            </div>
          </div>

          <!-- STATUS -->
          <div class="text-right">
            <q-badge :color="getStatusColor(item.estatus.clave)" class="q-mb-sm">
              {{ item.estatus.descripcion }}
            </q-badge>
          </div>
          <div class="full-width">
            <q-btn
              label="Ver"
              color="primary"
              outline
              @click="goDetail(item.id)"
              class="full-width"
            />
          </div>
        </q-card-section>
      </q-card>
    </div>

    <!-- EMPTY -->
    <div v-else class="text-center q-mt-xl text-grey">
      <q-icon name="inbox" size="50px" />
      <div class="q-mt-sm">No tienes solicitudes</div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { api } from 'boot/axios';
import type { Solicitud } from 'src/types/solicitud';

const router = useRouter();

const loading = ref(false);

const solicitudes = ref<Solicitud[]>([]);

// obtener datos
const getSolicitudes = async () => {
  try {
    loading.value = true;
    const operador = JSON.parse(localStorage.getItem('user') || '{}');
    const res = await api.get(`/diesel/solicitudes/${operador.id}/solicitudes`);

    solicitudes.value = res.data;
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
};

// color por estado
const getStatusColor = (estado: string) => {
  switch (estado) {
    case 'CREADA':
      return 'primary';
    case 'LISTA_PARA_CALCULO':
      return 'orange';
    case 'AUTORIZADA':
      return 'positive';
    case 'CANCELADA':
      return 'negative';
    default:
      return 'warning';
  }
};

const parseDate = (dateStr: string) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
};

// ir a detalle
const goDetail = async (id: number) => {
  await router.push(`/solicitud/${id}`);
};

void getSolicitudes();
</script>

<style scoped>
.solicitud-card {
  border-radius: 16px;
  transition: 0.2s;
}

.solicitud-card:hover {
  transform: scale(1.02);
}
</style>
