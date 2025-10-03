import { useState } from "react";
import useAuthStore from "../Store/useAuthStore";
import { motion, AnimatePresence } from "framer-motion";

// ✅ كده تعمل Wrapper لأي عملية وتشيك على blocked
export default function useBlockedCheck() {
    const { user } = useAuthStore();
    const [blockedModal, setBlockedModal] = useState(false);

    // دالة تلف حوالين أي Action
    const runWithCheck = (action) => {
        if (user?.blocked) {
            setBlockedModal(true);
            console.log(user)
            return;
        }
        action();
    };

    const BlockedPopup = () => (
        <AnimatePresence>
            {blockedModal && (
                <motion.div
                    className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setBlockedModal(false)}
                >
                    <motion.div
                        className="bg-white p-6 rounded-xl shadow-xl max-w-sm text-center"
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0.8 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h2 className="text-xl font-bold text-red-600 mb-2">🚫 Blocked</h2>
                        <p className="text-gray-700 mb-4">
                            Your account is blocked. You cannot perform this action.
                        </p>
                        <button
                            onClick={() => setBlockedModal(false)}
                            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
                        >
                            Close
                        </button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>


    );

    return { runWithCheck, BlockedPopup };
}
