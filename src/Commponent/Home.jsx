import React, { useEffect, useState } from "react";
import useAuthStore from "../Store/useAuthStore";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
import useProductStore from "../Store/useProduct";
import { motion, AnimatePresence } from "framer-motion";
import SelectTree from "./SelectedTree";

export default function Home() {
  const { user, token, GetUser } = useAuthStore();
  const [stats, setStats] = useState({ users: 0, products: 0 });
  const [activeTab, setActiveTab] = useState("overview");
  const navigate = useNavigate();
  const { products, FavoretProducts, setFavoretProducts } = useProductStore();

  const [selects, setSelects] = useState([
    { Key: "Liked", content: [] },
    { Key: "Payed", content: [] },
  ]);

  // ✅ تحديد المنتجات اللي المستخدم عاملها لايك
  useEffect(() => {
    setFavoretProducts(
      products.filter((p) => user?.favorites?.includes(p.id)) || []
    );
  }, [user]);

  // ✅ تحديد المنتجات اللي تم شراؤها (Payed)
  useEffect(() => {
    const payedProducts =
      user?.cart
        ?.map((item) => {
          const product = products.find((p) => p.id === item.productId);
          return product ? { ...product, quantity: item.quantity } : null;
        })
        .filter(Boolean) || [];

    setSelects([
      { Key: "Liked", content: FavoretProducts },
      { Key: "Payed", content: payedProducts },
    ]);
  }, [FavoretProducts, user, products]);

  // ✅ تحميل بيانات المستخدم والإحصائيات
  useEffect(() => {
    if (token) {
      GetUser(token);
      loadStats();
    }
  }, [token]);

  const loadStats = async () => {
    try {
      const usersRes = await api.get("/users");
      const productsRes = await api.get("/products");

      setStats({
        users: usersRes.data.length,
        products: productsRes.data.length,
      });
    } catch (err) {
      console.error("Error loading stats:", err);
    }
  };

  // ✅ انيميشن للتنقل بين التابات
  const tabVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0 },
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* 🧭 Header */}
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">📊 Dashboard</h1>
        {user && (
          <div className="text-right">
            <p className="text-lg">
              Welcome, <span className="text-green-400">{user.name}</span>
            </p>
            <p className="text-sm text-gray-400">{user.role || "User"}</p>
          </div>
        )}
      </header>

      {/* 🔘 Tabs */}
      <nav className="flex gap-4 mb-6">
        {["overview", "users", "products"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg transition duration-300 ${
              activeTab === tab
                ? "bg-green-600 font-bold scale-105 shadow-md"
                : "bg-gray-700 hover:bg-gray-600"
            }`}
          >
            {tab === "overview" && "📌 Overview"}
            {tab === "users" && "👤 Users"}
            {tab === "products" && "🛒 Products"}
          </button>
        ))}
      </nav>

      {/* 🧩 Tab Content */}
      <AnimatePresence mode="wait">
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg min-h-[200px]">
          {activeTab === "overview" && (
            <motion.div
              key="overview"
              variants={tabVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.4 }}
            >
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-blue-700 p-4 rounded-lg shadow-md text-center">
                  <h2 className="text-xl">👤 Users</h2>
                  <p className="text-3xl font-bold mt-2">{stats.users}</p>
                </div>
                <div className="bg-green-700 p-4 rounded-lg shadow-md text-center">
                  <h2 className="text-xl">🛒 Products</h2>
                  <p className="text-3xl font-bold mt-2">{stats.products}</p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "users" && (
            <motion.div
              key="users"
              variants={tabVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-2xl mb-4">👤 Users List</h2>
              <p className="text-gray-400">
                Here we will show all users (you can fetch them from API).
              </p>
            </motion.div>
          )}

          {activeTab === "products" && (
            <motion.div
              key="products"
              variants={tabVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-2xl mb-4">🛒 Products List</h2>
              {products.length > 0 ? (
                <ul className="space-y-2">
                  {products.map((product) => (
                    <li
                      key={product.id}
                      className="p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition"
                    >
                      {product.name} -{" "}
                      <span className="text-gray-400">${product.price}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-400">No products available yet.</p>
              )}
            </motion.div>
          )}

          {/* ✅ عرض اللايكد و المشتريات */}
          {user.role == 'user' && <SelectTree data={selects}  />}
        </div>
      </AnimatePresence>
    </div>
  );
}
