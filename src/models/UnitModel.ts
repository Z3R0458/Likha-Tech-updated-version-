import type { SupabaseClient } from '@supabase/supabase-js'
import { demoUnits } from './demoData'
import type { ResponseUnit } from './types'

export class UnitModel {
  private supabase: SupabaseClient | null
  private isConnected: boolean

  constructor(supabase: SupabaseClient | null, isConnected: boolean) {
    this.supabase = supabase
    this.isConnected = isConnected
  }

  setConnection(supabase: SupabaseClient | null, isConnected: boolean): void {
    this.supabase = supabase
    this.isConnected = isConnected
  }

  async fetchAll(): Promise<ResponseUnit[]> {
    if (this.isConnected && this.supabase) {
      const { data, error } = await this.supabase.from('response_units').select('*')
      if (error) throw error
      return (data ?? []) as ResponseUnit[]
    }
    return [...demoUnits]
  }
}
