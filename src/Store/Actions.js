import { create } from "zustand";

const useAppStore = create((set) => ({
  actions: [],

  addAction: (action) =>
    set((state) => ({
      actions: [
        ...state.actions,
        {
          id: Date.now(),
          ...action,
        },
      ],
    })),
}));

export default useAppStore;
