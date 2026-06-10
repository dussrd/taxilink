import type { ActiveStatus } from './enums';

import type { SettlementResponseI } from './settlement';
import type { DriverResponseI } from './driver';

export interface SettlementDriverI {
  id?: number;
  settlementId: number;
  driverId: number;
  status: ActiveStatus;
}

export interface SettlementDriverResponseI {
  id: number;
  settlement?: SettlementResponseI | null;
  driver?: DriverResponseI | null;
  settlementId: number;
  driverId: number;
  status: ActiveStatus;
}