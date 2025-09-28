import React, { useMemo } from "react";
import useAuthStore from "../Store/useAuthStore";
import { motion } from "framer-motion";
import { FaTrashAlt, FaTruck, FaShoppingBag } from "react-icons/fa";

function Buyed() {
  const { user } = useAuthStore();

  // 🧩 لو مفيش مشتريات نجهز قيمة فاضية
  const purchases = user?.purchases || [];

  // 🔹 نجمع المشتريات اللي لها نفس المنتج
  const groupedPurchases = useMemo(() => {
    const grouped = {};

    purchases.forEach((item) => {
      if (!grouped[item.productId]) {
        grouped[item.productId] = { ...item, quantity: item.quantity || 1 };
      } else {
        grouped[item.productId].quantity += item.quantity || 1;
      }
    });

    return Object.values(grouped);
  }, [purchases]);

  // 💡 بعد ما خلصنا كل الـ hooks، نبدأ نعمل شرط العرض
  if (purchases.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-gray-500">
        <FaShoppingBag size={60} className="mb-4 text-gray-400" />
        <p className="text-xl font-semibold">لم تشترِ أي منتج بعد</p>
      </div>
    );
  }

  return (
    <div className="p-6 grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {groupedPurchases.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, delay: i * 0.1 }}
          className="bg-gray-800 text-white rounded-2xl p-5 shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
        >
          <h3 className="font-bold text-xl text-green-400 mb-2">{item.name}</h3>

          <div className="space-y-1 text-gray-300">
            <p>
              💰 السعر الفردي:{" "}
              <span className="text-white font-semibold">${item.price}</span>
            </p>
            <p>
              📦 الكمية:{" "}
              <span className="text-white font-semibold">{item.quantity}</span>
            </p>
            <p>
              💵 السعر الكلي:{" "}
              <span className="text-green-400 font-bold">
                ${item.price * item.quantity}
              </span>
            </p>
            <p className="text-sm text-gray-400">
              🕒 آخر شراء:{" "}
              {new Date(item.date).toLocaleString("ar-EG", {
                dateStyle: "short",
                timeStyle: "short",
              })}
            </p>
          </div>

          <div className="flex justify-between mt-5">
            {/* زر طلب الاستلام */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-3 py-2 rounded-lg transition"
              onClick={() => alert(`تم إرسال طلب استلام المنتج: ${item.name}`)}
            >
              <FaTruck /> طلب استلام
            </motion.button>

            {/* زر حذف */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-3 py-2 rounded-lg transition"
              onClick={() => alert(`تم حذف المنتج: ${item.name}`)}
            >
              <FaTrashAlt /> حذف
            </motion.button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default Buyed;
