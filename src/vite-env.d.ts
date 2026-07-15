/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_NEWS_PROXY?: string
}
interface ImportMeta {
  readonly env: ImportMetaEnv
}
