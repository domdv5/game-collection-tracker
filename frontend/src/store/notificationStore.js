import { create } from "zustand";

const useNotificationStore = create((set) => ({
  open: false,
  notification: { type: "", text: "" },
  setNotification: (notification) => set({ notification }),
  setOpen: (open) => set({ open }),
}));

export default useNotificationStore;
