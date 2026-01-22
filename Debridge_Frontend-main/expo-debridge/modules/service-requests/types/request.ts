
export type Location = {
  latitude: number;   // -90 to 90
  longitude: number;  // -180 to 180
  town?: string;      // optional
};

export type LeadStatus = "open" | "purchased" | "pending" | "completed" | "expired";

export type PostingStatus = "posted" | "posting" | null;

export type LeadType = "urgent" | "flexible";

export type Lead = {
  id: string;
  service_user_id?: string | null;
  service_tag_id?: string | null;
  title: string;
  description?: string[];
  price?: number | null;
  location: Location;
  status: LeadStatus;
  lead_type: LeadType;
  awarded_provider_id?: string | null;
  closure_note?: string | null;
  expires_at?: string | null; // ISO date string
  created_at: string;         // ISO date string
  updated_at: string;         // ISO date string
};



export interface LeadCreateInput {
  title: string;
  description: string;
  budget: number;
  urgency: 'low' | 'medium' | 'high';
  category: string;
  tags: string[];
  location: {
    address: string;
    coordinates: {
      latitude: number;
      longitude: number;
    };
  };
}


export interface RequestFilters {
  category?: string;
  budget?: {
    min: number;
    max: number;
  };
  urgency?: 'low' | 'medium' | 'high';
  status?: string;
  location?: {
    radius: number;
    coordinates: {
      latitude: number;
      longitude: number;
    };
  };
}
export interface PaginationFilters {
  limit?: number;
  offset?: number;
}

export interface CreateRequestData {
  service_user_id: string;
  service_tag_id: string;
  title: string;
  description: string[];
  price: number;
  location: {
    latitude: number;
    longitude: number;
    town: string;
  };
  lead_type: 'urgent' | 'flexible';
}

export interface LeadFilters {
  status?: LeadStatus;
  lead_type?: LeadType;
  providerId?: string; // For filtering by provider's service tags
  radiusKm?: number; // Search radius in kilometers
  latitude?: number; // Latitude for location-based filtering
  longitude?: number; // Longitude for location-based filtering
  limit?: number; // Number of results to return
  offset?: number; // Number of results to skip
  search?: string; // Search query for lead title and service tag
}

export interface ReserveLeadData {
  lead_id: string;
  service_provider_id: string;
  provider_price_quote?: number;
}




export interface LeadPurchaseResponse {
  status: 'success' | 'error';
  data: LeadPurchaseData;
}

export interface LeadPurchaseData {
  lead_id: string;
  purchasers: Purchaser[];
  status: 'success' | 'pending' | 'failed'; // if it always mirrors payment_status, can keep it narrower
}

export interface Purchaser {
  confirmed_at: string | null;
  payment_status: 'success' | 'pending' | 'failed';
  paystack_ref: string;
  provider_id: string;
  provider: ProviderInfo;
  provider_price_quote: number;
}

export interface ProviderInfo {
  full_name: string;
  email: string;
}

// New types for lead-related endpoints
export interface CreateChatRoomAfterPurchaseRequest {
  lead_id: string;
  provider_id: string;
  service_user_id: string;
}

export interface CreateChatRoomAfterPurchaseResponse {
  success: boolean;
  message: string;
  room_id: string;
}

export interface LeadSummary {
  id: string;
  title: string;
  status: LeadStatus;
}

export interface ActiveUserLeadsResponse {
  data: Lead[]
  success: 'success' | string;
}

export interface ActiveProviderLeadsResponse {
  data: Lead[]
  success: 'success' | string;
}
