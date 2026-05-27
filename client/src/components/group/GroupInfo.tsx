import React from "react";

interface GroupInfoProps {
  name: string;
  memberCount: number;
}

export const GroupInfo: React.FC<GroupInfoProps> = ({ name, memberCount }) => {
  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold">{name}</h3>
      <p className="text-sm text-gray-600">{memberCount} members</p>
    </div>
  );
};
