import React, { useState } from "react";
import { Sidebar } from "./Sidebar";

export const MobileSidebar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-40 p-2 bg-gray-900 text-white rounded"
      >
        ☰
      </button>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-30"
          onClick={() => setIsOpen(false)}
        >
          <Sidebar />
        </div>
      )}
    </>
  );
};
