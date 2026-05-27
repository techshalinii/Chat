import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface CreateGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateGroup: (name: string, members: string[]) => void;
}

export const CreateGroupModal: React.FC<CreateGroupModalProps> = ({ isOpen, onClose, onCreateGroup }) => {
  const [groupName, setGroupName] = useState("");

  const handleCreate = () => {
    if (groupName.trim()) {
      onCreateGroup(groupName, []);
      setGroupName("");
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create Group">
      <Input
        type="text"
        placeholder="Group Name"
        value={groupName}
        onChange={(e) => setGroupName(e.target.value)}
        label="Group Name"
      />
      <Button onClick={handleCreate} className="w-full mt-4">
        Create
      </Button>
    </Modal>
  );
};
