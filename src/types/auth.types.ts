export interface User {
  id: number;
  name: string;
  email: string;
  email_verified?: boolean;
  phone_number?: string;
  age?: number | null;
  date_of_birth?: string | null;
  nationality?: string;
  gender?: string;
  has_disability?: boolean | number;
  disability_type?: string | null;
  country?: string;
  address?: string | null;
  city?: string;
  employment_status?: string;
  education_level?: string;
  consent_given?: boolean | number;
  roles?: string[];
  created_at: string;
  updated_at: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  phone_number?: string;
  nationality?: string;
  gender?: string;
  has_disability?: boolean;
  disability_type?: string | null;
  country?: string;
  address?: string;
  city?: string;
  employment_status?: string;
  education_level?: string;
  consent_given: boolean;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    access_token: string;
    token_type: string;
  };
}

export interface PasswordChangeData {
  current_password: string;
  password: string;
  password_confirmation: string;
}

