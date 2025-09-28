import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

function AddComments({ onAdd }) {
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (comment.trim() === "") return;

    // هنا بنبعت الكومنت للأب (Parent) أو API
    onAdd?.(comment);

    // نفضي الـ input بعد الإضافة
    setComment("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full flex items-center gap-2 p-3 border-t border-gray-300"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <input
        type="text"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        // ref={(input) => input && input.focus()}
        placeholder="اكتب كومنتك هنا..."
        className="flex-1 p-3 border rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      <button
        type="submit"
        className="px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition"
      >
        أضف
      </button>
    </form>
  );
}

export default AddComments;
