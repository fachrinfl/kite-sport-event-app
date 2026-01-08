

import { initializeAuth } from "@/src/features/auth/services/auth-service";
import React, { useEffect } from "react";

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  useEffect(() => {

    initializeAuth();
  }, []);

  return <>{children}</>;
}
