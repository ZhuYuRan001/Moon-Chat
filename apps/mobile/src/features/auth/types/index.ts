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
