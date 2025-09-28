import { create } from "zustand";
import api from "../api/api";
import { jwtDecode } from "jwt-decode";
import { updateProduct, updateUser as udu } from "../api/Resources";
import useProductStore from "./useProduct";

const useAuthStore = create((set) => ({
  token: localStorage.getItem("token") || null,
  user: null,
  err: null,

  login: async (email, password) => {
    try {
      const res = await api.post("/login", { email, password });

      // نحفظ التوكن
      localStorage.setItem("token", res.data.accessToken);
      api.defaults.headers.common["Authorization"] = `Bearer ${res.data.accessToken}`;
      set({
        token: res.data.accessToken,
        user: res.data.user,
      });

      return true;
    } catch (err) {
      console.log(err)
      set({ err: err.response.data });
      return false;
    }
  },

  GetUser: async (token) => {
    const decoded = token && jwtDecode(token) || null;
    const res = await api.get('/users');
    const newUser = res.data.find(u => u.id == decoded.sub);
    set({ user: newUser });
  },

  logout: () => {
    localStorage.removeItem("token");
    delete api.defaults.headers.common["Authorization"];

    set({
      token: null,
      user: null,
    });
  },

  AddFavorite: (productId, userId, user, product) => {
    const { updateProduct, setFavoretProducts, FavoretProducts, products } = useProductStore.getState();
    if (!user) return;

    const currentProductFavorites = product.favorites || [];

    let newFavorites;
    let newProductFavorites;

    if (user.favorites?.includes(productId)) {
      newFavorites = user.favorites.filter((e) => e !== productId);
      newProductFavorites = currentProductFavorites.filter((id) => id !== userId);
    } else {
      newFavorites = [...(user.favorites || []), productId];
      newProductFavorites = [...currentProductFavorites, userId];
    }

    const { password, ...safeUser } = user;

    const newUser = {
      ...safeUser,
      favorites: newFavorites,
    };

    const updatedProduct = {
      ...product,
      favorites: newProductFavorites,
    };

    // ✅ تحديث المنتج في الـ store
    updateProduct(updatedProduct.id, updatedProduct);

    // ✅ إعادة حساب الـ FavoretProducts
    setFavoretProducts(products.filter((p) => newUser.favorites.includes(p.id)));



    // ✅ تحديث اليوزر
    set((state) => ({
      user: newUser,
    }));

    return udu(userId, newUser);
  },

  updateUser: async (id, updatedData) => {
    try {
      udu(id, updatedData); // تحديث في الداتا بيز

      set((state) => ({
        user: state.user?.id === id ? updatedData : state.user,
      }));

      return updatedData;
    } catch (err) {
      set({ err: "فشل تحديث المستخدم" });
      console.error("❌ updateUser error:", err);
    }
  },


  removeProductFromCart: (productId) => {
    const { user, token } = useAuthStore.getState();
    if (!user || !token) return;

    const updatedCart = user.cart.filter(item => item.productId !== productId);
    const updatedUser = { ...user, cart: updatedCart };

    // تحديث اليوزر في الستيت
    useAuthStore.getState().updateUser(user.id, updatedUser);

    return udu(user.id, updatedUser);
  },
}));

export default useAuthStore;
