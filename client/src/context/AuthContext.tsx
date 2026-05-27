import React, { useState, useEffect, type ReactNode } from "react";
import { AuthContext, type AuthContextType, type User } from "./auth";
import { authApi } from "@/api/authApi";

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true); // Start loading while we check token

  // On mount: restore session from stored token
  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem("authToken");
      if (!token) {
        setIsLoading(false);
        return;
      }
      try {
        // Token exists — fetch current user from server
        const response = await authApi.me();
        if (response.user) {
          setUser(response.user);
        }
      } catch {
        // Token is invalid/expired — clear it
        localStorage.removeItem("authToken");
      } finally {
        setIsLoading(false);
      }
    };
    restoreSession();
  }, []);

  const login = (userData: User) => setUser(userData);
  const logout = () => {
    localStorage.removeItem("authToken");
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    login,
    logout,
  };

  // Don't render routes until we know whether user is authenticated
  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-10 h-10 border-4 border-slate-800 border-t-blue-500 rounded-full animate-spin" />
          <p className="text-slate-400 text-sm font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
