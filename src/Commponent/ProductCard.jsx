import { motion, AnimatePresence } from "framer-motion";
import { FaHeart, FaRegHeart, FaFolder, FaMoneyBillWave, FaCommentDots } from "react-icons/fa";
import useNotificationStore from "../Store/useNotificationStore ";
import NOTIFICATION_TYPES from "../Notif/notificationTypes";
import { useEffect } from "react";

export default function ProductCard({
  p,
  setSelectedProduct,
  selectedProduct,
  setIsModale,
  handelAddFave,
  user,
  handelEdite,
  deleteProduct,
  setOpenModaleComments
}) {

  const { notifications, fetchNotifications } = useNotificationStore();

  const hasNewCartNotif = notifications.some(
    (n) => n.type === NOTIFICATION_TYPES.ADD_TO_CART && !n.seen
  );

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  return (
    <div
      key={p.id}
      data-name="card"
      className="bg-gray-800 cursor-pointer rounded-2xl shadow-lg p-4 flex flex-col justify-between hover:shadow-2xl transition"
      onClick={(e) => {
      }}
    >
      <h2 className="text-xl font-semibold cursor-auto mb-2">{p.name}</h2>

      <p onClick={e => {
        setSelectedProduct(p);
        setIsModale(true);
      }} className="text-gray-400 mb-2 select-none cursor-pointer p-1 rounded w-fit duration-200  hover:bg-blue-700 flex items-center gap-2">
        <FaFolder /> {p.category}
      </p>

      <p className="text-green-400 font-bold cursor-auto flex items-center gap-2">
        <FaMoneyBillWave /> {p.price} EGP
      </p>

      {/* ✅ Comments Preview */}
      <div
        onClick={(e) => {
          e.stopPropagation();
          setSelectedProduct(p);
          setOpenModaleComments(true);
        }}
        className="mt-3 flex select-none cursor-pointer hover:bg-blue-700 items-center p-1 rounded w-fit duration-200 gap-2 text-sm text-gray-300">
        <FaCommentDots />
        {p.comments?.length || 0} Comments
      </div>
      {hasNewCartNotif && (
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">1</span>
      )}
      {/* ✅ Actions */}
      <div className="flex flex-wrap gap-3 mt-4">
        <div onClick={e => {
          handelAddFave(e, p, user);
          setSelectedProduct(p);
        }}>
          <AnimatePresence mode="popLayout" initial={true}>
            {user?.favorites?.find((e) => e == p.id) ? (
              <motion.span
                key="filled"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 1000, damping: 20 }}
                className="text-pink-500 flex items-center text-[20px]"
              >
                <FaHeart className="cursor-pointer" />
              </motion.span>
            ) : (
              <motion.span
                key="outlined"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 1000, damping: 20 }}
                className="text-pink-500 flex items-center text-[20px]"
              >
                <FaRegHeart className="cursor-pointer" />
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {user?.role == "admin" ? (
          <>
            <span
              onClick={(e) => handelEdite(e, p)}
              className="px-4 py-2 bg-blue-600 select-none text-white rounded-xl hover:bg-blue-700 hover:scale-105 transition-transform duration-200 text-sm"
              data-name="edite"
            >
              Edite
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteProduct(p.id);
                selectedProduct(p);
              }}
              className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg text-sm text-white"
            >
              Delet
            </button>
          </>
        ) : (

          <div
            onClick={e => setIsModale(true, true)}
            className="bg-red-500 py-2 px-4 rounded-md text-white text-sm font-medium transition w-full sm:w-auto hover:bg-red-400 hover:scale-105">
            Pay
          </div>
        )}

        {/* ✅ Show Comments منظم وتحت لو مفيش مساحة */}
      </div>
    </div>
  );
}
