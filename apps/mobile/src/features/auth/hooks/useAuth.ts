import { useCallback } from "react";
import type { LoginRequest, RegisterRequest } from "../types";
import { useAuthStore } from "../store/auth.store";
import {
  loginApi,
  registerApi,
  refreshApi,
  getMeApi,
  logoutApi,
} from "../api/auth";
import { sessionService } from "../services/session";

export function useAuth() {
  const user = useAuthStore((s) => s.user);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isLoading = useAuthStore((s) => s.isLoading);

  const restoreSession = useCallback(async () => {
    useAuthStore.getState().setLoading(true);
    try {
      const accessToken = await sessionService.getAccessToken();
      const refreshToken = await sessionService.getRefreshToken();
      if (!accessToken || !refreshToken) {
        useAuthStore.getState().setAuthenticated(false);
        useAuthStore.getState().setLoading(false);
        return;
      }
      // Try to get current user with access token
      try {
        const user = await getMeApi(accessToken);
        useAuthStore.getState().setUser({
          ...user,
          email: "",
          created_at: "",
          updated_at: "",
        });
        useAuthStore.getState().setAuthenticated(true);
        useAuthStore.getState().setLoading(false);
        return;
      } catch {
        // Access token expired, try refresh
        try {
          const tokens = await refreshApi(refreshToken);
          await sessionService.saveTokens(
            tokens.access_token,
            tokens.refresh_token
          );
          useAuthStore.getState().setUser(tokens.user);
          useAuthStore.getState().setAuthenticated(true);
          useAuthStore.getState().setLoading(false);
          return;
        } catch {
          await sessionService.clearTokens();
          useAuthStore.getState().setAuthenticated(false);
          useAuthStore.getState().setLoading(false);
          return;
        }
      }
    } catch {
      useAuthStore.getState().setAuthenticated(false);
      useAuthStore.getState().setLoading(false);
    }
  }, []);

  const login = useCallback(async (data: LoginRequest) => {
    const response = await loginApi(data);
    await sessionService.saveTokens(
      response.access_token,
      response.refresh_token
    );
    useAuthStore.getState().setUser(response.user);
    useAuthStore.getState().setAuthenticated(true);
  }, []);

  const register = useCallback(async (data: RegisterRequest) => {
    const response = await registerApi(data);
    await sessionService.saveTokens(
      response.access_token,
      response.refresh_token
    );
    useAuthStore.getState().setUser(response.user);
    useAuthStore.getState().setAuthenticated(true);
  }, []);

  const logout = useCallback(async () => {
    try {
      const accessToken = await sessionService.getAccessToken();
      if (accessToken) {
        await logoutApi(accessToken);
      }
    } catch {
      // Ignore errors during logout
    } finally {
      await sessionService.clearTokens();
      useAuthStore.getState().logout();
    }
  }, []);

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    restoreSession,
  };
}
