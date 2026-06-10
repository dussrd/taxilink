import type { ActiveStatus } from './enums';

export interface ShiftI {
  id?: number;
  name: string;
  description?: string | null;
  status: ActiveStatus;
}

export interface ShiftResponseI {
  id: number;
  name: string;
  description?: string | null;
  status: ActiveStatus;
}