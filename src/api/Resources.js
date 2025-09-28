import api from "./api"; 

// 🛍️ Products
export const getProducts = () => api.get("/products");
export const getProductById = (id) => api.get(`/products/${id}`);
export const addProduct = (data) => api.post("/products", data);
export const updateProduct = (id, data) => api.put(`/products/${id}`, data);
export const deleteProduct = (id) => api.delete(`/products/${id}`);

// 👤 Users
export const getUsers = () => api.get("/users");
export const getUserById = (id) => api.get(`/users/${id}`);
export const addUser = (data) => api.post("/users", data);
export const updateUser = (userId, user) => {
  // 🟢 استبعد الحقول اللي مينفعش تتبعت
  const { password, id, accessToken, ...safeUser } = user;

  return api.patch(`/users/${userId}`, safeUser);
};

export const deleteUser = (id) => api.delete(`/users/${id}`);

// 💬 API function
export const addCommentToProduct = async (productId, comment) => {
  // 1. هات المنتج الأول
  const productRes = await api.get(`/products/${productId}`);
  const product = productRes.data;

  // 2. ضيف الكومنت الجديد
  const updatedProduct = {
    ...product,
    comments: [...(product.comments || []), { ...comment, id: Date.now() }],
  };

  // 3. ابعت update للمنتج
  return api.put(`/products/${productId}`, updatedProduct);
};


// ⭐ Reviews
export const addReviewToProduct = (productId, review) =>
  api.post(`/products/${productId}/reviews`, review);
