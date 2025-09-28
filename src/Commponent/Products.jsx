import React, { use, useEffect, useState } from "react";
import useProductStore from "../Store/useProduct";
import useAuthStore from "../Store/useAuthStore";
import { FaShoppingCart, FaHeart, FaRegHeart, FaMoneyBillWave, FaCreditCard } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "./ProductCard";
import { getUsers } from "../api/Resources";
import AddComments from "./AddComments";
import TooltipWrapper from "./TooltipWrapper";
import { useNavigate } from "react-router-dom";
import useNotificationStore from "../Store/useNotificationStore ";
import NOTIFICATION_TYPES from "../Notif/notificationTypes";




function CommentModal({ product, onClose, user }) {
  const { updateProduct, addComents } = useProductStore()
  const [comments, setComments] = useState(product.comments || []);
  const [text, setText] = useState("");
    const { addNotification } = useNotificationStore();


  useEffect(() => {
    setComments(product.comments || []);
  }, [product.id, product]);

  const handleAdd = (Text) => {
    if (!Text.trim()) return;

    const newComment = {
      id: Date.now(),
      text: Text,
      userId: user.id,
      productId: product.id,
      date: new Date().toISOString(),
    };

      addNotification({
        userId: user.id,                 // اللي عمل الحدث
        productId: newComment.id,           // المنتج اللي ضافه
        type: NOTIFICATION_TYPES.ADD_COMMENT,             // نوع الإشعار
        message: `${user.name} added a comment to ${product.name} 🗨️`,
        seen: false,                     // لسه متشافش
        for: "admin",                    // الإشعار موجه للأدمن
        date: new Date().toISOString()   // التاريخ الحالي
      });

    setComments((prev) => [...prev, newComment]);
    addComents?.(product.id, Text, user.id); // 👈 نضيف الكومنت للمنتج في الستور
    setText("");
  };

  const handleDelete = (Product, comment) => {
    setComments((prev) => prev.filter((c) => c.id !== comment.id));

    // 2️⃣ تحديث المنتج في الستور أو الـ API
    const updatedProduct = {
      ...product,
      comments: product.comments.filter((c) => c.id !== comment.id),
    };

    // أو لو API
    updateProduct(Product.id, updatedProduct);

    onClose();
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white rounded-xl shadow-lg w-[600px] max-w-[90%] p-6 relative"
        initial={{ y: "-100vh", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: "100vh", opacity: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 15 }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl text-black font-bold mb-4 flex justify-around items-center p-2 rounded">
          <span>{product.name}</span>
          <span className="flex items-center gap-2 text-green-600 justify-center"><FaMoneyBillWave />{product.price}</span>
        </h2>

        <motion.div
          className="flex flex-col gap-3 mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          key={product.comments.length} // 👈 نعيد الأنيميشن لما يتغير عدد الكومنتات
        >
          <AnimatePresence>
            {comments.length > 0 ? (
              comments.map((c) => (
                <CommentItem
                  key={c.id}
                  comment={c}
                  onDelete={handleDelete}
                  product={product}
                />
              ))
            ) : (
              <p className="text-gray-400">No comments yet...</p>
            )}
          </AnimatePresence>
        </motion.div>

        <AddComments onAdd={handleAdd} />
      </motion.div>
    </motion.div>
  );
}


// 🧩 كومبوننت منفصل للكومنت الواحد
function CommentItem({ comment, onDelete, product }) {
  const user = useAuthStore((state) => state.user);
  // userId
  // console.log(user.name);

  // للتأكيد اذا كان الكومنت يخص المستخدم الحالي
  const isOwner = user && comment.userId === user.id;
  return (
    <motion.div
      key={comment.id}
      className="p-3 bg-[#111] text-white rounded-lg flex justify-between items-center"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      title={new Date(comment.date).toLocaleString()}
      transition={{ duration: 0.3 }}
    >
      <span>
        {comment.text} {isOwner && "(You)"}
      </span>

      {(user.role === "admin" || isOwner) && (
        <button
          onClick={() => onDelete?.(product, comment)}
          className="text-red-400 hover:text-black p-1 rounded hover:bg-[#fff] duration-100 text-sm ml-3"
        >
          X
        </button>
      )}
    </motion.div>
  );

}

export default function Products() {

  const {
    products,
    fetchProducts,
    deleteProduct,
    loading,
    error,
    isModale,
    setIsModale,
    setIsEditing,
    isEditing,
    addComents,
    addComentModal,
    selectedProduct, setSelectedProduct, updateProduct
  } = useProductStore();

  const { user, AddFavorite, updateUserBalance, updateUser } =
    useAuthStore();

  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [openModaleComments, setOpenModaleComments] = useState(false);

  useEffect(() => {
  }, [products])

  useEffect(() => {
    getUsers()
      .then((e) => setUsers(e.data))
      .catch((err) => console.log(err));
    fetchProducts();
  }, []);

  function GetSingelUser(id) {
    return users.find((e) => e.id === id);
  }

  // دالة الشراء
  const handleBuy = (e, product, quantity = 1) => {
    if (!user) return;

    const totalPrice = product.price * quantity;

    // ✅ تأكد من الرصيد
    if (user.balance < totalPrice) {
      console.log("رصيد غير كافي 🚫");
      return;
    }

    // ✅ تأكد من المخزون
    if (product.inStock < quantity) {
      console.log("المخزون غير كافي 🚫");
      return;
    }

    // خصم الرصيد
    const updatedBalance = user.balance - totalPrice;
    const { password, ...safeUser } = user;

    // تحديث المنتج (خصم من المخزون)
    const UpdatedProduct = {
      ...product,
      inStock: product.inStock - quantity,
    };

    // 🛒 نحدث المشتريات (مش السلة)
    const updatedPurchases = [
      ...(user.purchases || []),
      {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity,
        date: new Date().toISOString(),
      },
    ];

    // تحديث بيانات اليوزر
    const newUser = {
      ...safeUser,
      balance: updatedBalance,
      purchases: updatedPurchases,
    };

    // ✅ Debug
    console.log("✅ Bought Product:", UpdatedProduct);
    console.log("✅ User After Buy:", newUser);

    // هنا تبعت للتخزين
    updateProduct(product.id, UpdatedProduct);
    updateUser(user.id, newUser);
  };




  // Modal For Show Details Product
  function ShowDetailsModal({ product, setSelectedProduct }) {
    const [showComments, setShowComments] = useState(false); // 👈 نتحكم في ظهور AddComments
    const { addNotification } = useNotificationStore();

    const handleAddToCart = (product, quantity = 1) => {
      if (!user) return;

      // نشوف المنتج موجود في الكارت ولا لأ
      const existingItem = user.cart.find((item) => item.productId === product.id);

      let updatedCart;
      if (existingItem) {
        // ✅ نزود الكمية لو موجود
        updatedCart = user.cart.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // ✅ نضيفه جديد
        updatedCart = [
          ...user.cart,
          {
            productId: product.id,
            name: product.name,
            price: product.price,
            quantity,
          },
        ];
      }

      // ✅ نعمل نسخة جديدة لليوزر
      const { password, ...safeUser } = user;
      const newUser = {
        ...safeUser,
        cart: updatedCart,
      };

      // ✅ هنا تبعت للستور / API
      updateUser(user.id, newUser);


      // 🟢 إنشاء إشعار جديد بعد إضافة المنتج للسلة
      addNotification({
        userId: user.id,                 // اللي عمل الحدث
        productId: product.id,           // المنتج اللي ضافه
        type: NOTIFICATION_TYPES.ADD_TO_CART,             // نوع الإشعار
        message: `${user.name} added ${product.name} to their cart 🛒`,
        seen: false,                     // لسه متشافش
        for: "admin",                    // الإشعار موجه للأدمن
        date: new Date().toISOString()   // التاريخ الحالي
      });


      // navigate('/cart');
      setIsModale(false);

    };

    return (
      <motion.div
        key="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="w-full h-full bg-black bg-opacity-50 fixed top-0 left-0 flex justify-center items-center z-50"
        onClick={() => {
          setSelectedProduct(product);
          setIsModale(false);
        }}
      >
        <motion.div
          key="modal"
          className="bg-gray-800 w-[650px]  text-white p-6 rounded-lg shadow-lg"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0 }}
          transition={{ type: "spring", stiffness: 900, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
          onAnimationComplete={() => {
            // ✅ أول ما الأنيميشن يخلص نظهر AddComments
            if (addComentModal) setShowComments(true);
          }}
        >
          <h2 className="text-2xl font-bold mb-4 bg-[#7c7c7c] text-center rounded-t">
            {product.name}
          </h2>
          <p className="">
          </p>
          <span className="flex items-center gap-2 border-l px-2  mb-2 text-green-600 "><FaMoneyBillWave />{product.price}</span>

          <p className="border-l px-2 text-gray-300 text-lg font-black mb-2">
            Category: {product.category}
          </p>

          {user?.role === "user" && (
            <div className="flex gap-4 items-center justify-around">
              <TooltipWrapper>
                <button data-title="add To cart"
                  onClick={() => handleAddToCart(product)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg  mt-4"
                >
                  <FaShoppingCart />
                </button>
              </TooltipWrapper>

              <TooltipWrapper>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg  mt-4"
                  onClick={e => handleBuy(e, product)}
                  data-title="buy now">
                  <FaCreditCard />
                </button>
              </TooltipWrapper>
            </div>
          )}

          <div className="flex justify-end mt-6">
            <button
              onClick={() => setIsModale(false)}
              className="bg-red-600 w-full hover:bg-red-700 px-4 py-2 rounded-b text-sm"
            >
              close
            </button>
          </div>
          {user && (
            <p className="text-yellow-400  font-semibold mb-2 flex items-center justify-center my-5 gap-2">
              <FaMoneyBillWave />
              Balance: {user.balance} EGP
            </p>
          )}

          <AnimatePresence mode="wait">
            {/* {showComments && addComentModal && (
              <AddComments onAdd={e => AddComment(product.id, e)} />
            )} */}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    );
  }

  // Modal For Edite Product
  function EditingProduct({ product }) {
    const { updateProduct, setIsEditing } = useProductStore();
    const [formData, setFormData] = React.useState({
      name: product.name,
      price: product.price,
      category: product.category,
      inStock: product.inStock || 1,
      comments: product.comments || [],
      favorites: product.favorites || [],
    });

    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      updateProduct(product.id, formData);
      setIsEditing(false);
    };

    return (
      <motion.div
        key="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="w-full h-full bg-black bg-opacity-50 fixed top-0 left-0 flex justify-center items-center z-50"
        onClick={() => setIsEditing(false)}
      >
        <motion.div
          key="modal"
          className="bg-gray-800 w-[400px] text-white p-6 rounded-lg shadow-lg"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0 }}
          transition={{ type: "spring", stiffness: 900, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
        >
          <h2 className="text-xl font-bold mb-4">✏️ تعديل المنتج</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="اسم المنتج"
              className="p-2 rounded text-black"
            />
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="السعر"
              className="p-2 rounded text-black"
            />
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="الفئة"
              className="p-2 rounded text-black"
            />
            <div className="flex justify-end gap-2 mt-4">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg text-sm"
              >
                إلغاء
              </button>
              <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded-lg text-sm"
              >
                حفظ
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    );
  }

  const handelEdite = (e, p) => {
    e.stopPropagation();
    if (e.target.dataset.name === "edite") {
      setSelectedProduct(p);
      setIsEditing(true);
    }
  };



  const handelAddFave = (e, product, user) => {
    AddFavorite(product.id, user.id, user, product);
  };

  // const AddComment = (id, comment) => {
  //   addComents(id, comment, user.id);
  //   setIsModale(false, false);
  // };

  return (
    <>
      <div className="p-6 bg-gray-900 min-h-screen text-white">
        <button
          onClick={fetchProducts}
          className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded-lg text-sm"
        >
          🔄 تحديث المنتجات
        </button>
        {user && (
          <div className="text-center my-4">
            <p className="text-lg font-semibold flex items-center justify-center gap-2">
              <FaMoneyBillWave className="text-green-400" />
              Balance: <span className="text-green-400">{user.balance} EGP</span>
            </p>
          </div>
        )}



        <h1 className="text-3xl font-bold mb-6 text-center">📦 قائمة المنتجات</h1>

        {loading && <p className="text-center">⏳ جاري تحميل المنتجات...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        <div className="grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <ProductCard
              p={p}
              setSelectedProduct={setSelectedProduct}
              selectedProduct={selectedProduct}
              handelAddFave={handelAddFave}
              setIsModale={setIsModale}
              handelEdite={handelEdite}
              key={p.id}
              user={user}
              deleteProduct={deleteProduct}
              setOpenModaleComments={setOpenModaleComments}
            />
          ))}
        </div>

        {products.length === 0 && !loading && !error && (
          <p className="text-center text-gray-400 mt-10">
            🚫 لا توجد منتجات متاحة حالياً
          </p>
        )}
      </div>

      <AnimatePresence mode="wait">
        {isModale && selectedProduct && (
          <ShowDetailsModal setSelectedProduct={setSelectedProduct} product={selectedProduct} />
        )}
      </AnimatePresence>
      <AnimatePresence mode="wait">
        {isEditing && selectedProduct && (
          <EditingProduct product={selectedProduct} />
        )}
      </AnimatePresence>
      <AnimatePresence mode="wait">
        {openModaleComments && (
          <CommentModal
            key="comment-modal"   // ✅ خلي المفتاح ثابت
            product={selectedProduct}
            onClose={() => setOpenModaleComments(false)}
            user={user}
          />
        )}
      </AnimatePresence>
    </>
  );
}
