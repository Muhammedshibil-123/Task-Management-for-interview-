"use client";

import axios, { type AxiosError, type AxiosResponse } from "axios";
import { useSessionStore } from "@/store/use-session-store";

const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

type SessionPayload = {
  access: string;
  user: {
    id: number;
    name: string;
    email: string;
    username: string;
    role: string;
    status: string;
    isActive: boolean;
  };
};

let accessTokenInMemory: string | null = null;
let refreshPromise: Promise<string | null> | null = null;
let bootstrapPromise: Promise<void> | null = null;

export const api = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true,
});

export function setAccessToken(token: string | null) {
  accessTokenInMemory = token;
}

function applySession(payload: SessionPayload) {
  setAccessToken(payload.access);
  useSessionStore.getState().setCredentials({
    accessToken: payload.access,
    user: payload.user,
  });
}

function clearSession() {
  setAccessToken(null);
  useSessionStore.getState().logout();
}

async function refreshSessionInternal() {
  const response = await api.post<
    SessionPayload,
    AxiosResponse<SessionPayload>,
    Record<string, never>
  >(
    "/api/users/token/refresh/",
    {},
    {
      skipAuthRefresh: true,
    },
  );

  applySession(response.data);
  return response.data.access;
}

api.interceptors.request.use((config) => {
  if (accessTokenInMemory) {
    config.headers.Authorization = `Bearer ${accessTokenInMemory}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config;

    if (
      !originalRequest ||
      error.response?.status !== 401 ||
      originalRequest.skipAuthRefresh ||
      originalRequest._retry
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      refreshPromise ??= refreshSessionInternal();
      const newAccessToken = await refreshPromise;

      if (!newAccessToken) {
        throw error;
      }

      originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
      return api(originalRequest);
    } catch (refreshError) {
      clearSession();

      if (typeof window !== "undefined") {
        const isAuthRoute =
          window.location.pathname === "/login" ||
          window.location.pathname === "/register";

        if (!isAuthRoute) {
          window.location.assign("/login");
        }
      }

      return Promise.reject(refreshError);
    } finally {
      refreshPromise = null;
    }
  },
);

export async function bootstrapSession() {
  if (bootstrapPromise) {
    return bootstrapPromise;
  }

  bootstrapPromise = (async () => {
    try {
      await refreshSessionInternal();
    } catch {
      clearSession();
    } finally {
      useSessionStore.getState().finishInitialLoad();
      bootstrapPromise = null;
    }
  })();

  return bootstrapPromise;
}

export async function logoutSession() {
  try {
    await api.post(
      "/api/users/logout/",
      {},
      {
        skipAuthRefresh: true,
      },
    );
  } finally {
    clearSession();
  }
}
