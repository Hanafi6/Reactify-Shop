import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import useAuthStore from "../Store/useAuthStore";

export default function ProtectedRoute({ children, allowedRoles }) {
  const { token, user } = useAuthStore();
  const location = useLocation();

  // ✅ السماح فقط للـ login/register لو مفيش توكن
  if (!token) {
    if (location.pathname === "/login" || location.pathname === "/register") {
      return children;
    }
    return <Navigate to="/login" replace />;
  }

  // ✅ لو فيه توكن
  if (token) {
    // لو بيحاول يروح login أو register يرجعه للـ home
    if (location.pathname === "/login" || location.pathname === "/register") {
      return <Navigate to="/" replace />;
    }

    // ✅ حماية حسب الدور
    if (allowedRoles && !allowedRoles.includes(user?.role)) {
      return <Navigate to="/" replace />;
    }

    // ✅ يسمح له يدخل الصفحة
    return children;
  }

  return children;
}
