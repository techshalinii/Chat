import React, { useState } from "react";

export const NotificationSettings: React.FC = () => {
  const [notifications, setNotifications] = useState(true);
  const [sound, setSound] = useState(true);

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Notifications</h3>
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} />
        Enable Notifications
      </label>
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} />
        Enable Sound
      </label>
    </div>
  );
};
