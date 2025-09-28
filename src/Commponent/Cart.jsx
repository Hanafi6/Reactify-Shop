import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaTrashAlt,
  FaBoxOpen,
  FaShoppingCart,
  FaMoneyBillWave,
} from "react-icons/fa";
import useAuthStore from "../Store/useAuthStore";
import useProductStore from "../Store/useProduct";
import useNotificationStore from "../Store/useNotificationStore ";
import  NOTIFICATION_TYPES  from "../Notif/notificationTypes";


export default function Cart() {
  const { user } = useAuthStore();
  const { products } = useProductStore();
  const { notifications, markAsSeen, fetchNotifications } =
    useNotificationStore();

    const handleRemoveProductFromUserCart = (productId) => {
      useAuthStore.getState().removeProductFromCart(productId);
    };


  // 🧭 عند فتح صفحة الكارت نجيب الإشعارات الخاصة بيها
  useEffect(() => {
    fetchNotifications("cart");
  }, [fetchNotifications]);

  // ✅ عند دخول المستخدم للكارتس، نخلي الإشعارات دي Seen
  useEffect(() => {
    notifications.forEach((n) => {
      if (n.type ===  NOTIFICATION_TYPES.ADD_TO_CART && !n.seen) {
        markAsSeen(n.id);
      }
    });
  }, [notifications, markAsSeen]);

  // 🛒 Cart items
  const cartItems = user?.cart || [];

  // 💰 Calculate total
  const total = cartItems.reduce((acc, item) => {
    const product = products.find((p) => p.id === item.productId);
    return acc + (product ? +product.price * item.quantity : 0);
  }, 0);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <FaShoppingCart className="text-blue-400" />
        Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-gray-400 text-lg mt-20"
        >
          No products in your cart yet 😴
        </motion.div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {cartItems.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              if (!product) return null;

              return (
                <motion.div
                  key={item.productId}
                  initial={{ opacity: 0, scale: 0.8, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gray-800 rounded-2xl shadow-lg p-4 flex flex-col items-center text-center hover:scale-105 transition"
                >
                  <div className="w-24 h-24 bg-gray-700 rounded-xl mb-3 flex items-center justify-center text-4xl text-blue-400">
                    <FaBoxOpen />
                  </div>

                  <h2 className="text-xl font-semibold">{product.name}</h2>
                  <p className="text-gray-400 text-sm mb-1">
                    {product.category}
                  </p>

                  <p className="text-green-400 font-bold text-lg">
                    {product.price} EGP
                  </p>

                  <p className="text-gray-300 mt-2 text-sm">
                    Quantity:{" "}
                    <span className="text-white font-semibold">
                      {item.quantity}
                    </span>
                  </p>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.9 }}
                    className="mt-3 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-sm flex items-center gap-2"
                    onClick={() => handleRemoveProductFromUserCart(item.productId)}
                  >
                    <FaTrashAlt /> Remove
                  </motion.button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {cartItems.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="fixed bottom-0 left-0 w-full bg-gray-800 p-4 flex justify-between items-center border-t border-gray-700"
        >
          <h2 className="text-xl font-bold flex items-center gap-2">
            <FaMoneyBillWave className="text-green-400" />
            Total: <span className="text-green-400">{total} EGP</span>
          </h2>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-semibold flex items-center gap-2"
            onClick={() => console.log("Purchase confirmed ✅")}
          >
            <FaShoppingCart /> Checkout
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
