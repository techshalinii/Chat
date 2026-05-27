import React from "react";
import { Link } from "react-router-dom";

export const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-900 text-white h-screen p-6">
      <h2 className="text-xl font-bold mb-8">Menu</h2>
      <nav className="space-y-4">
        <Link to="/chat" className="block hover:bg-gray-800 p-2 rounded">
          Chats
        </Link>
        <Link to="/profile" className="block hover:bg-gray-800 p-2 rounded">
          Profile
        </Link>
        <Link to="/settings" className="block hover:bg-gray-800 p-2 rounded">
          Settings
        </Link>
      </nav>
    </aside>
  );
};
