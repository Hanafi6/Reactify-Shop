import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getUsers, updateUser } from "../api/Resources"; // 👈 تأكد أن عندك updateUser في API
import { FaShoppingCart, FaMoneyBillWave, FaListUl, FaBan } from "react-icons/fa";
import { MdShoppingBag } from "react-icons/md";

export default function UsersData() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUsers().then((res) => {
      setUsers(res.data);
      setLoading(false);
    });
  }, []);

  // 🧱 دالة البلوك
  const handleBlock = async (userId) => {
    const ifUserBlock = users.find(e => e.id === userId)?.blocked;

    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId ? { ...u, blocked: !ifUserBlock } : u
      )
    );

    try {
      await updateUser(userId, { blocked: !ifUserBlock }); // 👈 تحديث السيرفر
    } catch (err) {
      console.error("Failed to block user:", err);
    }
  };



  if (loading)
    return <p className="text-center text-gray-400 text-lg">Loading users...</p>;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-8 text-center">👥 Users Data</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
        {users
          .filter((user) => user.role === "user")
          .map((user) => {
            const totalPurchases =
              user.purchases?.reduce(
                (acc, item) => acc + item.price * item.quantity,
                0
              ) || 0;

            const totalCart =
              user.cart?.reduce(
                (acc, item) => acc + item.price * item.quantity,
                0
              ) || 0;

            return (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`rounded-2xl p-5 shadow-lg transition bg-gray-800 hover:scale-105 ${user.blocked ? "opacity-60 grayscale" : ""
                  }`}
              >
                {/* 🧑 User Info */}
                <div className="mb-3 flex justify-between items-start">
                  <div>
                    <h2 className="text-xl font-semibold text-blue-400">
                      {user.name}
                    </h2>
                    <p className="text-gray-400 text-sm">{user.email}</p>
                    <p className="text-sm mt-1 text-yellow-400">
                      Role: {user.role || "user"}
                    </p>
                  </div>

                  {/* 🚫 زرار البلوك */}
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleBlock(user.id)}
                    className={`p-2 rounded-lg text-sm font-bold flex items-center gap-1 transition ${user.blocked
                      ? "bg-red-700 hover:bg-red-600"
                      : "bg-gray-700 hover:bg-red-500"
                      }`}
                  >
                    <FaBan />
                    {user.blocked ? "Unblock" : "Block"}
                  </motion.button>
                </div>

                {/* 💰 Stats */}
                <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                  <div className="bg-blue-600 p-2 rounded-lg flex items-center gap-2">
                    <MdShoppingBag /> Purchases:{" "}
                    <span className="font-bold ml-auto">
                      {user.purchases?.length || 0}
                    </span>
                  </div>
                  <div className="bg-yellow-500 p-2 rounded-lg flex items-center gap-2">
                    <FaShoppingCart /> Cart:{" "}
                    <span className="font-bold ml-auto">
                      {user.cart?.length || 0}
                    </span>
                  </div>
                  <div className="bg-green-600 p-2 rounded-lg flex items-center gap-2 col-span-2">
                    <FaMoneyBillWave /> Total Spent:{" "}
                    <span className="font-bold ml-auto">
                      {totalPurchases} EGP
                    </span>
                  </div>
                </div>

                {/* 📦 Purchases List */}
                <div className="bg-gray-700 rounded-lg p-3">
                  <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
                    <FaListUl /> Purchases:
                  </h3>
                  {user.purchases?.length > 0 ? (
                    <ul className="space-y-1 text-sm text-gray-300">
                      {user.purchases.map((item, i) => (
                        <li
                          key={i}
                          className="flex justify-between border-b border-gray-600 pb-1"
                        >
                          <span>{item.name}</span>
                          <span className="text-green-400">
                            {item.price} × {item.quantity}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-gray-500 text-sm text-center">
                      No purchases yet 💤
                    </p>
                  )}
                </div>

                {/* 🛒 Cart Items */}
                {user.cart?.length > 0 && (
                  <div className="bg-gray-700 rounded-lg p-3 mt-3">
                    <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
                      <FaShoppingCart /> Cart Items:
                    </h3>
                    <ul className="space-y-1 text-sm text-gray-300">
                      {user.cart.map((item, i) => (
                        <li
                          key={i}
                          className="flex justify-between border-b border-gray-600 pb-1"
                        >
                          <span>{item.name}</span>
                          <span className="text-yellow-400">
                            {item.price} × {item.quantity}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            );
          })}
      </div>
    </div>
  );
}
