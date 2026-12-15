export interface User {
  id: string;
  name: string;
  email: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface verifyEmailInput {
  email: string;
  otp: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  data: {
    email: string;
    expiresIn: number;
  };
}

export interface VerifyEmailResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
  };
}

export interface ResendOTPInput {
  email: string;
}

export interface ResendOTPResponse {
  success: boolean;
  message: string;
  data: {
    email: string;
    expiresIn: number;
  };
}

export type ProfileResponse = Omit<AuthResponse, "data"> & {
  data: {
    user: User;
  };
};

export interface AuthContexType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (loginDate: LoginInput) => Promise<void>;
  logout: () => void;
}
