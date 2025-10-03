import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useProductStore from "../Store/useProduct";
import useAuthStore from "../Store/useAuthStore";
import { getUsers } from "../api/Resources";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { FaSignOutAlt } from "react-icons/fa";
import TooltipWrapper from "./TooltipWrapper";

export default function Dashboard() {
  const { products } = useProductStore();
  const { logout, user } = useAuthStore();
  const [users, setUsers] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);

  // 🧮 إجمالي المبيعات (للأدمن)
  useEffect(() => {
    let total = 0;
    products?.forEach((p) => (total += +p.price || 0));
    setTotalPrice(total);
  }, [products]);

  // 🧑‍💻 جلب المستخدمين
  useEffect(() => {
    getUsers().then((res) => setUsers(res.data));
  }, []);

  const handleLogOut = () => {
    logout();
  };

  // 📊 بيانات Charts (للأدمن)
  const salesData = products.map((p) => ({
    name: p.name,
    price: +p.price,
  }));

  const pieData = [
    { name: "Products", value: products.length },
    { name: "Users", value: users.length },
    { name: "Sales", value: totalPrice },
  ];

  const COLORS = ["#4ade80", "#60a5fa", "#facc15"];

  // 💰 بيانات مشتريات اليوزر
  const totalUserPurchases =
    user?.purchases?.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    ) || 0;

  return (
    <div className="flex min-h-screen bg-gray-900 text-white">
      {/* ✅ Sidebar */}
      <aside className="w-64 bg-gray-800 p-6 flex flex-col">
        <h2 className="text-2xl font-bold mb-8">📊 Dashboard</h2>
        <nav className="flex flex-col gap-4">
          <Link
            to="/"
            className="hover:bg-gray-700 rounded-lg px-3 py-2 transition"
          >
            Home
          </Link>

          <Link
            to="/dashBord_ProductPage"
            className="hover:bg-gray-700 rounded-lg px-3 py-2 transition"
          >
            Products
          </Link>

          {user?.role === "admin" ? (
            <Link
              to="/users-data"
              className="hover:bg-gray-700 rounded-lg px-3 py-2 transition"
            >
              Users Enhance
            </Link>
          ) : (
            <>
              <Link
                to="/buyed"
                className="hover:bg-gray-700 rounded-lg px-3 py-2 transition"
              >
                Buyed
              </Link>
              <Link
                to="/cart"
                className="hover:bg-gray-700 rounded-lg px-3 py-2 transition"
              >
                Cart
              </Link>
              <Link
                to="/formate-profile"
                className="hover:bg-gray-700 rounded-lg px-3 py-2 transition"
              >
                Edite Profile
              </Link>
            </>
          )}

          <TooltipWrapper>
            <button
              data-title="Log Out"
              onClick={handleLogOut}
              className="mt-auto w-fit m-auto bg-red-600 hover:bg-red-700 px-3 py-2 rounded-lg"
            >
              <FaSignOutAlt />
            </button>
          </TooltipWrapper>
        </nav>
      </aside>

      {/* ✅ Main Content */}
      <main className="flex-1 p-6 space-y-6">
        {/* العنوان */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full rounded p-1 h-[50px] bg-gray-800 mb-4 flex justify-around items-center gap-4 text-lg font-semibold"
        >
          <span className="text-red-300">Your statistics</span>
          {user?.role && user?.role === "admin" && (
            <span className="bg-blue-600 px-2 py-1 rounded text-sm">Admin</span>
          )}
        </motion.div>

        {/* ✅ لو الأدمن */}
        {user?.role === "admin" ? (
          <>
            {/* البطاقات */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {[
                { label: "إجمالي المنتجات", value: products.length, color: "bg-green-600" },
                { label: "إجمالي المستخدمين", value: users.length, color: "bg-blue-600" },
                { label: "إجمالي المبيعات", value: `${totalPrice} EGP`, color: "bg-yellow-500" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.2, duration: 0.5 }}
                  className={`${stat.color} p-4 rounded-2xl shadow-lg`}
                >
                  <h3 className="text-gray-200">{stat.label}</h3>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </motion.div>
              ))}
            </div>

            {/* الرسوم البيانية */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="bg-gray-800 p-6 rounded-2xl shadow-lg grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <div>
                <h3 className="text-xl font-bold mb-4">📈 أسعار المنتجات</h3>
                <BarChart width={300} height={250} data={salesData}>
                  <XAxis dataKey="name" stroke="#fff" />
                  <YAxis stroke="#fff" />
                  <Tooltip />
                  <Bar dataKey="price" fill="#60a5fa" />
                </BarChart>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">📊 إحصائيات عامة</h3>
                <PieChart width={300} height={250}>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label
                  >
                    {pieData.map((_, i) => (
                      <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </div>
            </motion.div>
          </>
        ) : (
          <>
            {/* ✅ إحصائيات المستخدم */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-blue-600 p-4 rounded-2xl shadow-lg"
              >
                <h3 className="text-gray-200">عدد مشترياتك</h3>
                <p className="text-2xl font-bold">{user?.purchases?.length || 0}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
                className="bg-yellow-500 p-4 rounded-2xl shadow-lg"
              >
                <h3 className="text-gray-200">إجمالي المشتريات</h3>
                <p className="text-2xl font-bold">{totalUserPurchases} EGP</p>
              </motion.div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
