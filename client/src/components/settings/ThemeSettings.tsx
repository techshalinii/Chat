import React, { useState } from "react";

export const ThemeSettings: React.FC = () => {
  const [theme, setTheme] = useState("light");

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Theme</h3>
      <select value={theme} onChange={(e) => setTheme(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg">
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="auto">Auto</option>
      </select>
    </div>
  );
};
