import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaExclamationTriangle } from "react-icons/fa";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white text-center p-4">
      {/* 🔺 الأيقونة */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-red-500 text-6xl mb-4"
      >
        <FaExclamationTriangle />
      </motion.div>

      {/* 🧭 النص */}
      <motion.h1
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold mb-2"
      >
        الصفحة غير موجودة
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-gray-400 mb-8"
      >
        يبدو أنك حاولت الوصول إلى صفحة غير متاحة أو تم حذفها.
      </motion.p>

      {/* 🔙 زر العودة */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        <Link
          to="/"
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-lg font-semibold transition-all duration-300"
        >
          الرجوع إلى الصفحة الرئيسية
        </Link>
      </motion.div>
    </div>
  );
}
