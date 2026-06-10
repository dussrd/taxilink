import type {
  ActiveStatus,
  ApiDate,
  PaymentMethod,
  PaymentStatus,
} from './enums';

import type { TripResponseI } from './trip';

export interface PaymentI {
  id?: number;
  tripId: number;
  paymentMethod: PaymentMethod;
  amount: number;
  paymentDate?: ApiDate | null;
  reference?: string | null;
  paymentStatus: PaymentStatus;
  status: ActiveStatus;
}

export interface PaymentResponseI {
  id: number;
  trip?: TripResponseI | null;
  tripId: number;
  paymentMethod: PaymentMethod;
  amount: number;
  paymentDate?: ApiDate | null;
  reference?: string | null;
  paymentStatus: PaymentStatus;
  status: ActiveStatus;
}