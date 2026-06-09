import type { SupabaseClient } from '@supabase/supabase-js'
import {
  clearStoredCredentials,
  createSupabaseClient,
  createSupabaseFromEnv,
  getStoredCredentials,
  storeCredentials,
} from '../services/supabase'

export class SupabaseController {
  private client: SupabaseClient | null = null
  private connected = false

  constructor() {
    const envClient = createSupabaseFromEnv()
    if (envClient) {
      this.client = envClient
      this.connected = true
      return
    }

    const stored = getStoredCredentials()
    if (stored) {
      this.client = createSupabaseClient(stored.url, stored.key)
      this.connected = true
    }
  }

  getClient(): SupabaseClient | null {
    return this.client
  }

  isConnected(): boolean {
    return this.connected
  }

  getStoredUrl(): string {
    return getStoredCredentials()?.url ?? import.meta.env.VITE_SUPABASE_URL ?? ''
  }

  connect(url: string, key: string): void {
    this.client = createSupabaseClient(url, key)
    this.connected = true
    storeCredentials(url, key)
  }

  disconnect(): void {
    this.client = null
    this.connected = false
    clearStoredCredentials()
  }
}
