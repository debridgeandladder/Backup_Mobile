import { USER_ROLES } from "../constants/";

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES];

export type LeadStatus = 'open' | 'purchased' | 'completed' | 'pending' | 'expired' | 'awarded';

export interface LeadFilters extends Record<string, unknown> {
  searchQuery?: string;
  status?: LeadStatus;
  service_tag_id?: string;
  page?: number;
  limit?: number;
}

export interface ServiceTag {
  id: string;
  name: string;
  description?: string;
  created_at?: string;
}

export interface User {
  "id": string;
  "role": UserRole,
  "full_name": string;
  "email": string;
  "phone_number": string;
  "profile_image_url"?: string,
  "is_active": boolean,
  "phoneverified": boolean,
  "emailverified": boolean,
  "lastloginat": string,
  "created_at": string,
  "updated_at": string;
  "googleid": string | null;
  "facebookid": string | null;
}
export interface AdminLeadWithDetails {
  id: string;
  title: string;
  description: string[];
  service_user: User;          // Changed from: requester
  status: LeadStatus;
  location?: LeadLocation;
  price: string | null;                // Changed from: budget (number → string)
  tags: ServiceTag[];
  created_at: string;           // Changed from: createdAt (Date → string)
  expires_at: string;           // Changed from: expiresAt (Date → string)
  awarded_provider_id?: string | null;
  service_tag_id?: string;
  lead_type?: string;
  updated_at?: string;
  service_user_id: string;      // Changed from: requester_id (removed, added explicitly)
  awarded_provider?: User;
  service_tag: ServiceTag;
  closure_note?: string;        // NEW
  awarded_at?: string;          // NEW
  closed_at?: string;           // NEW
}

export interface ServiceProvider {
  "user_id": string;  
  "rating_percentage": string;
  "is_online": boolean,
  "lastseen"?: string;
  "isverified": boolean;
  "availability": null,
  "certifications": unknown[],
  "completed_jobs": number,
  "bio": string;
  "created_at": string;
  "updated_at": string;
  "service_tags": {
    service_tag: ServiceTag;
  }[],
  "user": {
    "id": string;
    "full_name": string;
    "email": string;
    "phone_number": string;
    "profile_image_url"?: string;
    "is_active": boolean;
    "created_at": string
  }
};
export interface LeadLocation {
  latitude?: number;
  longitude?: number;
  town?: string;
}

export interface Lead {
  id: string;
  title: string;
  description: string[];
  service_user: User;          // Changed from: requester_details
  service_user_id: string;    // Changed from: requester_id
  status: LeadStatus;
  location?: LeadLocation;
  price: string | null;        // Changed from: budget (number → string)
  tags: ServiceTag[];
  created_at: string;           // Changed from: createdAt (Date → string)
  expires_at: string;           // Changed from: expiresAt (Date → string)
  awarded_provider_id?: string | null;
  awarded_provider?: User;
  service_tag_id?: string;
  service_tag?: ServiceTag;
  lead_type?: string;
  updated_at?: string;
  closure_note?: string;        // NEW
  awarded_at?: string;          // NEW
  closed_at?: string;           // NEW
}


























































