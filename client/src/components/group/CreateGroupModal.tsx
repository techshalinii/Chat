import React, { useState } from "react";
import {
  Users,
  Sparkles,
  X,
} from "lucide-react";

import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface CreateGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateGroup: (
    name: string,
    members: string[]
  ) => void;
}

export const CreateGroupModal: React.FC<
  CreateGroupModalProps
> = ({
  isOpen,
  onClose,
  onCreateGroup,
}) => {
  const [groupName, setGroupName] =
    useState("");

  const handleCreate = () => {
    if (!groupName.trim()) return;

    onCreateGroup(groupName.trim(), []);

    setGroupName("");
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title=""
    >
      <div className="space-y-6">
        
        {/* Header */}
        <div className="text-center">
          
          {/* Icon */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20">
            <Users size={28} />
          </div>

          {/* Title */}
          <div className="mt-5 space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Create New Group
            </h2>

            <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Start a group conversation with your
              friends and teammates.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-5">
          
          {/* Group Name */}
          <div className="relative">
            
            <div className="pointer-events-none absolute left-4 top-[42px] z-10 text-slate-400">
              <Sparkles size={18} />
            </div>

            <Input
              type="text"
              placeholder="Enter group name..."
              value={groupName}
              onChange={(e) =>
                setGroupName(e.target.value)
              }
              label="Group Name"
              className="h-12 rounded-2xl pl-11 text-sm sm:text-base"
            />
          </div>

          {/* Preview */}
          {groupName.trim() && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
              
              <p className="mb-3 text-xs font-medium uppercase tracking-wide text-slate-500">
                Preview
              </p>

              <div className="flex items-center gap-3">
                
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-sm font-bold text-white">
                  {groupName
                    .split(" ")
                    .map((word) =>
                      word.charAt(0)
                    )
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {groupName}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    New Group
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3 sm:flex-row">
          
          {/* Cancel */}
          <button
            type="button"
            onClick={onClose}
            className="flex h-12 flex-1 items-center justify-center rounded-2xl border border-slate-200 bg-white text-sm font-medium text-slate-700 transition-all duration-200 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Cancel
          </button>

          {/* Create */}
          <Button
            onClick={handleCreate}
            disabled={!groupName.trim()}
            className="h-12 flex-1 rounded-2xl text-sm font-medium"
          >
            Create Group
          </Button>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-center gap-2 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <Users size={14} />
          <span>
            You can add members after creating the
            group
          </span>
        </div>
      </div>
    </Modal>
  );
};