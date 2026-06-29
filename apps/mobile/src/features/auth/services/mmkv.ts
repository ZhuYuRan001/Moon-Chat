import type { MMKV } from "react-native-mmkv";

let storage: MMKV | null = null;

function getStorage(): MMKV {
  if (storage) return storage;
  // 懒初始化，避免模块 import 阶段因原生模块未链接而崩溃
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { createMMKV } =
    require("react-native-mmkv") as typeof import("react-native-mmkv");
  storage = createMMKV({ id: "moonchat-session" });
  return storage;
}

export const mmkvStorage = {
  setUser(user: Record<string, unknown>): void {
    getStorage().set("user", JSON.stringify(user));
  },

  getUser<T = Record<string, unknown>>(): T | null {
    const json = getStorage().getString("user");
    if (json == null) return null;
    try {
      return JSON.parse(json) as T;
    } catch {
      return null;
    }
  },

  clearUser(): void {
    getStorage().remove("user");
  },

  clear(): void {
    getStorage().clearAll();
  },
};
