import { IncidentModel } from '../models/IncidentModel'
import type { Incident, IncidentFilters, IncidentInput } from '../models/types'
import { computeIncidentStats } from '../utils/format'
import type { SupabaseController } from './SupabaseController'
import type { UnitController } from './UnitController'

export class IncidentController {
  private model: IncidentModel
  private supabaseController: SupabaseController
  private unitController: UnitController
  incidents: Incident[] = []
  loading = false

  constructor(supabaseController: SupabaseController, unitController: UnitController) {
    this.supabaseController = supabaseController
    this.unitController = unitController
    this.model = new IncidentModel(
      supabaseController.getClient(),
      supabaseController.isConnected(),
    )
  }

  private syncConnection(): void {
    this.model.setConnection(
      this.supabaseController.getClient(),
      this.supabaseController.isConnected(),
    )
  }

  async load(filters: IncidentFilters = {}): Promise<Incident[]> {
    this.syncConnection()
    this.loading = true
    try {
      this.incidents = await this.model.fetchAll(filters)
      return this.incidents
    } finally {
      this.loading = false
    }
  }

  async create(input: IncidentInput): Promise<Incident> {
    this.syncConnection()
    return this.model.create(input)
  }

  async updateStatus(id: number, status: string): Promise<void> {
    this.syncConnection()
    await this.model.updateStatus(id, status)
  }

  getStats() {
    return computeIncidentStats(this.incidents, this.unitController.units)
  }

  findById(id: number): Incident | undefined {
    return this.incidents.find((i) => i.id === id)
  }
}
