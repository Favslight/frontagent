// Auth API Request Types
export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface SignupRequest {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  dob?: string; // Date of birth in YYYY-MM-DD format
  refCode: string; // Referral code
  agreeToTerms: boolean; // Frontend-only validation, not sent to API
}

export interface TwoFactorVerifyRequest {
  otp: string;
  userId?: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  password: string;
}

// Auth API Response Types
export interface AuthResponse {
  statusCode: number;
  success: boolean;
  message?: string;
  data?: {
    role: string;
    user: User;
    token: string;
    refreshToken?: string;
  };
}

export interface User {
  _id: string;
  email: string;
  authType: string;
  createdAt: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  image: string;
  isVerified: boolean;
  role: string;
  updatedAt: string;
  referredBy: string | null;
  code?: string; // Referral code
}

export interface TwoFactorSetupResponse {
  success: boolean;
  message?: string;
  data?: {
    qrCode: string;
    secret: string;
  };
}

export interface GetCurrentUserResponse {
  statusCode: number;
  success: boolean;
  message?: string;
  data: User;
}

export interface ApiError {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}

// Network API Types
export interface NetworkUser {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
  phoneNumber: string;
  role: string;
  isVerified: boolean;
  authType: string;
  referredBy: string;
  code: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface NetworkResponse {
  status: number;
  message: string;
  data: NetworkUser[];
}
