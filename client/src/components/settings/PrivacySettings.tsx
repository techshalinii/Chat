import React, { useState } from "react";

export const PrivacySettings: React.FC = () => {
  const [isPrivate, setIsPrivate] = useState(false);
  const [allowMessages, setAllowMessages] = useState(true);

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Privacy</h3>
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={isPrivate} onChange={(e) => setIsPrivate(e.target.checked)} />
        Private Account
      </label>
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={allowMessages} onChange={(e) => setAllowMessages(e.target.checked)} />
        Allow Messages
      </label>
    </div>
  );
};
