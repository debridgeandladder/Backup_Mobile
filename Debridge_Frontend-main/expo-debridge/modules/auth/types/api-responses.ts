import { UserRole } from "./user";

export type userInfoResponse = {
  id: string;
  role:UserRole;
  full_name: string;
  email: string;
  phone_number: string | null;
  profile_image_url: string | null;
  is_active: boolean;
  phoneverified: boolean;
  emailverified: boolean;
  lastloginat: string | null;
  googleid: string | null;
  facebookid: string | null;
  created_at: string;
  updated_at: string;
};

export type SignupResponse = {
  status: string;
  message: string;
  data: {
    token: string;
    user: userInfoResponse;
    verificationStatus: {
      emailverified: boolean;
      phoneverified: boolean;
      isActive: boolean;
    };
  };
};

export type LoginResponse = {
  status: 'string',
  data: {
    user: userInfoResponse;
    token: string;
    refreshToken: string;
  }
};

export type ProfileResponse = {
  status: 'success' | string;
  data: {
    id: string;
    email: string;
    full_name: string;
    phone_number: string;
    role: string;
    is_active: boolean;
    emailverified: boolean;
    phoneverified: boolean;
    created_at: string;
    updated_at: string;
    profile_image_url: string | null;
    lastloginat: string | null;
  };
};

