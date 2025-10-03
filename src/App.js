import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

import ProtectedRoute from "./Commponent/ProtectedRoute.jsx";
import Home from "./Commponent/Home.jsx";
import Login from "./Commponent/LogIn.jsx";
import Register from "./Commponent/Register.jsx";
import Products from "./Commponent/Products.jsx";
import Dashboard from "./Commponent/DashBords.jsx";
import Cart from "./Commponent/Cart.jsx";
import Buyed from "./Commponent/Buyed.jsx";
import UsersData from "./Commponent/UsersData.jsx";
import NavBar from "./Commponent/NavBar.jsx";
import NotFound from './Commponent/NotFound.jsx'
import useAuthStore from "./Store/useAuthStore";
import useProductStore from "./Store/useProduct.js";
import EditeProfile from "./Commponent/EditeProfile.jsx";
import DashBordProductPage from "./Commponent/DashBordProductPage.jsx";
import useNotificationStore from "./Store/useNotificationStore .js";
import NotificationsPage from './Commponent/Notifications.jsx'


// 🎬 أنيميشن الانتقالات بين الصفحات
const pageVariants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
};

function PageWrapper({ children }) {

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
}

function App() {

  const { token, GetUser } = useAuthStore();
  const { fetchProducts } = useProductStore();
  const { fetchNotifications } = useNotificationStore();
  const location = useLocation();

  // 📦 تحميل المنتجات أول ما التطبيق يفتح
  useEffect(() => {
    fetchProducts();
    fetchNotifications()
  }, []);

  // 👤 تحميل بيانات المستخدم لو فيه توكن
  useEffect(() => {
    if (token) {
      GetUser(token);
    }
  }, [token]);

  return (
    <div className="bg-gray-900 min-h-screen text-white">
      {/* ✅ شريط التنقل */}
      <NavBar />

      {/* ✅ انتقال سلس بين الصفحات */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>

          {/* 🏠 الصفحة الرئيسية */}
          <Route
            path="/"
            element={
              <PageWrapper>
                <ProtectedRoute allowedRoles={["user", "admin"]}>
                  <Home />
                </ProtectedRoute>
              </PageWrapper>
            }
          />
          <Route
            path="/notfications"
            element={
              <PageWrapper>
                <ProtectedRoute allowedRoles={["user", "admin"]}>
                  <NotificationsPage />
                </ProtectedRoute>
              </PageWrapper>
            }
          />

          <Route
            path="/formate-profile"
            element={
              <PageWrapper>
                <ProtectedRoute allowedRoles={["user"]}>
                  <EditeProfile />
                </ProtectedRoute>
              </PageWrapper>
            }
          />

          <Route
            path="/dashBord_ProductPage"
            element={
              <PageWrapper>
                <ProtectedRoute allowedRoles={["admin"]}>
                  <DashBordProductPage />
                </ProtectedRoute>
              </PageWrapper>
            }
          />

          {/* 🛍️ المنتجات */}
          <Route
            path="/products"
            element={
              <PageWrapper>
                <ProtectedRoute allowedRoles={["user", "admin"]}>
                  <Products />
                </ProtectedRoute>
              </PageWrapper>
            }
          />

          {/* 🧾 السلة */}
          <Route
            path="/cart"
            element={
              <PageWrapper>
                <ProtectedRoute allowedRoles={["user"]}>
                  <Cart />
                </ProtectedRoute>
              </PageWrapper>
            }
          />

          {/* 💰 المشتريات */}
          <Route
            path="/buyed"
            element={
              <PageWrapper>
                <ProtectedRoute allowedRoles={["user"]}>
                  <Buyed />
                </ProtectedRoute>
              </PageWrapper>
            }
          />

          {/* 📊 لوحة التحكم (Dashboard) */}
          <Route
            path="/dash_bord"
            element={
              <PageWrapper>
                <ProtectedRoute allowedRoles={["admin", "user"]}>
                  <Dashboard />
                </ProtectedRoute>
              </PageWrapper>
            }
          />

          <Route
            path="*"
            element={
              <PageWrapper>
                <NotFound />
              </PageWrapper>
            }
          />


          {/* 👥 بيانات المستخدمين — للأدمن فقط */}
          <Route
            path="/users-data"
            element={
              <PageWrapper>
                <ProtectedRoute allowedRoles={["admin"]}>
                  <UsersData />
                </ProtectedRoute>
              </PageWrapper>
            }
          />

          {/* 🔐 تسجيل الدخول */}
          <Route
            path="/login"
            element={
              <PageWrapper>
                <ProtectedRoute>
                  <Login />
                </ProtectedRoute>
              </PageWrapper>
            }
          />

          {/* 🆕 إنشاء حساب */}
          <Route
            path="/register"
            element={
              <PageWrapper>
                <ProtectedRoute>
                  <Register />
                </ProtectedRoute>
              </PageWrapper>
            }
          />

        </Routes>
      </AnimatePresence>
    </div>
  );
}

export default App;
