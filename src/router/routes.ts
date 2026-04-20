import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/Home',
    component: () => import('layouts/MainLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { path: '/home', name: 'home', component: () => import('pages/IndexPage.vue') },
      {
        path: '/solicitudes',
        name: 'solicitudes',
        component: () => import('pages/solicitud/SolicitudesPage.vue'),
      },
      {
        path: '/solicitud/:id',
        name: 'solicitud',
        component: () => import('pages/solicitud/SolicitudPage.vue'),
      },
      {
        path: '/profile',
        name: 'profile',
        component: () => import('pages/perfil/PerfilPage.vue'),
      },
    ],
  },
  {
    path: '/',
    component: () => import('layouts/AuthLayout.vue'),
    children: [{ path: '/', component: () => import('pages/auth/LoginPage.vue') }],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;
