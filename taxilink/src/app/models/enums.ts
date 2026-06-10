export type ActiveStatus = 'ACTIVE' | 'INACTIVE';

export type PaymentMethod = 'CASH' | 'CARD' | 'TRANSFER';

export type PaymentStatus = 'PENDING' | 'PAID' | 'VOID';

export type SettlementStatus = 'OPEN' | 'PAID' | 'CLOSED';

export type TripStatus =
  | 'REQUESTED'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'CANCELLED';

export type ApiDate = string | Date;