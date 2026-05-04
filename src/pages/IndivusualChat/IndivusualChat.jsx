import React, { useContext, useEffect, useState } from "react";
import { IndivusualChatContext } from "./IndivusualChatContext";
import { useParams } from "react-router-dom";

const IndivusualChat = () => {
  const { chatloading, handleBookingChat, userChat, chatError } = useContext(
    IndivusualChatContext,
  );
  const { id } = useParams();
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
  console.log("userChat", userChat);

  const [newMessage, setNewMessage] = useState("");

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const newMsg = {
      id: messages.length + 1,
      sender: "admin",
      text: newMessage,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    };

    setMessages([...messages, newMsg]);
    setNewMessage("");
  };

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
                    src="https://i.pravatar.cc/150?u=a042581f4e29026024d"
                    alt="User Avatar"
                    className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                  />
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-800">
                    Alex Johnson
                  </h2>
                  <p className="text-sm text-green-600 font-medium">Online</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Chat Messages */}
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
                    {message.receiverId.role === "user" ||
                      (message.receiverId.role === "expert" && (
                        <div className="flex-shrink-0 mr-3">
                          <img
                            src={message?.receiverId?.profilePicture?.url}
                            alt="Avatar"
                            className="w-8 h-8 rounded-full"
                          />
                        </div>
                      ))}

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
            </div>

            {/* Message Input */}
            <div className="p-4 bg-white border-t border-gray-200">
              <form
                onSubmit={handleSendMessage}
                className="flex flex-row items-center gap-2"
              >
                <button
                  type="button"
                  className="flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-full hover:bg-gray-100"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                    />
                  </svg>
                </button>

                <div className="flex-grow relative">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="w-full flex w-full border border-gray-300 rounded-full focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 pl-4 pr-12 h-12 bg-gray-50 transition-all text-gray-700"
                    placeholder="Type your message here..."
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </button>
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
