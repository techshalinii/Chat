import React from "react";

interface Member {
  id: string;
  name: string;
  avatar?: string;
}

interface GroupMembersProps {
  members: Member[];
}

export const GroupMembers: React.FC<GroupMembersProps> = ({ members }) => {
  return (
    <div className="space-y-2">
      {members.map((member) => (
        <div key={member.id} className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded">
          <img src={member.avatar || "https://via.placeholder.com/32"} alt={member.name} className="w-8 h-8 rounded-full" />
          <span>{member.name}</span>
        </div>
      ))}
    </div>
  );
};
