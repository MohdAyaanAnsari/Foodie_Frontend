import api from "./base";
import type {
  RegisterRequest,
  RegisterResponse,
  LoginRequest,
  LoginResponse,
  LogoutResponse,
  VerifyOtpRequest,
  VerifyOtpResponse,
} from "../types/auth";

export const registerUser = async (data: RegisterRequest) => {
  const response = await api.post<RegisterResponse>("/auth/signup", data);
  return response.data;
};


export const loginUser = async (data: LoginRequest) => {
  const response = await api.post<LoginResponse>(
    "/auth/login",
    data
  );

  return response.data;
};

export const verifyOtp = async (data: VerifyOtpRequest) => {
  const response = await api.post<VerifyOtpResponse>(
    "/auth/verifyOtp",
    data,
  );
  return response.data;
};


export const logout = async ()=> {
  const response = await api.post<LogoutResponse>(
    "/auth/logout",
  );
  return response.data;
}

