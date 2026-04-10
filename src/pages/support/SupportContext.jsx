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
  const [walletRequest, setWalletRequest] = useState("");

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
  const handleAdminApproval = async (id, status) => {
    try {
      setLoading(status);

      const resp = await axiosInstance.patch(`/expert/wallet/status/${id}`, {
        status,
      });
      await handleAllSuppotTicketes(page, totalPages, "");

      toast.success(resp?.data?.message);
    } catch (error) {
      console.log("error.AdminApproval", error);
    } finally {
      setLoading(null);
    }
  };
  useEffect(() => {
    handleAllSuppotTicketes(page, totalPages, status, ticketName);
  }, []);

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
        setWalletRequest,
        walletRequest,
        setPage,
        handleAllSuppotTicketes,
        handleAdminApproval,
        setTicketName,
        ticketName,
      }}
    >
      {children}
    </SupportContext.Provider>
  );
};

export default SupportComponent;
