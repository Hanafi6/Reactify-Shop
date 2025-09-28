import { Link, NavLink } from "react-router-dom";
import useAuthStore from "../Store/useAuthStore";
import useNotificationStore from "../Store/useNotificationStore "; // 👈 Store الإشعارات
import { motion } from "framer-motion";
import { FaShoppingCart, FaCreditCard } from "react-icons/fa";
import TooltipWrapper from "./TooltipWrapper";
import NOTIFICATION_TYPES  from "../Notif/notificationTypes";

export default function NavBar() {
  const token =
    useAuthStore((state) => state.token) || localStorage.getItem("token");

  const { user } = useAuthStore();
  const { notifications } = useNotificationStore();

  // 🔍 لو فيه إشعارات كارت جديدة (لسه مش متشافة)
  const hasNewCartNotif = notifications.some(
    (n) => n.type === NOTIFICATION_TYPES.ADD_TO_CART && !n.seen
  );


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
      {links &&
        links.map((link) => (
          <NavLink key={link.to} to={link.to} end className="relative">
            {({ isActive }) => (
              <div className="flex flex-col items-center">
                <span
                  className={`z-50 hover:text-red-500 duration-200 rounded ${
                    isActive ? "text-white font-bold" : "text-gray-400"
                  }`}
                >
                  {link.label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="activeUnderline"
                    className="inset-0 absolute z-1 w-full bg-blue-500 rounded"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </div>
            )}
          </NavLink>
        ))}

      {/* أيقونات الكارت و المشتريات */}
      <div className="w-[70px] flex justify-center items-center gap-4 p-2 rounded relative">
        {user?.role === "user" && (<>
        
        <Link to="/cart" className="relative">
          <TooltipWrapper>
            <FaShoppingCart className="hover:text-blue-500 text-xl" data-title="Cart" />
          </TooltipWrapper>

          {/* 🔴 النقطة الحمراء */}
          {hasNewCartNotif && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">1</span>
          )}
        </Link>

        <Link to="/buyed">
          <TooltipWrapper>
            <FaCreditCard className="hover:text-blue-500 text-xl" data-title="Buyed" />
          </TooltipWrapper>
        </Link>
        </>)}
      </div>
    </nav>
  );
}
