import { create } from "zustand";
import api from "../api/api"; // axios instance مثلًا

const useNotificationStore = create((set, get) => ({
  notifications: [],
  loading: false,

  // 🔹 جلب الإشعارات
  fetchNotifications: async () => {
    set({ loading: true });
    try {
      const res = await api.get(`/notifications`)
      set({ notifications: res.data, loading: false });
    } catch (err) {
      console.error("Error fetching notifications", err);
      set({ loading: false });
    }
  },

  // 🔹 إنشاء إشعار جديد
  addNotification: async (notif) => {
    try {
      const res = await api.post("/notifications", notif);
      set((state) => ({
        notifications: [res.data, ...state.notifications],
      }));
    } catch (err) {
      console.error("Error adding notification", err);
    }
  },

  // 🔹 تحديث حالة الإشعار (مثلاً لما المستخدم يشوفه)
  markAsSeen: async (id) => {
    try {
      await api.patch(`/notifications/${id}`, { seen: true })
      set((state) => ({
        notifications: state.notifications.map((n) =>
          n.id === id ? { ...n, seen: true } : n
        ),
      }));
    } catch (err) {
      console.error("Error updating notification", err);
    }
  },

  // 🔹 حذف إشعار لو عايز (اختياري)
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
