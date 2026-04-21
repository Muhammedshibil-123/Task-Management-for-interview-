"use client";

import { useEffect } from "react";
import { bootstrapSession } from "@/lib/api-client";

export function AuthBootstrap() {
  useEffect(() => {
    void bootstrapSession();
  }, []);

  return null;
}
