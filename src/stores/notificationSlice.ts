import type { StateCreator } from "zustand";
import type { FavoritesSlice } from "./favoriteSlice";

type Notification = {
  text: string;
  error: boolean;
  show: boolean;
};

export type NotificationSlice = {
  notification: Notification;
  showNotification: (payload: Omit<Notification, "show">) => void;
  hideNotification: () => void;
};

export const createNotificationSlice: StateCreator<
  NotificationSlice & FavoritesSlice,
  [],
  [],
  NotificationSlice
> = (set, get) => ({
  notification: {
    text: "",
    error: false,
    show: false,
  },
  showNotification: (payload) => {
    set({
      notification: {
        text: payload.text,
        error: payload.error,
        show: true,
      },
    });
    setTimeout(() => {
      get().hideNotification();
    }, 5000);
  },
  hideNotification: () => {
    set({
      notification: {
        text: "",
        error: false,
        show: false,
      },
    });
  },
});
