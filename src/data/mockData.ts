export type OrderStatus = 'Fulfilled' | 'Processing' | 'Delayed' | 'Refunded';

export interface OrderRecord {
  id: string;
  customer: string;
  region: string;
  totalUsd: number;
  items: number;
  status: OrderStatus;
  createdAt: string;
}

export interface MonthlyMetric {
  month: string;
  revenue: number;
  orders: number;
}

export const MONTHLY_METRICS: MonthlyMetric[] = [
  { month: 'Jul', revenue: 42800, orders: 610 },
  { month: 'Aug', revenue: 46200, orders: 655 },
  { month: 'Sep', revenue: 51900, orders: 712 },
  { month: 'Oct', revenue: 49400, orders: 689 },
  { month: 'Nov', revenue: 63800, orders: 842 },
  { month: 'Dec', revenue: 71400, orders: 938 },
];

export const INITIAL_ORDERS: OrderRecord[] = [
  { id: 'ORD-9401', customer: 'Northwind Roasters', region: 'US-West', totalUsd: 1240, items: 14, status: 'Fulfilled', createdAt: '2026-12-10' },
  { id: 'ORD-9402', customer: 'Kestrel Studio', region: 'EU-Central', totalUsd: 860, items: 6, status: 'Processing', createdAt: '2026-12-10' },
  { id: 'ORD-9403', customer: 'Solstice Fitness', region: 'US-East', totalUsd: 2490, items: 22, status: 'Fulfilled', createdAt: '2026-12-09' },
  { id: 'ORD-9404', customer: 'Harbor Market', region: 'AP-South', totalUsd: 430, items: 4, status: 'Delayed', createdAt: '2026-12-09' },
  { id: 'ORD-9405', customer: 'Bluejay Books', region: 'EU-West', totalUsd: 695, items: 9, status: 'Fulfilled', createdAt: '2026-12-08' },
  { id: 'ORD-9406', customer: 'Cedar & Pine Co.', region: 'US-East', totalUsd: 310, items: 3, status: 'Refunded', createdAt: '2026-12-07' },
];
