import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  UserProfile,
} from "../types";
import { apiClient } from "@/lib/api/client";

export async function loginApi(data: LoginRequest): Promise<AuthResponse> {
  const res = await apiClient.post("/auth/login", data);
  return res.data;
}

export async function registerApi(
  data: RegisterRequest
): Promise<AuthResponse> {
  const res = await apiClient.post("/auth/register", data);
  return res.data;
}

export async function refreshApi(
  refreshToken: string
): Promise<AuthResponse> {
  const res = await apiClient.post("/auth/refresh", {
    refresh_token: refreshToken,
  });
  return res.data;
}

export async function getMeApi(): Promise<UserProfile> {
  const res = await apiClient.get("/users/me");
  return res.data;
}

export async function logoutApi(): Promise<void> {
  await apiClient.post("/auth/logout");
}
