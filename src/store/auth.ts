import { create } from "zustand";

const STORAGE_KEY = "token";

type AuthState = {
  token: string | null;
  setToken: (token: string) => void;
  clearToken: () => void;
};

// Reads the `exp` claim without verifying the signature; the gateway still does the real check.
function isExpired(token: string) {
  try {
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return typeof payload.exp === "number" && payload.exp * 1000 <= Date.now();
  } catch {
    return true;
  }
}

function storedToken() {
  const token = localStorage.getItem(STORAGE_KEY);
  if (token && isExpired(token)) {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
  return token;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: storedToken(),
  setToken: (token) => {
    localStorage.setItem(STORAGE_KEY, token);
    set({ token });
  },
  clearToken: () => {
    localStorage.removeItem(STORAGE_KEY);
    set({ token: null });
  },
}));
