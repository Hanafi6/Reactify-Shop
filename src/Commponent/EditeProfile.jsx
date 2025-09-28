import React, { useState } from "react";
import { motion } from "framer-motion";
import useAuthStore from "../Store/useAuthStore";
import { FaUser, FaEnvelope, FaLock, FaPhone, FaSave } from "react-icons/fa";

export default function EditProfile() {
  const { user } = useAuthStore();
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    password: "",
    phone: user?.phone || "",
    avatar: user?.avatar || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("📤 Data to update:", formData);
    // هنا المفروض تبعت request لتحديث البيانات في الـ API
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gray-800 w-full max-w-lg rounded-2xl shadow-lg p-8"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-blue-400">
          Edit Profile
        </h2>

        {/* الصورة الشخصية */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-blue-500">
            <img
              src={
                formData.avatar ||
                "https://cdn-icons-png.flaticon.com/512/149/149071.png"
              }
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <input
            type="text"
            name="avatar"
            placeholder="Image URL"
            value={formData.avatar}
            onChange={handleChange}
            className="mt-3 px-3 py-2 rounded-lg bg-gray-700 w-3/4 text-center text-sm focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* الفورم */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* الاسم */}
          <div className="flex items-center bg-gray-700 rounded-lg px-3 py-2">
            <FaUser className="text-gray-400 mr-2" />
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="bg-transparent w-full outline-none"
            />
          </div>

          {/* الإيميل */}
          <div className="flex items-center bg-gray-700 rounded-lg px-3 py-2">
            <FaEnvelope className="text-gray-400 mr-2" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="bg-transparent w-full outline-none"
            />
          </div>

          {/* رقم الهاتف */}
          <div className="flex items-center bg-gray-700 rounded-lg px-3 py-2">
            <FaPhone className="text-gray-400 mr-2" />
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              className="bg-transparent w-full outline-none"
            />
          </div>

          {/* الباسورد */}
          <div className="flex items-center bg-gray-700 rounded-lg px-3 py-2">
            <FaLock className="text-gray-400 mr-2" />
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="New Password"
              className="bg-transparent w-full outline-none"
            />
          </div>

          {/* زر الحفظ */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-all"
          >
            <FaSave /> Save Changes
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
