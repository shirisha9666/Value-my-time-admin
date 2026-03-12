import { createContext, useState } from "react";
import axiosInstance from "../axios";

export const ChatContext = createContext();

const ChatComponent = ({ children }) => {
  const [chatloading, setChatLoading] = useState(null);
  const [bookingChat, setBookingChat] = useState([]);
  const [chatError, setChatError] = useState("");
  // adminUpdateBookingSchedule
  const handleBookingChat = async (id) => {
    try {
      setChatLoading(id);
      setChatError("");
      setBookingChat([]);

      const resp = await axiosInstance.get(`/user/chat/get/${id}`);
      const result = resp.data.message;
      setBookingChat(resp.data);
    } catch (error) {
      let msg = error.response.data.message;

      if (msg === "Not Found Booking Chat") {
        setBookingChat([]);
      } else {
        setChatError(msg || "Failed to load chat");
      }
      console.log("error in handleBookingChat", error);
    } finally {
      setChatLoading(null);
    }
  };

  return (
    <ChatContext.Provider
      value={{ chatloading, handleBookingChat, bookingChat, chatError }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export default ChatComponent;
