import React from "react";
import { Check, CheckCheck, Clock3 } from "lucide-react";

interface SeenIndicatorProps {
  seen: boolean;
  delivered: boolean;
  pending?: boolean;
}

export const SeenIndicator: React.FC<
  SeenIndicatorProps
> = ({
  seen,
  delivered,
  pending = false,
}) => {
  return (
    <div
      className="flex items-center"
      title={
        pending
          ? "Sending..."
          : seen
          ? "Seen"
          : delivered
          ? "Delivered"
          : "Sent"
      }
    >
      {/* Sending */}
      {pending ? (
        <Clock3
          size={14}
          className="text-slate-400 animate-pulse"
        />
      ) : seen ? (
        /* Seen */
        <CheckCheck
          size={16}
          className="text-violet-400"
        />
      ) : delivered ? (
        /* Delivered */
        <CheckCheck
          size={16}
          className="text-slate-400"
        />
      ) : (
        /* Sent */
        <Check
          size={15}
          className="text-slate-400"
        />
      )}
    </div>
  );
};