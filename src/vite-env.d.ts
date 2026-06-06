/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_USDA_API_KEY: string
  readonly VITE_GOOGLE_AI_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
