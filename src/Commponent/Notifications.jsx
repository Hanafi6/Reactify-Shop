import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useNotificationStore from "../Store/useNotificationStore ";
import useAuthStore from "../Store/useAuthStore";
import NOTIFICATION_TYPES from "../Notif/notificationTypes";
import { FaShoppingCart, FaCreditCard, FaBell } from "react-icons/fa";

export default function NotificationsPage() {
    const { notifications, markAsSeen } = useNotificationStore();
    const { user } = useAuthStore();
    const navigate = useNavigate();

    useEffect(() => {
        // لما تفتح صفحة النوتفيكيشن → يتعمل seen للكل
        if (!user) return;
        notifications.forEach((n) => {
            const viewer = n.seenBy?.find(
                (s) => s.id === user.id && s.role === user.role
            );
            if (!viewer || !viewer.seen) {
                markAsSeen(n.id, user.role, user.id);
            }
        });
    }, [notifications, user, markAsSeen]);

    // دالة تجيب أيقونة مناسبة حسب النوع
    const getIcon = (type) => {
        switch (type) {
            case NOTIFICATION_TYPES.ADD_TO_CART:
                return <FaShoppingCart className="text-blue-500" />;
            case NOTIFICATION_TYPES.PAYMENT:
                return <FaCreditCard className="text-green-500" />;
            default:
                return <FaBell className="text-gray-500" />;
        }
    };

    return (
        <div className="max-w-2xl mx-auto mt-8 p-4 bg-[#002fff] shadow rounded">
            <h2 className="text-2xl font-bold mb-4">Notifications</h2>

            {notifications.length === 0 ? (
                <p className="text-gray-500">No notifications yet</p>
            ) : (
                <ul className="space-y-3">
                    {notifications
                        .slice()
                        .reverse() // الأحدث فوق
                        .map((n) => {
                            const viewer = n.seenBy?.find(
                                (s) => s.id === user?.id && s.role === user?.role
                            );
                            const isUnread = !viewer || !viewer.seen;

                            return (
                                <li
                                    key={n.id}
                                    className={`flex items - center gap - 3 p - 3 rounded cursor - pointer transition 
                    ${isUnread ? "bg-blue-50 hover:bg-blue-100" : "bg-gray-50 hover:bg-gray-100"} `}
                                    onClick={() => {
                                        if (n.targetPage) {
                                            navigate(n.targetPage);
                                        }
                                    }}
                                >
                                    <span className="text-xl">{getIcon(n.type)}</span>
                                    <div className="flex-1">
                                        <p className="text-sm">{n.message}</p>
                                        <span className="text-xs text-gray-500">
                                            {new Date(n.createdAt).toLocaleString()}
                                        </span>
                                    </div>
                                    {isUnread && (
                                        <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                                    )}
                                </li>
                            );
                        })}
                </ul>
            )}
        </div>
    );
}
