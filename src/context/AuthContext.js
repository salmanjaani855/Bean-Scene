"use client";

import { createContext, useContext, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const AuthContext = createContext();

// The layout reads the cookie on the server and passes the user in, so there's no "loading" flash
export function AuthProvider({ initialUser, children }) {
  const [user, setUser] = useState(initialUser);
  const router = useRouter();

  // ✅ Logout
  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    toast.success("Logged out");
    router.push("/");
    router.refresh();
  };

  return <AuthContext.Provider value={{ user, setUser, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
