import type { ActiveStatus } from './enums';
import type { TripResponseI } from './trip';

export interface RatingI {
  id?: number;
  tripId: number;
  score: number;
  comment?: string | null;
  responsibleName?: string | null;
  status: ActiveStatus;
}

export interface RatingResponseI {
  id: number;
  trip?: TripResponseI | null;
  tripId: number;
  score: number;
  comment?: string | null;
  responsibleName?: string | null;
  status: ActiveStatus;
}