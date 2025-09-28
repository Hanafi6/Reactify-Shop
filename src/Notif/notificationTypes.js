// 🧩 جميع أنواع الإشعارات في السيستم

const NOTIFICATION_TYPES = {
  // 🧍‍♂️ User Actions
  USER_REGISTER: "user_register",         // لما يسجل حساب جديد
  USER_LOGIN: "user_login",               // لما يعمل تسجيل دخول
  ADD_TO_CART: "add_to_cart",             // لما يضيف منتج للسلة
  BUY_PRODUCT: "buy_product",             // لما يشتري منتج
  LIKE_PRODUCT: "like_product",           // لما يعمل لايك على منتج
  ADD_COMMENT: "add_comment",             // لما يضيف تعليق جديد

  // 🧑‍💼 Admin Actions
  ADMIN_LOGIN: "admin_login",             // دخول الأدمن
  ADMIN_LOGOUT: "admin_logout",           // خروج الأدمن
  ADMIN_ADD_PRODUCT: "admin_add_product", // لما الأدمن يضيف منتج
  ADMIN_DELETE_PRODUCT: "admin_delete_product", // لما الأدمن يحذف منتج
  ADMIN_BLOCK_USER: "admin_block_user",   // لما الأدمن يعمل بلوك ليوزر

  // ⚙️ System or General
  SYSTEM_ALERT: "system_alert",           // إشعار عام من السيستم
  INFO_MESSAGE: "info_message",           // إشعار معلوماتي
};

export default NOTIFICATION_TYPES;
// يمكنك إضافة أنواع إشعارات أخرى حسب الحاجة