"use client";

import { api, logoutSession, setAccessToken } from "@/lib/api-client";
import { useSessionStore } from "@/store/use-session-store";

type LoginPayload = {
  email: string;
  password: string;
};

type RegisterPayload = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

type LoginResponse = {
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

function applyLoginResponse(payload: LoginResponse) {
  setAccessToken(payload.access);
  useSessionStore.getState().setCredentials({
    accessToken: payload.access,
    user: payload.user,
  });
}

export async function loginWithPassword(payload: LoginPayload) {
  const response = await api.post<LoginResponse>("/api/users/login/", payload, {
    skipAuthRefresh: true,
  });

  applyLoginResponse(response.data);
  return response.data.user;
}

export async function registerUser(payload: RegisterPayload) {
  await api.post(
    "/api/users/register/",
    payload,
    {
      skipAuthRefresh: true,
    },
  );

  return loginWithPassword({
    email: payload.email,
    password: payload.password,
  });
}

export { logoutSession };
