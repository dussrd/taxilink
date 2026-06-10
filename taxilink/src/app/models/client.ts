import type { ActiveStatus } from './enums';

export interface ClientI {
  id?: number;
  documentType: string;
  documentNumber: string;
  name: string;
  phone?: string | null;
  email?: string | null;
  status: ActiveStatus;
}

export interface ClientResponseI {
  id: number;
  documentType: string;
  documentNumber: string;
  name: string;
  phone?: string | null;
  email?: string | null;
  status: ActiveStatus;
}