import { router } from "expo-router";
import { createContext, useContext, useMemo, useState } from "react";

type User = { emailId: string; password: string } | null;

type AuthContextType = {
  user: User;
  signIn: (user: User) => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(null);

  const value = useMemo(
    () => ({
      user,
      signIn: (u: User) => {
        if (u?.emailId === 'admin@savorly.com' && u.password === 'password') {
          setUser(u);
          router.replace("/(tabs)");
        }},
      signOut: () => {
        setUser(null);
        router.replace("/(auth)");
      },
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}