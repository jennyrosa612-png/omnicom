import { create } from "zustand";

interface Notification {
  type: "Deposit" | "Withdrawal" | "Investment";
  description: string;
  icon: JSX.Element;
  classNames: string;
  color: string;
}

interface NotificationState {
  notifications: Notification[];
  addNotification: (notification: Notification) => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [],
  addNotification: (notification) =>
    set((state) => ({
      notifications: [notification, ...state.notifications],
    })),
}));