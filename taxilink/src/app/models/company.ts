import type { ActiveStatus } from './enums';

export interface CompanyI {
  id?: number;
  documentType: string;
  documentNumber: string;
  name: string;
  phone?: string | null;
  email?: string | null;
  status: ActiveStatus;
}

export interface CompanyResponseI {
  id: number;
  documentType: string;
  documentNumber: string;
  name: string;
  phone?: string | null;
  email?: string | null;
  status: ActiveStatus;
}