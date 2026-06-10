import type {
  ActiveStatus,
  ApiDate,
  SettlementStatus,
} from './enums';

import type { CompanyResponseI } from './company';
import type { DriverResponseI } from './driver';

export interface SettlementI {
  id?: number;
  companyId: number;
  settlementDate?: ApiDate | null;
  responsibleName?: string | null;
  subtotal?: number | null;
  tax?: number | null;
  total?: number | null;
  settlementStatus: SettlementStatus;
  status: ActiveStatus;
}

export interface SettlementResponseI {
  id: number;
  company?: CompanyResponseI | null;
  companyId: number;
  settlementDate?: ApiDate | null;
  responsibleName?: string | null;
  subtotal?: number | null;
  tax?: number | null;
  total?: number | null;
  settlementStatus: SettlementStatus;
  status: ActiveStatus;
  drivers?: DriverResponseI[];
}