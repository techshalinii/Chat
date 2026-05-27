import React from "react";
import { Avatar } from "@/components/ui/Avatar";

interface ProfileCardProps {
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ username, email, avatar, bio }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <Avatar src={avatar} alt={username} size="lg" className="mx-auto mb-4" />
      <h2 className="text-2xl font-bold text-center">{username}</h2>
      <p className="text-gray-600 text-center">{email}</p>
      {bio && <p className="text-gray-600 text-center mt-4">{bio}</p>}
    </div>
  );
};
