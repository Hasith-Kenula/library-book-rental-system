import type {
  AuthResponse,
  LoginInput,
  RegisterInput,
  RegisterResponse,
  ResendOTPInput,
  ResendOTPResponse,
  verifyEmailInput,
  VerifyEmailResponse,
} from "../types/auth.types";
import api from "./api";

export const loginUser = async (
  loginData: LoginInput,
): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>("auth/login", loginData);

  return response.data;
};

export const registerUser = async (
  registerData: RegisterInput,
): Promise<RegisterResponse> => {
  const response = await api.post<RegisterResponse>(
    "auth/register",
    registerData,
  );

  return response.data;
};

export const verifyEmailOTP = async (
  verifyData: verifyEmailInput,
): Promise<VerifyEmailResponse> => {
  const response = await api.post<VerifyEmailResponse>(
    "auth/verify-email",
    verifyData,
  );

  return response.data;
};

export const resendVerificationOTP = async (
  resendData: ResendOTPInput,
): Promise<ResendOTPResponse> => {
  const response = await api.post<ResendOTPResponse>(
    "auth/resend-otp",
    resendData,
  );

  return response.data;
};
