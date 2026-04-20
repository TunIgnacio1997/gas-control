<template>
  <q-page class="bg-page q-pa-md">
    <!-- HEADER -->
    <div class="row items-center justify-between q-mb-md">
      <div class="text-h6 text-primary text-weight-bold">GASCONTROL</div>
    </div>

    <!-- STEPPER -->
    <div class="row items-center justify-between q-mb-lg stepper">
      <div class="step active">
        <q-icon name="check" />
        <div>DATOS</div>
      </div>

      <div class="line active"></div>

      <div class="step active">
        <q-icon name="description" />
        <div>DOCUMENTOS</div>
      </div>

      <div :class="evidencias.length > 0 ? 'line active' : 'line'"></div>

      <div :class="evidencias.length > 0 ? 'step active' : 'step'">
        <q-icon name="send" />
        <div>ENVIAR</div>
      </div>
    </div>

    <!-- FORM -->
    <q-card class="q-pa-md form-card q-mb-md">
      <div class="section-title">INFORMACIÓN DE OPERACIÓN</div>

      <q-form @submit.prevent="onSubmit" class="q-gutter-md q-mt-md">
        <div>
          <div class="label">FECHA</div>
          <q-input filled v-model="form.fecha" readonly>
            <template v-slot:append>
              <q-icon name="event" />
            </template>
          </q-input>
        </div>

        <div>
          <div class="label">UNIDAD</div>
          <q-select
            filled
            v-model="form.unidad"
            :options="unidades"
            :rules="[(val) => !!val || 'Selecciona una unidad']"
            readonly
          />
        </div>

        <div>
          <div class="label">RUTA</div>
          <q-input
            filled
            v-model="form.ruta"
            placeholder="Origen - Destino"
            :rules="[(val) => !!val || 'Ingresa la ruta']"
            readonly
          >
            <template v-slot:append>
              <q-icon name="alt_route" />
            </template>
          </q-input>
        </div>
      </q-form>
    </q-card>

    <!-- DOCUMENTOS -->
    <q-card class="q-pa-md form-card q-mb-md" v-if="evidencias.length === 0">
      <div class="section-title orange">
        ADJUNTAR DOCUMENTOS
        <q-badge color="orange" class="q-ml-sm">OBLIGATORIO</q-badge>
      </div>

      <div class="row q-col-gutter-md q-mt-md">
        <div class="col-6" v-for="doc in documentos" :key="doc.key">
          <div class="doc-card" @click="selectFile(doc.key)">
            <q-icon :name="doc.icon" size="32px" />

            <div class="text-caption q-mt-sm text-center">
              {{ doc.label }}
            </div>

            <div v-if="files[doc.key]" class="text-positive text-caption">✔ Cargado</div>
          </div>
        </div>
      </div>

      <input ref="fileInput" type="file" accept="image/*" hidden @change="onFileSelected" />
    </q-card>

    <q-card class="q-pa-md form-card q-mb-md" v-else>
      <div class="section-title orange">DOCUMENTOS ADJUNTADOS</div>

      <div class="q-mt-md">
        <q-item v-for="e in evidencias" :key="e.id" class="shadow-100">
          <q-item-section avatar>
            <q-icon name="insert_drive_file" />
          </q-item-section>

          <q-item-section>
            <q-item-label>{{ e.tipo }}</q-item-label>
          </q-item-section>

          <q-item-section side>
            <a :href="e.url" target="_blank">
              <q-btn flat icon="visibility" color="primary" />
            </a>
          </q-item-section>
        </q-item>
      </div>
    </q-card>

    <!-- BOTÓN -->
    <q-btn
      v-if="evidencias.length === 0 && estatus !== 'AUTORIZADA' && estatus !== 'CANCELADA'"
      label="ENVIAR SOLICITUD"
      color="primary"
      class="full-width q-py-md text-weight-bold"
      unelevated
      :loading="loading"
      @click="onSubmit"
    />

    <div class="text-caption text-grey-7 text-center q-mt-sm">
      Al enviar, confirmas que los datos son verídicos.
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useQuasar } from 'quasar';
import { api } from 'src/boot/axios';
import type { Evidencia, Ruta } from 'src/types/solicitud';

const $q = useQuasar();
const router = useRouter();
const route = useRoute();
// estado
const loading = ref(false);
const fileInput = ref<HTMLInputElement | null>(null);
const currentDoc = ref<string | null>(null);
const evidencias = ref<Evidencia[]>([]);
const estatus = ref<string | null>(null);

