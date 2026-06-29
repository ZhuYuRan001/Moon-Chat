import * as SecureStore from "expo-secure-store";
import { mmkvStorage } from "./mmkv";
import type { User } from "../types";

const ACCESS_TOKEN_KEY = "moonchat_access_token";
const REFRESH_TOKEN_KEY = "moonchat_refresh_token";

export const sessionService = {
  async saveTokens(accessToken: string, refreshToken: string): Promise<void> {
    await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, accessToken);
    await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken);
  },

  async getAccessToken(): Promise<string | null> {
    return SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
  },

  async getRefreshToken(): Promise<string | null> {
    return SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
  },

  async clearTokens(): Promise<void> {
    await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
    await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
  },

  cacheUser(user: User): void {
    mmkvStorage.setUser(user as unknown as Record<string, unknown>);
  },

  getCachedUser(): User | null {
    return mmkvStorage.getUser<User>();
  },

  clearAll(): void {
    mmkvStorage.clear();
  },
};
