import React, { useContext, useEffect, useRef, useState } from "react";
import { IndivusualChatContext } from "./IndivusualChatContext";
import { useParams } from "react-router-dom";
import axiosInstance from "../../axios";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";

const IndivusualChat = () => {
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const { chatloading, handleBookingChat, userChat, chatError } = useContext(
    IndivusualChatContext,
  );
    const { user } = useAuth();
  const { id, name } = useParams();
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "user",
      text: "Hello, I have a question about my recent order.",
      timestamp: "10:30 AM",
      avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
    },
    {
      id: 2,
      sender: "admin",
      text: "Hi there! I would be happy to help. Can you please provide your order number?",
      timestamp: "10:32 AM",
      avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    },
    {
      id: 3,
      sender: "user",
      text: "Sure, it is #ORD-94827.",
      timestamp: "10:33 AM",
      avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
    },
    {
      id: 4,
      sender: "admin",
      text: "Thank you. Let me check the status for you. It looks like it was shipped yesterday and should arrive by tomorrow.",
      timestamp: "10:35 AM",
      avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    },
  ]);
  useEffect(() => {
    handleBookingChat(id);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [userChat]);

  const handleSendMessage = async (e) => {
    try {
      e.preventDefault();
      setLoading(true);

      const resp = await axiosInstance.post(`/indivusual/chat/post/${id}`, {
        message: newMessage,
      });
      const result = resp?.data?.message;
      await handleBookingChat(id);
      toast.success(result || "message sent successfully");
      setNewMessage("");
    } catch (error) {
      console.log("error.handleSendMessage", error);
    } finally {
      setLoading(false);
    }
  };

  console.log("user",user?.profilePicture?.url)

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-gray-50 antialiased text-gray-800">
      <div className="flex flex-row h-full w-full overflow-x-hidden">
        {/* Chat Area */}
        <div className="flex flex-col flex-auto h-full p-6">
          <div className="flex flex-col flex-auto flex-shrink-0 rounded-2xl bg-white h-full border border-gray-200 shadow-sm overflow-hidden">
            {/* Chat Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-white shadow-sm z-10">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img
                    src={user?.profilePicture?.url}
                    alt="User Avatar"
                    className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                  />
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-800">{name}</h2>
                  {/* <p className="text-sm text-green-600 font-medium">Online</p> */}
                </div>
              </div>
            </div>

            {/* Chat Messages */}
            {/* <div className="flex flex-col h-full overflow-x-auto mb-4 bg-gray-50/50 p-6">
              <div className="flex flex-col gap-y-4">
                {userChat.map((message) => (
                  <div
                    key={message.id}
                    className={`flex items-end ${
                      message?.senderId?.role === "admin"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    {["user", "expert"].includes(message?.receiverId?.role) && (
                      <div className="flex-shrink-0 mr-3">
                        <img
                          src={message?.receiverId?.profilePicture?.url}
                          alt="Avatar"
                          className="w-8 h-8 rounded-full"
                        />
                      </div>
                    )}
                    <div
                      className={`flex flex-col space-y-1 text-sm max-w-md mx-2 ${
                        message?.senderId?.role === "admin"
                          ? "items-end"
                          : "items-start"
                      }`}
                    >
                      <div
                        className={`px-4 py-3 rounded-2xl shadow-sm ${
                          message?.senderId?.role === "admin"
                            ? "bg-blue-600 text-white rounded-br-none"
                            : "bg-white text-gray-800 border border-gray-200 rounded-bl-none"
                        }`}
                      >
                        <p>{message.message}</p>
                      </div>
                      <span className="text-xs text-gray-400 px-1">
                        {message.createdAt}
                      </span>
                    </div>

                    {message?.senderId?.role === "admin" && (
                      <div className="flex-shrink-0 ml-3">
                        <img
                          src={message?.senderId?.profilePicture?.url}
                          alt="Avatar"
                          className="w-8 h-8 rounded-full"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div> */}
            <div className="flex flex-col h-full overflow-x-auto mb-4 bg-gray-50/50 p-6">
  <div className="flex flex-col gap-y-4">
    {userChat.map((message) => (
      <div
        key={message.id}
        className={`flex items-end ${
          message?.senderId?.role === "admin"
            ? "justify-end"
            : "justify-start"
        }`}
      >
        {/* LEFT SIDE (user / expert) */}
        {message?.senderId?.role !== "admin" && (
          <div className="flex-shrink-0 mr-3">
            <img
              src={message?.senderId?.profilePicture?.url}
              alt="Avatar"
              className="w-8 h-8 rounded-full"
            />
          </div>
        )}

        {/* MESSAGE */}
        <div
          className={`flex flex-col space-y-1 text-sm max-w-md mx-2 ${
            message?.senderId?.role === "admin"
              ? "items-end"
              : "items-start"
          }`}
        >
          <div
            className={`px-4 py-3 rounded-2xl shadow-sm ${
              message?.senderId?.role === "admin"
                ? "bg-blue-600 text-white rounded-br-none"
                : "bg-white text-gray-800 border border-gray-200 rounded-bl-none"
            }`}
          >
            <p>{message.message}</p>
          </div>
          <span className="text-xs text-gray-400 px-1">
            {message.createdAt}
          </span>
        </div>

        {/* RIGHT SIDE (admin) */}
        {message?.senderId?.role === "admin" && (
          <div className="flex-shrink-0 ml-3">
            <img
              src={message?.senderId?.profilePicture?.url}
              alt="Avatar"
              className="w-8 h-8 rounded-full"
            />
          </div>
        )}
      </div>
    ))}
  </div>
</div>

            {/* Message Input */}
            <div className="p-4 bg-white border-t border-gray-200">
              <form
                onSubmit={handleSendMessage}
                className="flex flex-row items-center gap-2"
              >
                <div className="flex-grow relative">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="w-full flex w-full border border-gray-300 rounded-full focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 pl-4 pr-12 h-12 bg-gray-50 transition-all text-gray-700"
                    placeholder="Type your message here..."
                  />
                  <div ref={messagesEndRef} />
                </div>

                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  className={`flex items-center justify-center h-12 w-12 rounded-full text-white transition-all shadow-md ${
                    newMessage.trim()
                      ? "bg-blue-600 hover:bg-blue-700 hover:shadow-lg"
                      : "bg-blue-300 cursor-not-allowed"
                  }`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 transform translate-x-px translate-y-px"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndivusualChat;
