import { Payment, AuditLog } from '@/types';
import { Activity, ChartDataPoint, RevenueCalculation } from '@/types/dashboard';

/**
 * Calculate revenue metrics from payments data
 */
export const calculateRevenueFromPayments = (payments: Payment[]): RevenueCalculation => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
  const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

  // Filter for successful payments only (completed status)
  const successfulPayments = payments.filter(payment => payment.status === 'completed');

  const todayRevenue = successfulPayments
    .filter(payment => new Date(payment.created_at) >= today)
    .reduce((sum, payment) => sum + payment.amount, 0);

  const weekRevenue = successfulPayments
    .filter(payment => new Date(payment.created_at) >= weekAgo)
    .reduce((sum, payment) => sum + payment.amount, 0);

  const monthRevenue = successfulPayments
    .filter(payment => new Date(payment.created_at) >= monthAgo)
    .reduce((sum, payment) => sum + payment.amount, 0);

  const totalRevenue = successfulPayments.reduce((sum, payment) => sum + payment.amount, 0);

  return {
    today: todayRevenue,
    week: weekRevenue,
    month: monthRevenue,
    total: totalRevenue,
  };
};

/**
 * Aggregate payments by month for chart data
 */
export const aggregatePaymentsByMonth = (payments: Payment[], monthsBack: number = 12): ChartDataPoint[] => {
  const now = new Date();
  const successfulPayments = payments.filter(payment => payment.status === 'completed');

  const monthlyData: { [key: string]: number } = {};

  // Initialize last N months
  for (let i = monthsBack - 1; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
    monthlyData[key] = 0;
  }

  // Aggregate payments by month
  successfulPayments.forEach(payment => {
    const paymentDate = new Date(payment.created_at);
    const key = paymentDate.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });

    if (Object.prototype.hasOwnProperty.call(monthlyData, key)) {
      monthlyData[key] += payment.amount;
    }
  });

  // Convert to chart data format
  return Object.entries(monthlyData).map(([name, value]) => ({
    name,
    value,
  }));
};

/**
 * Transform audit logs to activity format for dashboard
 */
export const transformAuditLogsToActivities = (logs: AuditLog[]): Activity[] => {
  return logs.slice(0, 10).map(log => ({
    id: log.id,
    type: mapAuditActionToActivityType(log.action),
    description: generateActivityDescription(log),
    timestamp: new Date(log.created_at),
    user: log.actor_id ? `User ${log.actor_id}` : 'System',
  }));
};

/**
 * Map audit action to activity type
 */
const mapAuditActionToActivityType = (action: string): Activity['type'] => {
  switch (action) {
    case 'lead_modification':
      return 'lead_created';
    case 'payment_initiated':
      return 'transaction_completed';
    case 'user_profile_change':
      return 'user_registered';
    case 'kyc_submitted':
      return 'kyc_approved';
    default:
      return 'user_registered';
  }
};

/**
 * Generate human-readable activity description from audit log
 */
const generateActivityDescription = (log: AuditLog): string => {
  const entity = log.target_entity || 'Unknown';
  const action = log.action.replace(/_/g, ' ');

  switch (log.action) {
    case 'lead_modification':
      return `Lead ${log.target_id} was modified`;
    case 'payment_initiated':
      return `Payment initiated for ${entity} ${log.target_id || ''}`;
    case 'user_profile_change':
      return `User profile updated for ${log.target_id || 'unknown user'}`;
    case 'kyc_submitted':
      return `KYC submitted by user ${log.target_id || 'unknown'}`;
    default:
      return `${action} performed on ${entity} ${log.target_id || ''}`;
  }
};