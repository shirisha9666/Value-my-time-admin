import { createContext, useEffect, useState } from "react";
import axiosInstance from "../../axios";
import toast from "react-hot-toast";

export const SupportContext = createContext();

const SupportComponent = ({ children }) => {
  const [supportData, setSupportData] = useState([]);
  const [supportLoading, setSupportLoading] = useState(false);
  const [loading, setLoading] = useState(null);
  const [page, setPage] = useState(null);
  const [totalPages, setTotalPages] = useState(null);
  const [status, setStatus] = useState("");
  const [ticketName, setTicketName] = useState("");
  const [ticketData, setTicketData] = useState("");
  const [ticketError, setTicketError] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [closerequestLoading, setCloseRequestLoading] = useState(false);

  const handleAllSuppotTicketes = async (
    page,
    totalPages,
    status,
    ticketName,
  ) => {
    try {
      setSupportLoading(true);
      const resp = await axiosInstance.get("/support/ticketes/admin/", {
        params: {
          page,
          limit: totalPages,
          ticketName,
          status,
        },
      });

      setSupportData(resp?.data);
    } catch (error) {
      console.log("error.handleAllSuppotTicketes", error);
    } finally {
      setSupportLoading(false);
    }
  };
  const handleTicket = async (id) => {
    try {
      setLoading(id);
      setTicketError("");
      const resp = await axiosInstance.get(`/support/tickete/${id}`);
      console.log("resp", resp);

      setTicketData(resp.data);
    } catch (error) {
      console.log("error.handleTicket", error);
      let message = error.response.data.messsage;
      setTicketError(message);
      console.log("error.AdminApproval", error);
    } finally {
      setLoading(null);
    }
  };
  useEffect(() => {
    handleAllSuppotTicketes(page, totalPages, status, ticketName);
  }, []);

  const handleSendMessages = async (id) => {
    try {
      setChatLoading(true);
      const resp = await axiosInstance.patch(`/support/chat/${id}`, {
        message,
      });
      console.log("resp", resp);
      await handleTicket(id);
      setMessage("");
      toast.success("Message Sent successfully");
    } catch (error) {
      console.log("error.handleSendMessages", error);
    } finally {
      setChatLoading(false);
    }
  };

  const handleCloseRequest = async (id) => {
    try {
      setCloseRequestLoading(true);
      const resp = await axiosInstance.patch(`/support/close/${id}`);

      await handleTicket(id);
       await handleAllSuppotTicketes(page, totalPages, status, ticketName);
      toast.success(
        resp?.data?.message || "Ticket Request Closed Successfully",
      );
      
    } catch (error) {
      console.log("handleCloseRequest.error", error);
    } finally {
      setCloseRequestLoading(false);
    }
  };

  return (
    <SupportContext.Provider
      value={{
        page,
        totalPages,
        status,

        supportData,
        supportLoading,
        loading,
        setTotalPages,
        setStatus,
        setTicketData,
        ticketData,
        setPage,
        handleAllSuppotTicketes,
        handleTicket,
        setTicketName,
        ticketName,
        handleSendMessages,
        message,
        setMessage,
        chatLoading,
        handleCloseRequest,
        closerequestLoading,
      }}
    >
      {children}
    </SupportContext.Provider>
  );
};

export default SupportComponent;
