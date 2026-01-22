import { type ClassValue, clsx } from 'clsx';

import { AxiosError } from 'axios';
import { ZodError } from 'zod';
import { AuditAction, AuditLog } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDate(date: Date | string): string {
  if (typeof date === 'string') {
    date = new Date(date);
  }
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function getStatusColor(status: string): string {
  switch (status.toLowerCase()) {
    case 'active':
    case 'approved':
    case 'completed':
    case 'success':
      return 'status-success';
    case 'inactive':
    case 'rejected':
    case 'failed':
    case 'error':
      return 'status-error';
    case 'pending':
    case 'warning':
      return 'status-warning';
    default:
      return 'status-muted';
  }
}

export function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}


export const extractAxiosError = (error: unknown): string => {
  if (error instanceof AxiosError) {
    // Check for HTML error responses (e.g., from reverse proxy or server errors)
    if (typeof error.response?.data === 'string' && error.response.data.includes('<pre>')) {
      const preMatch = error.response.data.match(/<pre>(.*?)<\/pre>/i);
      if (preMatch && preMatch[1]) {
        return preMatch[1].trim();
      }
    }
    if (error.response?.data?.message) {
      return error.response.data.message;
    }
    if (error.response?.data?.error) {
      return error.response.data.error;
    }
    if (error.response?.statusText) {
      return error.response.statusText;
    }
    if (error.message) {
      return error.message;
    }
  }
  if (error instanceof Error) {
    return error.message;
  }
  return typeof error === 'string' ? error : 'An unknown error occurred';
};

/**
 * Extracts the first Zod error message from a ZodError object.
 * If no message is found, returns the provided default string.
 */
export function extractZodError(err: any, defaultMsg = 'Something went wrong') {
  if (err instanceof ZodError) {
    if (err.issues && err.issues.length > 0) {
      return err.issues[0].message || defaultMsg;
    }
  }
  if (err && typeof err === 'object') {
    for (const key in err) {
      if (err[key] && typeof err[key] === 'object' && 'message' in err[key]) {
        return (err[key] as any).message || defaultMsg;
      }
    }
  }
  return defaultMsg;
}

export const isInDevMode = () => {
  return import.meta.env.MODE === 'development';
};

export function objectToQueryString(obj: Record<string, any>): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(obj)) {
    if (value !== undefined && value !== null) {
      params.append(key, String(value));
    }
  }
  return params.toString();
}

export const getLeadDescriptionText = (description: string[]): string => {
  if (!description || description.length === 0) return 'No description available';
  return description[0] || 'No description available';
};

export const getLeadImages = (description: string[]): string[] => {
  if (!description || description.length <= 1) return [];
  return description.slice(1).filter((url) => typeof url === 'string' && url.length > 0);
};

export const truncateText = (text: string, maxLength: number): string => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

/**
 * Generates a human-readable activity description from an audit log
 * @param log - The audit log entry
 * @returns A descriptive string like "User deleted a lead"
 */
export function generateActivityDescription(log: AuditLog): string {
  const actionDescriptions: Record<AuditAction, string> = {
    authentication: 'performed an authentication action',
    authorization: 'performed an authorization action',
    lead_modification: 'modified lead data',
    user_profile_change: 'changed user profile',
    update: 'updated',
    delete: 'deleted',
    access: 'accessed',
    payment_initiated: 'initiated a payment',
    kyc_submitted: 'submitted KYC verification',
    account_deactivated: 'deactivated account',
  };

  const entity = log.target_entity || 'unknown entity';
  const actionDesc = actionDescriptions[log.action] || 'performed an action';

  // Format entity name (convert 'users' to 'user', etc.)
  const entitySingular = entity.endsWith('s')
    ? entity.slice(0, -1)
    : entity;

  return `${actionDesc} ${entitySingular}`;
}
