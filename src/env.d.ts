/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SERVICE_WORKER_FILE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
