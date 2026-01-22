import { ServiceProvider } from "@/modules/auth/types";

export type PublicServiceProviderProfile = {
  user_id: string;
  bio: string;
  certifications: string[];
  completed_jobs: number;
  created_at: string;
  updated_at: string;
  is_online: boolean;
  isverified: boolean;
  lastseen: string | null;
  rating_percentage: string;
  availability: any; // Replace with a more specific type if available
  user: ServiceProvider
};
// Profile-related type definitions
export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phoneNumber?: string;
  profileImageUrl?: string;
  role: 'service_user' | 'service_provider' | 'admin';
  isActive: boolean;
  emailVerified: boolean;
  phoneVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ServiceProviderProfile extends UserProfile {
  bio?: string;
  services: string[];
  availability: {
    isAvailable: boolean;
    workingHours: {
      start: string;
      end: string;
    };
    workingDays: number[]; // 0-6 (Sunday-Saturday)
  };
  location: {
    address: string;
    coordinates: {
      latitude: number;
      longitude: number;
    };
  };
  rating: number;
  totalJobs: number;
  kycStatus: 'pending' | 'verified' | 'rejected';
}

export interface ProfileUpdateData {
  fullName?: string;
  phoneNumber?: string;
  profileImageUrl?: string;
  bio?: string;
  services?: string[];
  availability?: {
    isAvailable: boolean;
    workingHours: {
      start: string;
      end: string;
    };
    workingDays: number[];
  };
  location?: {
    address: string;
    coordinates: {
      latitude: number;
      longitude: number;
    };
  };
}

export interface ServiceTag {
  id: string;
  name: string;
  description: string | null;
  created_at: string;
}

// Provider Service Tags types
export interface ProviderServiceTag extends ServiceTag {
  provider_id: string;
  created_at: string;
}

export interface SetProviderTagsRequest {
  tagIds: string[];
}

export interface AddProviderTagsRequest {
  tagIds: string[];
}

export interface RemoveProviderTagsRequest {
  tagIds: string[];
}

export type SectionDataItem = {
  label: string;
  value?: string;
  type?: "boolean" | string;
  color?: any;
  icon?: string;
  onPress?: () => void;
};


