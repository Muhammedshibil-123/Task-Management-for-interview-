"use client";

import { create } from "zustand";

type SessionUser = {
  id: number;
  name: string;
  email: string;
  username: string;
  role: string;
  status: string;
  isActive: boolean;
};

type SessionState = {
  hasHydrated: boolean;
  isAuthenticated: boolean;
  accessToken: string | null;
  user: SessionUser | null;
  setCredentials: (payload: {
    accessToken: string;
    user: SessionUser;
  }) => void;
  finishInitialLoad: () => void;
  logout: () => void;
};

export const useSessionStore = create<SessionState>()((set) => ({
  hasHydrated: false,
  isAuthenticated: false,
  accessToken: null,
  user: null,
  setCredentials: ({ accessToken, user }) =>
    set({
      hasHydrated: true,
      isAuthenticated: true,
      accessToken,
      user,
    }),
  finishInitialLoad: () =>
    set((state) => ({
      hasHydrated: true,
      isAuthenticated: state.isAuthenticated,
      accessToken: state.accessToken,
      user: state.user,
    })),
  logout: () =>
    set({
      hasHydrated: true,
      isAuthenticated: false,
      accessToken: null,
      user: null,
    }),
}));
