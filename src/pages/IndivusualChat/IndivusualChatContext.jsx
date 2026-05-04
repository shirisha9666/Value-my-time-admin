import { createContext, useState } from "react";
import axiosInstance from "../../axios";


export const IndivusualChatContext = createContext();

const IndivusualChatComponent = ({ children }) => {
  const [chatloading, setChatLoading] = useState(null);
  const [userChat, setUserChat] = useState([]);
  const [chatError, setChatError] = useState("");
  // adminUpdateBookingSchedule
  const handleBookingChat = async (id) => {
    try {
      setChatLoading(id);
      setChatError("");
      setUserChat([]);

      const resp = await axiosInstance.get(`/indivusual/chat/get/${id}`);
      const result = resp.data.message;
      setUserChat(resp.data);
    } catch (error) {
      let msg = error.response.data.message;

      if (msg === "Not Found Booking Chat") {
        setUserChat([]);
      } else {
        setChatError(msg || "Failed to load chat");
      }
      console.log("error in handleBookingChat", error);
    } finally {
      setChatLoading(null);
    }
  };

  return (
    <IndivusualChatContext.Provider
      value={{ chatloading, handleBookingChat, userChat, chatError }}
    >
      {children}
    </IndivusualChatContext.Provider>
  );
};

export default IndivusualChatComponent;
