import type {
  ActiveStatus,
  ApiDate,
  TripStatus,
} from './enums';

import type { ClientResponseI } from './client';
import type { DriverResponseI } from './driver';
import type { VehicleResponseI } from './vehicle';
import type { ShiftResponseI } from './shift';
import type { FareResponseI } from './fare';
import type { PaymentResponseI } from './payment';
import type { RatingResponseI } from './rating';

export interface TripI {
  id?: number;
  clientId: number;
  driverId: number;
  vehicleId: number;
  shiftId?: number | null;
  fareId: number;
  requestedAt: ApiDate;
  startTime: string;
  endTime?: string | null;
  originAddress?: string | null;
  destinationAddress?: string | null;
  distanceKm?: number | null;
  responsibleName?: string | null;
  subtotal?: number | null;
  tax?: number | null;
  total?: number | null;
  tripStatus: TripStatus;
  status: ActiveStatus;
}

export interface TripResponseI {
  id: number;

  client?: ClientResponseI | null;
  driver?: DriverResponseI | null;
  vehicle?: VehicleResponseI | null;
  shift?: ShiftResponseI | null;
  fare?: FareResponseI | null;

  clientId: number;
  driverId: number;
  vehicleId: number;
  shiftId?: number | null;
  fareId: number;

  requestedAt: ApiDate;
  startTime: string;
  endTime?: string | null;
  originAddress?: string | null;
  destinationAddress?: string | null;
  distanceKm?: number | null;
  responsibleName?: string | null;
  subtotal?: number | null;
  tax?: number | null;
  total?: number | null;

  tripStatus: TripStatus;
  status: ActiveStatus;

  payments?: PaymentResponseI[];
  rating?: RatingResponseI | null;
}