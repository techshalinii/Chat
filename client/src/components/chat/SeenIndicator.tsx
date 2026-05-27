import React from "react";

interface SeenIndicatorProps {
  seen: boolean;
  delivered: boolean;
}

export const SeenIndicator: React.FC<SeenIndicatorProps> = ({ seen, delivered }) => {
  return (
    <span className="text-xs text-gray-500">
      {seen ? "✓✓" : delivered ? "✓" : ""}
    </span>
  );
};
