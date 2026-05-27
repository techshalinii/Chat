import React from "react";

interface UserBioProps {
  bio: string;
}

export const UserBio: React.FC<UserBioProps> = ({ bio }) => {
  return <p className="text-gray-600 text-center py-4">{bio}</p>;
};
