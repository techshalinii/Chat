import React from "react";

interface GroupAvatarProps {
  name: string;
  avatarUrl?: string;
  size?: "sm" | "md" | "lg";
}

export const GroupAvatar: React.FC<GroupAvatarProps> = ({ name, avatarUrl, size = "md" }) => {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  };

  return (
    <div className={`${sizeClasses[size]} bg-blue-600 rounded-full flex items-center justify-center text-white font-bold`}>
      {avatarUrl ? <img src={avatarUrl} alt={name} className="rounded-full w-full h-full object-cover" /> : name.charAt(0).toUpperCase()}
    </div>
  );
};
