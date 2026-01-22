export enum STSState {
  INITIATED = 'initiated',
  ONSITE = 'onsite',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

// Location validation error types
export enum LocationValidationError {
  PERMISSION_DENIED = 'permission_denied',
  SERVICES_DISABLED = 'services_disabled',
  LOCATION_UNAVAILABLE = 'location_unavailable',
  TOO_FAR = 'too_far',
  MISSING_LEAD_LOCATION = 'missing_lead_location',
  TIMEOUT = 'timeout',
}

export interface CreateSTSRequest {
  lead_id: string;
  chat_room_id: string;
  service_user_id: string;
  service_provider_id: string;
}

export interface UpdateSTSStateRequest {
  state: STSState;
}

export interface STSResponse {
  id: string;
  lead_id: string;
  chat_room_id: string;
  service_user_id: string;
  service_provider_id: string;
  current_state: STSState;
  initiated_at: string;
  onsite_at: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface STSStateResponse {
  current_state: STSState;
}