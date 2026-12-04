/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_FORM_ENDPOINT?: string
  readonly PUBLIC_TURNSTILE_SITE_KEY?: string
  readonly PUBLIC_BOOKING_URL?: string
  readonly SITE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
