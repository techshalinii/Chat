import { create } from "zustand";
import { persist } from "zustand/middleware";

interface StoreState {
  // Add store state here
}

export const useStore = create<StoreState>()(
  persist(
    (_set) => ({
      // Add store actions here
    }),
    {
      name: "chat-store",
    }
  )
);
