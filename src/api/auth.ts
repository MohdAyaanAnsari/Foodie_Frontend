import api from "./base";
import type {
  RegisterRequest,
  RegisterResponse,
  VerifyOtpRequest,
  VerifyOtpResponse,
} from "../types/auth";

export const registerUser = async (data: RegisterRequest) => {
  const response = await api.post<RegisterResponse>("/auth/signup", data);
  return response.data;
};

export const verifyOtp = async (data: VerifyOtpRequest) => {
  const response = await api.post<VerifyOtpResponse>(
    "/auth/verifyOtp",
    data
  );

  return response.data;
};
