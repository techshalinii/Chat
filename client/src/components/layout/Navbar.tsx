import React from "react";
import { useAuth } from "@/hooks/useAuth";

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">Chat App</h1>
        <div className="flex items-center gap-4">
          {user && <span className="text-gray-700">{user.username}</span>}
          {user && (
            <button onClick={logout} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};
