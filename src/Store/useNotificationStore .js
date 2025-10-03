import { create } from "zustand";
import api from "../api/api"; // axios instance مثلًا

const useNotificationStore = create((set, get) => ({
  notifications: [],
  loading: false,

  // 🔹 جلب الإشعارات
  fetchNotifications: async () => {
    set({ loading: true });
    try {
      const res = await api.get(`/notifications`);
      set({ notifications: res.data, loading: false });
    } catch (err) {
      console.error("Error fetching notifications", err);
      set({ loading: false });
    }
  },

  // 🔹 إنشاء إشعار جديد (Dynamic)
  addNotification: async ({
    type,
    message,
    userId,
    productId = null,
    targetPage = null,
    forRoles = ["user"], // ["admin"] أو ["user", "admin"]
    seenBy = [],
    extra = {},
  }) => {
    const newNotif = {
      type,
      message,
      userId,
      productId,
      targetPage,
      for: forRoles,
      seenBy: seenBy.length
        ? seenBy
        : forRoles.map((role) => ({ role, id: null, seen: false })), // لو مش مبعوتة
      extra,
      createdAt: new Date().toISOString(),
    };

    try {
      const res = await api.post("/notifications", newNotif);
      set((state) => ({
        notifications: [res.data, ...state.notifications],
      }));
    } catch (err) {
      console.error("Error adding notification", err);
    }
  },

  // 🔹 تحديث حالة الإشعار (Mark as Seen by role + userId/adminId)
  markAsSeen: async (id, role, viewerId) => {
    try {
      const state = get();
      const notif = state.notifications.find((n) => n.id === id);
      if (!notif) return;

      let updatedSeenBy = [...(notif.seenBy || [])];

      const idx = updatedSeenBy.findIndex(
        (s) => s.role === role && s.id === viewerId
      );

      if (idx >= 0) {
        if (updatedSeenBy[idx].seen) return; // ✅ خلاص متشاف قبل كده
        updatedSeenBy[idx] = {
          ...updatedSeenBy[idx],
          seen: true,
          date: new Date().toISOString(),
        };
      } else {
        // ✅ لو مفيش entry أضف واحد
        updatedSeenBy.push({
          role,
          id: viewerId,
          seen: true,
          date: new Date().toISOString(),
        });
      }

      const updatedNotif = { ...notif, seenBy: updatedSeenBy };

      await api.patch(`/notifications/${id}`, updatedNotif);

      set((state) => ({
        notifications: state.notifications.map((n) =>
          n.id === id ? updatedNotif : n
        ),
      }));
    } catch (err) {
      console.error("Error updating notification", err);
    }
  },

  // 🔹 حذف إشعار
  removeNotification: async (id) => {
    try {
      await api.delete(`/notifications/${id}`);
      set((state) => ({
        notifications: state.notifications.filter((n) => n.id !== id),
      }));
    } catch (err) {
      console.error("Error deleting notification", err);
    }
  },
}));

export default useNotificationStore;
