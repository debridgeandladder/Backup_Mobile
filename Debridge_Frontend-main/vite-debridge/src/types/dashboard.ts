import { Activity } from './index';

export interface RevenueCalculation {
  today: number;
  week: number;
  month: number;
  total: number;
}

export interface RevenueTimeSeries {
  date: string;
  revenue: number;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  date?: string;
}

// Re-export Activity for convenience
export type { Activity };