import type { ActiveStatus } from './enums';
import type { CompanyResponseI } from './company';

export interface VehicleI {
  id?: number;
  companyId: number;
  plate: string;
  brand: string;
  model: string;
  description?: string | null;
  status: ActiveStatus;
}

export interface VehicleResponseI {
  id: number;
  company?: CompanyResponseI | null;
  companyId: number;
  plate: string;
  brand: string;
  model: string;
  description?: string | null;
  status: ActiveStatus;
}