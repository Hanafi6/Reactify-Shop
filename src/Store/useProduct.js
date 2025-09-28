import { create } from "zustand";
import api from "../api/api"; // اللي عاملينه بالـ axios
import { addCommentToProduct } from "../api/Resources";

const useProductStore = create((set, get) => ({
  products: [],
  loading: false,
  error: null,
  isModale:false,
  isEditing:false,
  addComentModal:false,
  FavoretProducts:[],
  PayedProducts:[],
  selectedProduct:null,
  
  setSelectedProduct: (product) => {
    set({ selectedProduct: product });
  },

  setIsEditing:(value) => {
    set({isEditing:value});
  },

  setFavoretProducts:(products) => {
    set({FavoretProducts:products})
  },

  setPayedProducts:(products) => {
    set({PayedProducts:products})
  },

  setIsModale:(value,comnetmodal) => {
    set({isModale:value,addComentModal:comnetmodal})
  },

addComents: async (id, newComment, userId) => {
  const prevProducts = get().products;
  const newCommentObj = {
    text: newComment,
    date: new Date().toISOString(),
    userId,
    productId: id, // لازم يروح مع الكومنت عشان نعرف تبع أنهي منتج
  };

  
  if (newComment.length <= 0) return;

  // ✅ Optimistic UI update
  set((state) => {
    const updatedProducts = state.products.map((p) =>
      p.id === id
        ? { ...p, comments: [...(p.comments || []), newCommentObj] }
        : p
    );

    const UpdateProduct = updatedProducts.find(p => p.id === id) || null;

    state.setSelectedProduct(UpdateProduct);
    return { products: updatedProducts }; 
  });

  try {
    // ✅ Send comment to server
    await addCommentToProduct(id, newCommentObj);

  } catch (error) {

    // ❌ Rollback if error
    set({ products: prevProducts });
    console.log("🔄 Rolled back state:", prevProducts);
  }
},


  CreateProduct:(rule,newProduct) => {
    if(rule === 'admin'){
      set({ products: [...get().products, newProduct] });
    }
    // Create new product In DataBase
  },

  // ✅ جلب المنتجات
  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.get("/products");
      set({ products: res.data, loading: false });
    } catch (err) {
      set({ error: "فشل تحميل المنتجات", loading: false });
    }
  },

  // ✅ إضافة منتج
  addProduct: async (newProduct) => {
    try {
      const res = await api.post("/products", newProduct);
      set({ products: [...get().products, res.data] });
    } catch (err) {
      set({ error: "فشل إضافة المنتج" });
    }
  },

  // ✅ تحديث منتج
  updateProduct: async (id, updatedData) => {
    try {
      const productRes = await api.put(`/products/${id}`,updatedData);
      
        set({
          products: get().products.map((p) =>
            p.id === id ? productRes.data : p
          ),
        });
    } catch (err) {
      set({ error: "فشل تحديث المنتج" });
    }
  },

  // ✅ حذف منتج
  deleteProduct: async (id) => {
    try {
      await api.delete(`/products/${id}`);
      set({
        products: get().products.filter((p) => p.id !== id),
      });
    } catch (err) {
      set({ error: "فشل حذف المنتج" });
    }
  },
}));

export default useProductStore;
