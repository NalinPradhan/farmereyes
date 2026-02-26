"use client";

import React from "react";
import { subscribeToAuth, type AuthState } from "@/lib/firebase/auth";
import { isFirebaseConfigured } from "@/lib/firebase/client";

type AuthContextValue = {
  state: AuthState;
};

const AuthContext = React.createContext<AuthContextValue | undefined>(
  undefined,
);

export function useAuth() {
  const value = React.useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used within <Providers />");
  return value;
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<AuthState>({
    status: "loading",
    user: null,
  });

  React.useEffect(() => {
    if (!isFirebaseConfigured()) {
      setState({ status: "signed-out", user: null });
      return;
    }
    const unsubscribe = subscribeToAuth(setState);
    return unsubscribe;
  }, []);

  const value = React.useMemo<AuthContextValue>(() => ({ state }), [state]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