// formulario
const form = ref({
  fecha: new Date().toLocaleDateString(),
  unidad: null as string | null,
  ruta: '',
});

// opciones
const unidades = ['Kenworth T680 - ECO-4421', 'Volvo VNL - ECO-8891'];

// documentos
const documentos = [
  { key: 'km', label: 'KILOMETRAJE', icon: 'speed' },
  { key: 'fuel', label: 'NIVEL COMBUSTIBLE', icon: 'local_gas_station' },
  { key: 'eco', label: 'CONSUMO ECO', icon: 'eco' },
  { key: 'extra', label: 'OPCIONAL', icon: 'photo_camera' },
];

// archivos
const files = ref<Record<string, File | null>>({
  km: null,
  fuel: null,
  eco: null,
  extra: null,
});

// seleccionar archivo
const selectFile = (key: string) => {
  currentDoc.value = key;
  fileInput.value?.click();
};

// guardar archivo
const onFileSelected = (e: Event) => {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (file && currentDoc.value) {
    files.value[currentDoc.value] = file;
  }
};

// validación
const validate = () => {
  if (!form.value.unidad || !form.value.ruta) {
    $q.notify({ type: 'negative', message: 'Completa los campos' });
    return false;
  }

  if (!files.value.km || !files.value.fuel) {
    $q.notify({ type: 'warning', message: 'Faltan documentos obligatorios' });
    return false;
  }

  return true;
};

// lógica principal
const submitForm = async () => {
  if (!validate()) return;

  try {
    loading.value = true;
    const formData = new FormData();
    formData.append('evidencias[0][file]', files.value.km!);
    formData.append('evidencias[0][tipo]', 'KM');
    formData.append('evidencias[0][orden]', '1');

    formData.append('evidencias[1][file]', files.value.fuel!);
    formData.append('evidencias[1][tipo]', 'FUEL');
    formData.append('evidencias[1][orden]', '2');

    if (files.value.eco) {
      formData.append('evidencias[2][file]', files.value.eco);
      formData.append('evidencias[2][tipo]', 'ECO');
      formData.append('evidencias[2][orden]', '3');
    }
    if (files.value.extra) {
      formData.append('evidencias[3][file]', files.value.extra);
      formData.append('evidencias[3][tipo]', 'EXTRA');
      formData.append('evidencias[3][orden]', '4');
    }

    const id = Array.isArray(route.params.id) ? route.params.id[0] : route.params.id;

    await api.post('/diesel/solicitudes/' + id + '/evidencias', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    $q.notify({
      type: 'positive',
      message: 'Solicitud enviada correctamente',
    });

    await router.replace('/solicitudes');
  } catch (err) {
    $q.notify({
      type: 'negative',
      message: 'Error al enviar' + (err instanceof Error ? err.message : ''),
    });
  } finally {
    loading.value = false;
  }
};

// wrapper (🔥 evita error ESLint)
const onSubmit = (evt?: Event) => {
  evt?.preventDefault();
  void submitForm();
};

const getSolicitudInfo = async (id: number) => {
  try {
    loading.value = true;

    const res = await api.get(`/diesel/solicitudes/${id}`);
    const solicitud = res.data;
    form.value.fecha = new Date(solicitud.fecha_solicitud).toLocaleDateString();
    form.value.unidad = `Unidad ${solicitud.unidad.id_unidad}`;
    form.value.ruta = solicitud.rutas.map((r: Ruta) => r.desc_ruta).join(' - ');
    evidencias.value = solicitud.evidencias;
    estatus.value = solicitud.estatus.clave;
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
};

if (route.params.id) {
  void getSolicitudInfo(Number(route.params.id));
}
</script>

<style scoped>
.bg-page {
  background: linear-gradient(to bottom, #e6eef5, #cfdbe6);
}

.stepper {
  text-align: center;
}

.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 12px;
  color: #9aa0a6;
}

.step.active {
  color: #1976d2;
}

.line {
  flex: 1;
  height: 2px;
  background: #ccc;
}

.line.active {
  background: #1976d2;
}

.form-card {
  border-radius: 16px;
}

.section-title {
  font-weight: bold;
  border-left: 4px solid #1976d2;
  padding-left: 8px;
}

.section-title.orange {
  border-color: orange;
}

.label {
  font-size: 12px;
  color: #6b7280;
}

.doc-card {
  border: 2px dashed #cfd8dc;
  border-radius: 12px;
  height: 120px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #eef5fb;
  cursor: pointer;
  transition: 0.2s;
}

.doc-card:hover {
  transform: scale(1.03);
}
</style>
