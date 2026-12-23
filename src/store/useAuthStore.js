import { create } from "zustand";
import api, { setAccessToken } from "../services/api";
import { disconnectSocket } from "../services/socket";

export const useAuthStore = create((set) => ({
  user: null,
  loading: true,

  checkAuth: async () => {
    try {
      const { data } = await api.post("/auth/refresh");
      setAccessToken(data.accessToken);
      set({ user: data.user, loading: false });
    } catch {
      setAccessToken(null);
      set({ user: null, loading: false });
    }
  },

  register: async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    setAccessToken(data.accessToken);
    set({ user: data.user });
  },

  login: async (payload) => {
    const { data } = await api.post("/auth/login", payload);
    setAccessToken(data.accessToken);
    set({ user: data.user });
  },

  logout: async () => {
    await api.post("/auth/logout").catch(() => {});
    setAccessToken(null);
    disconnectSocket();
    set({ user: null });
  },
}));
