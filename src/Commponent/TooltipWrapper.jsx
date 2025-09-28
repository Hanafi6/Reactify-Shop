// TooltipWrapper.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function TooltipWrapper({ children }) {
  const [show, setShow] = useState(false);
  const [text, setText] = useState("");

  const handleMouseEnter = (e) => {
    // نقرأ أقرب عنصر عليه data-title (لو الضغط جوه الزرار مثلاً)
    const el = e.target.closest?.("[data-title]") || null;
    const title = el?.getAttribute("data-title") || "";
    if (title) {
      setText(title);
      setShow(true);
    }
  };

  const handleMouseLeave = () => {
    setShow(false);
    setText("");
  };

  return (
    <div
      className="relative inline-block"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}

      <AnimatePresence>
        {show && text && (
          <motion.div
            initial={{ opacity: 0, y: 0, scaleX: 0}}
            animate={{ opacity: 1, y: 0, scaleX: 1 }}
            exit={{ opacity: 0, y: 0, scaleX: 0 }}
            transition={{ duration: 0.16 }}
            className="absolute left-1/2 transform -translate-x-1/2 bottom-full mb-2 px-3 py-1 rounded-lg bg-black text-white text-sm shadow-lg whitespace-nowrap z-50 pointer-events-none"
            role="tooltip"
          >
            {text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
