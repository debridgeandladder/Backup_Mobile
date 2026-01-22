export * from './schemas.ts'
export * from './general.ts';
import { UserRole } from './schemas';

export interface DashboardStats {
  totalUsers: number;
  totalLeads: number;
  activeProviders: number;
  totalTransactions: number;
  revenueToday: number;
  revenueWeek: number;
  revenueMonth: number;
}

export interface ChartData {
  name: string;
  value: number;
  date?: string;
}

export interface Activity {
  id: string;
  type: 'user_registered' | 'lead_created' | 'transaction_completed' | 'kyc_approved';
  description: string;
  timestamp: Date;
  user?: string;
}

export interface PaginationInfo {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface Provider {
  id: string;
  user_id: string;
  service_tag_id: string;
  bio?: string;
  rating?: number;
  total_jobs?: number;
  completed_jobs?: number;
  created_at: string;
  updated_at: string;
}

export interface Payment {
  id: string;
  user_id: string;
  amount: number;
  currency: string;
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  payment_method?: string;
  transaction_id?: string;
  created_at: string;
  updated_at: string;
}

export interface WebhookLog {
  id: string;
  event_type: string;
  payload: any;
  status: 'success' | 'failed' | 'retry';
  response?: string;
  retry_count?: number;
  created_at: string;
  updated_at: string;
}

// Audit Log Types
export type AuditAction =
  | 'authentication'
  | 'authorization'
  | 'lead_modification'
  | 'user_profile_change'
  | 'update'
  | 'delete'
  | 'access'
  | 'payment_initiated'
  | 'kyc_submitted'
  | 'account_deactivated';

export interface AuditLog {
  id: string;
  actor_id?: string;
  actor_role: UserRole;
  action: AuditAction;
  target_entity: string;
  target_id?: string;
  ip_address?: string | null;
  user_agent?: string | null;
  country_code?: string | null;
  created_at: string;
  metadata?: unknown;
}

export interface AuditLogsResponse {
  user: {
    id: string;
    email: string;
    full_name: string;
  };
  logs: AuditLog[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  message?: string;
}

export interface AuditLogFilters {
  action?: AuditAction;
  page: number;
  limit: number;
}

export interface AuthUser {
  id: string;
  full_name: string;
  email: string;
  role: string;
  is_active: boolean;
  emailverified: boolean;
  phone_number: string;
  phoneverified: boolean;
  created_at: string;
  updated_at: string;
  lastloginat: string | null;
  facebookid: string | null;
  googleid: string | null;
  profile_image_url: string | null;
}




































