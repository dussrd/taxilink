import type { ActiveStatus } from './enums';
import type { CompanyResponseI } from './company';

export interface DriverI {
  id?: number;
  companyId: number;
  documentType: string;
  documentNumber: string;
  name: string;
  phone?: string | null;
  email?: string | null;
  licenseNumber?: string | null;
  status: ActiveStatus;
}

export interface DriverResponseI {
  id: number;
  company?: CompanyResponseI | null;
  companyId: number;
  documentType: string;
  documentNumber: string;
  name: string;
  phone?: string | null;
  email?: string | null;
  licenseNumber?: string | null;
  status: ActiveStatus;
}