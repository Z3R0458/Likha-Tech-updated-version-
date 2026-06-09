import { UnitModel } from '../models/UnitModel'
import type { ResponseUnit } from '../models/types'
import type { SupabaseController } from './SupabaseController'

export class UnitController {
  private model: UnitModel
  private supabaseController: SupabaseController
  units: ResponseUnit[] = []
  loading = false

  constructor(supabaseController: SupabaseController) {
    this.supabaseController = supabaseController
    this.model = new UnitModel(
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

  async load(): Promise<ResponseUnit[]> {
    this.syncConnection()
    this.loading = true
    try {
      this.units = await this.model.fetchAll()
      return this.units
    } finally {
      this.loading = false
    }
  }
}
