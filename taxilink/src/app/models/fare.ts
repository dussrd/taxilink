import type { ActiveStatus } from './enums';

export interface FareI {
  id?: number;
  name: string;
  description?: string | null;
  baseAmount?: number | null;
  perKmAmount?: number | null;
  perMinuteAmount?: number | null;
  status: ActiveStatus;
}

export interface FareResponseI {
  id: number;
  name: string;
  description?: string | null;
  baseAmount?: number | null;
  perKmAmount?: number | null;
  perMinuteAmount?: number | null;
  status: ActiveStatus;
}