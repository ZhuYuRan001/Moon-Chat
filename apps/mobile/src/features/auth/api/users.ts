import type {
  ProfileUpdateRequest,
  SearchResponse,
  User,
  UserDetail,
} from "../types";
import { apiClient } from "@/lib/api/client";

export async function searchUsersApi(
  q: string,
  limit = 20,
  offset = 0
): Promise<SearchResponse> {
  const res = await apiClient.get("/users/search", {
    params: { q, limit, offset },
  });
  return res.data;
}

export async function getUserDetailApi(userId: string): Promise<UserDetail> {
  const res = await apiClient.get(`/users/${userId}`);
  return res.data;
}

export async function updateProfileApi(
  data: ProfileUpdateRequest
): Promise<User> {
  const res = await apiClient.patch("/users/me", data);
  return res.data;
}

export async function uploadAvatarApi(
  formData: FormData
): Promise<{ avatar_url: string }> {
  const res = await apiClient.post("/users/avatar", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}
