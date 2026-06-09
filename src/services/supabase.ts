import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const STORAGE_URL_KEY = 'sb_url'
const STORAGE_KEY_KEY = 'sb_key'

export function getStoredCredentials(): { url: string; key: string } | null {
  const url = localStorage.getItem(STORAGE_URL_KEY)
  const key = localStorage.getItem(STORAGE_KEY_KEY)
  if (url && key) return { url, key }
  return null
}

export function storeCredentials(url: string, key: string): void {
  localStorage.setItem(STORAGE_URL_KEY, url)
  localStorage.setItem(STORAGE_KEY_KEY, key)
}

export function clearStoredCredentials(): void {
  localStorage.removeItem(STORAGE_URL_KEY)
  localStorage.removeItem(STORAGE_KEY_KEY)
}

export function createSupabaseClient(url: string, key: string): SupabaseClient {
  return createClient(url, key)
}

export function createSupabaseFromEnv(): SupabaseClient | null {
  const url = import.meta.env.VITE_SUPABASE_URL
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY
  if (url && key) return createClient(url, key)
  return null
}
