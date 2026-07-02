import axios, { AxiosError } from "axios";
import { Alert } from "react-native";
import { sessionService } from "@/features/auth/services/session";
import { useAuthStore } from "@/features/auth/store/auth.store";

const BASE_APP_URL = `${process.env.EXPO_PUBLIC_API_BASE_URL}/api/v1`;

export const apiClient = axios.create({
  baseURL: BASE_APP_URL,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

// 请求拦截器：自动附加 Authorization token
apiClient.interceptors.request.use(async (config) => {
  const token = await sessionService.getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  console.log(
    `[API] --> ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`,
    config.data ?? ""
  );
  return config;
});

// 响应拦截器：统一错误处理及用户提示
apiClient.interceptors.response.use(
  (response) => {
    console.log(
      `[API] <-- ${response.status} ${response.config.method?.toUpperCase()} ${
        response.config.url
      }`,
      response.data
    );
    return response;
  },
  async (error: AxiosError<{ detail?: string; message?: string }>) => {
    const url = error.config?.url;
    if (error.response) {
      console.log(
        `[API] <-- ${
          error.response.status
        } ${error.config?.method?.toUpperCase()} ${url}`,
        error.response.data
      );
    } else {
      console.log(
        `[API] <-- ERR ${error.config?.method?.toUpperCase()} ${url}`,
        error.message
      );
    }

    if (!error.response) {
      const message =
        error.code === "ECONNABORTED"
          ? "Request timeout, please try again"
          : "Network error, please check your connection";
      Alert.alert("Error", message);
      return Promise.reject(error);
    }

    const { status, data } = error.response;
    const detail = data?.detail || data?.message || "";

    if (status === 401) {
      await sessionService.clearTokens();
      useAuthStore.getState().logout();
    }

    const message = getErrorMessage(status, detail);

    // 通用错误直接在拦截器内弹出提示
    if (shouldShowAlert(status)) {
      Alert.alert("Error", message);
    }

    return Promise.reject(error);
  }
);

/** 哪些错误需要拦截器直接弹出提示（业务侧无需再处理） */
function shouldShowAlert(status: number): boolean {
  return [401, 403, 500, 502, 503].includes(status) || status >= 500;
}

/** 根据 HTTP 状态码返回用户可读的错误信息 */
function getErrorMessage(status: number, detail: string): string {
  switch (status) {
    case 400:
      return detail || "Bad request";
    case 401:
      return "Session expired, please login again";
    case 403:
      return "Access denied";
    case 404:
      return "Resource not found";
    case 422:
      return detail || "Validation failed";
    case 500:
    case 502:
    case 503:
      return "Server error, please try again later";
    default:
      return detail || "Request failed";
  }
}
