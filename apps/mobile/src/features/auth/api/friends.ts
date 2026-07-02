import type { Friend, FriendRequest, FriendRequestWithUser } from "../types";
import { apiClient } from "@/lib/api/client";

export async function sendFriendRequestApi(
  toUserId: string
): Promise<FriendRequest> {
  const res = await apiClient.post("/friends/request", {
    to_user_id: toUserId,
  });
  return res.data;
}

export async function acceptFriendRequestApi(
  requestId: string
): Promise<FriendRequest> {
  const res = await apiClient.post(`/friends/${requestId}/accept`);
  return res.data;
}

export async function rejectFriendRequestApi(
  requestId: string
): Promise<FriendRequest> {
  const res = await apiClient.post(`/friends/${requestId}/reject`);
  return res.data;
}

export async function getFriendRequestsApi(): Promise<
  FriendRequestWithUser[]
> {
  const res = await apiClient.get("/friends/requests");
  return res.data;
}

export async function getFriendsApi(): Promise<Friend[]> {
  const res = await apiClient.get("/friends");
  return res.data;
}
