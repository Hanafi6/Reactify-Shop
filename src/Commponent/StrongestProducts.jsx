import React, { useEffect, useState } from "react";
import useAuthStore from "../Store/useAuthStore";
import useProductStore from "../Store/useProduct";

export default function StrongestProducts() {
  const { user } = useAuthStore();
  const { products } = useProductStore();
  const [topProducts, setTopProducts] = useState([]);

  useEffect(() => {
    if (user && products.length > 0) {
      getUserTopProducts(user, products);
    }
  }, [user, products]);

  const getUserTopProducts = (user, products) => {
    // لو مفيش favorites نخرج على طول
    if (!user.favorites || user.favorites.length === 0) return;

    // نجيب المنتجات اللي اليوزر عامل لها لايك
    const userFavoriteProducts = products.filter((product) =>
      user.favorites.includes(product.id)
    );

    // نرتبهم حسب عدد اللايكات من الأكبر للأصغر
    const sortedTop = [...userFavoriteProducts]
      .sort((a, b) => (b.likes || 0) - (a.likes || 0))
      .slice(0, 5);

    setTopProducts(sortedTop);
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl mb-4">سله المعجب بهم</h2>
      {topProducts.length > 0 ? (
        <ul className="space-y-2">
          {topProducts.map((product) => (
            <li
              key={product.id}
              className="p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition flex justify-between"
            >
              <span>{product.name}</span>
              <span className="text-green-400">👍 {product.likes || 0}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-400">لم تقم بعمل لايك لأي منتجات حتى الآن.</p>
      )}
    </div>
  );
}
