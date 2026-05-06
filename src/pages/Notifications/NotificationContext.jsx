import { createContext, useState } from "react";
import axiosInstance from "../../axios";
import toast from "react-hot-toast";

export const NotificationChatContext = createContext();

const NotificationComponent = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [notificationDetails, setNotificationsDetails] = useState([]);
  const [notificationError, setNotificationError] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [markAllLoading, setMarkAllLoading] = useState(false);
  const [markOneLoadingId, setMarkOneLoadingId] = useState(null);
  const [notificationread, setNotificationread] = useState();

  // const [markReadId, setMarkReadId] = useState("");
  // adminUpdateBookingSchedule
  const handleAllNotifications = async (page, limit, notificationread) => {
    try {
      setLoading(true);
      setNotificationError("");

      const resp = await axiosInstance.get(`/notifications/all/`, {
        params: {
          limit,
          page,
          read: notificationread,
        },
      });
      const result = resp.data.message;
      setNotificationsDetails(resp.data);
      console.log("resp.data.setNotificationsDetails", resp.data);
    } catch (error) {
      let msg = error.response.data.message;
      toast.error(msg);

      if (msg === "Notifications not found") {
        setNotificationsDetails([]);
      } else {
        setNotificationError(msg || "Failed to load chat");
      }
      console.log("error in handleBookingChat", error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkRead = async (markReadId) => {
    try {
      if (!markReadId) {
        setMarkAllLoading(true);
      } else {
        setMarkOneLoadingId(markReadId);
      }
      const payload = markReadId ? { id: markReadId } : {};

      const resp = await axiosInstance.patch(`/notifications/update/`, payload);
      const result = resp.data.message;
      await handleAllNotifications(page, limit);
      toast.success(result || "Successfully updated");
      console.log("result", result);
    } catch (error) {
      const msg = error?.response?.data?.message || "Something went wrong";

      toast.error(msg);

      console.log("error in handleMarkRead", error);
    } finally {
      if (!markReadId) {
        setMarkAllLoading(false);
      } else {
        setMarkOneLoadingId(null);
      }
    }
  };

  return (
    <NotificationChatContext.Provider
      value={{
        loading,
        handleAllNotifications,
        notificationDetails,
        handleMarkRead,
        markAllLoading,
        markOneLoadingId,
        page,
        limit,
        setPage,
        notificationread,
        setNotificationread,
      }}
    >
      {children}
    </NotificationChatContext.Provider>
  );
};

export default NotificationComponent;
