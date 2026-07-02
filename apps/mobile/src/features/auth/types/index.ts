export type User = {
  id: string;
  username: string;
  email: string;
  avatar: string | null;
  bio: string | null;
  created_at: string;
  updated_at: string;
};

export type UserProfile = {
  id: string;
  username: string;
  avatar: string | null;
  bio: string | null;
};

export type UserDetail = UserProfile & {
  created_at: string;
  friend_status: "self" | "friend" | "pending_sent" | "pending_received" | "none";
};

export type AuthTokens = {
  access_token: string;
  refresh_token: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  email: string;
  username: string;
  password: string;
};

export type AuthResponse = AuthTokens & {
  user: User;
};

export type ProfileUpdateRequest = {
  nickname?: string;
  bio?: string;
  avatar?: string;
};

export type SearchResponse = {
  items: UserProfile[];
  total: number;
  limit: number;
  offset: number;
};

export type FriendRequest = {
  id: string;
  from_user_id: string;
  to_user_id: string;
  status: "pending" | "accepted" | "rejected" | "canceled";
  created_at: string;
};

export type FriendRequestWithUser = FriendRequest & {
  from_username: string;
  from_avatar: string | null;
};

export type Friend = {
  id: string;
  user_id: string;
  friend_id: string;
  created_at: string;
  username: string;
  avatar: string | null;
  bio: string | null;
};
