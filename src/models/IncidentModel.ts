import type { SupabaseClient } from '@supabase/supabase-js'
import { demoIncidents } from './demoData'
import type { Incident, IncidentFilters, IncidentInput } from './types'

export class IncidentModel {
  private demoStore = [...demoIncidents]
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

  async fetchAll(filters: IncidentFilters = {}): Promise<Incident[]> {
    if (this.isConnected && this.supabase) {
      let query = this.supabase
        .from('incidents')
        .select('*')
        .order('created_at', { ascending: false })

      if (filters.status) query = query.eq('status', filters.status)
      if (filters.priority) query = query.eq('priority', filters.priority)

      const { data, error } = await query
      if (error) throw error
      return (data ?? []) as Incident[]
    }

    let data = [...this.demoStore]
    if (filters.status) data = data.filter((i) => i.status === filters.status)
    if (filters.priority) data = data.filter((i) => i.priority === filters.priority)
    return data
  }

  async create(input: IncidentInput): Promise<Incident> {
    // Sanitize input coordinates to numbers or undefined
    const lat = input.latitude !== undefined && input.latitude !== null && String(input.latitude).trim() !== ''
      ? Number(input.latitude)
      : undefined
    const lng = input.longitude !== undefined && input.longitude !== null && String(input.longitude).trim() !== ''
      ? Number(input.longitude)
      : undefined

    const sanitizedInput = {
      ...input,
      latitude: lat,
      longitude: lng,
    }

    const incident: Incident = {
      ...sanitizedInput,
      id: Date.now(),
      created_at: new Date().toISOString(),
    }

    if (this.isConnected && this.supabase) {
      const { data, error } = await this.supabase
        .from('incidents')
        .insert([sanitizedInput])
        .select()
        .single()
      if (error) throw error
      return data as Incident
    }

    this.demoStore.unshift(incident)
    return incident
  }

  async updateStatus(id: number, status: string): Promise<void> {
    if (this.isConnected && this.supabase) {
      const { error } = await this.supabase
        .from('incidents')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', id)
      if (error) throw error
      return
    }

    const incident = this.demoStore.find((i) => i.id === id)
    if (incident) incident.status = status
  }
}
