import { Link, NavLink } from "react-router-dom";
import useAuthStore from "../Store/useAuthStore";
import useNotificationStore from "../Store/useNotificationStore "; // 👈 Store الإشعارات
import { motion } from "framer-motion";
import { FaShoppingCart, FaCreditCard, FaBell } from "react-icons/fa";
import TooltipWrapper from "./TooltipWrapper";
import NOTIFICATION_TYPES from "../Notif/notificationTypes";

export default function NavBar() {
  const token =
    useAuthStore((state) => state.token) || localStorage.getItem("token");

  const { user } = useAuthStore();
  const { notifications } = useNotificationStore();

  // 🟡 دالة ترجع إشعارات غير مقروءة grouped by type
  const getUnreadByType = (user) => {
    const grouped = {};

    notifications.forEach((n) => {
      // دور على الـ viewer الحالي د  اخل seenBy
      const viewer = n.seenBy?.find(
        (s) => s?.id === user?.id && s.role === user.role
      );

      // لو لسه مش عامل seen
      if (!viewer || !viewer.seen) {
        grouped[n.type] = (grouped[n.type] || 0) + 1;
      }
    });

    return grouped;
  };



  const unread = getUnreadByType(user);

  const links = !token
    ? [
      { to: "/login", label: "Login" },
      { to: "/register", label: "Register" },
    ]
    : [
      { to: "/", label: "Home" },
      { to: "/products", label: "Products" },
      { to: "/dash_bord", label: "DashBord" },
    ];

  return (
    <nav className="p-4 bg-gray-800 flex gap-8 relative justify-between">
      {/* الروابط */}
      {links &&
        links.map((link) => (
          <NavLink key={link.to} to={link.to} end className="relative">
            {({ isActive }) => (
              <div className="flex flex-col items-center">
                <span
                  className={`z-50 hover:text-red-500 duration-200 rounded ${isActive ? "text-white font-bold" : "text-gray-400"
                    }`}
                >
                  {link.label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="actsiveUnderline"
                    className="inset-0 absolute z-1 w-full bg-blue-500 rounded"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </div>
            )}
          </NavLink>
        ))}

      {/* أيقونات المستخدم */}
      <div className="w-[70px] flex justify-center items-center gap-4 p-2 rounded relative">
        {user?.role === "user" && (
          <>
            {/* 🛒 أيقونة الكارت */}
            <Link to="/cart" className="relative">
              <TooltipWrapper>
                <FaShoppingCart
                  className="hover:text-blue-500 text-xl"
                  data-title="Cart"
                />
              </TooltipWrapper>

              {/* 🔴 Badge لو فيه إشعارات ADD_TO_CART */}
              {unread[NOTIFICATION_TYPES.ADD_TO_CART] && (
                <span className="absolute -top-1 -right-2 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {unread[NOTIFICATION_TYPES.ADD_TO_CART]}
                </span>
              )}
            </Link>

            {/* 💳 أيقونة المشتريات */}
            <Link to="/buyed" className="relative">
              <TooltipWrapper>
                <FaCreditCard
                  className="hover:text-blue-500 text-xl"
                  data-title="Buyed"
                />
              </TooltipWrapper>

              {unread[NOTIFICATION_TYPES.BUY_PRODUCT] && (
                <span className="absolute -top-1 -right-2 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {unread[NOTIFICATION_TYPES.BUY_PRODUCT]}
                </span>
              )}
            </Link>

            {/* 🔔 أيقونة الإشعارات العامة */}
            <Link to="/notfications" className="relative">
              <TooltipWrapper>
                <FaBell
                  className="hover:text-blue-500 text-xl"
                  data-title="Notifications"
                />
              </TooltipWrapper>

              {unread[NOTIFICATION_TYPES.ADD_COMMENT] && (
                <span className="absolute -top-1 -right-2 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {unread[NOTIFICATION_TYPES.ADD_COMMENT]}
                </span>
              )}
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

