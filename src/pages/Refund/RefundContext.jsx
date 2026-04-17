import { createContext, useEffect, useState } from "react";
import axiosInstance from "../../axios";
import toast from "react-hot-toast";

export const RefundContext = createContext();

const RefundComponet = ({ children }) => {
  const [RefundData, setRefundData] = useState([]);
  const [refundLoading, setRefundLoading] = useState(false);
  const [loading, setLoading] = useState(null);
  const [page, setPage] = useState(null);
  const [totalPages, setTotalPages] = useState(null);
  const [status, setStatus] = useState("");
  const [walletRequest, setWalletRequest] = useState("");
  const [loadingHandle,setLoadingHandler]=useState("")

  const handleAllRefund = async (page, totalPages, status) => {
    try {
      setRefundLoading(true);
      const resp = await axiosInstance.get("/refund/get/admin", {
        params: {
          page,
          limit: totalPages,
          status,
          // expertName: searchName,
        },
      });

      setRefundData(resp?.data);
    } catch (error) {
      console.log("error.handleAllRefund", error);
    } finally {
      setRefundLoading(false);
    }
  };
  const handleAdminApproval = async (id, status) => {
    try {
      setLoading(id);
      setLoadingHandler(status)

      const resp = await axiosInstance.patch(`/refund/status/${id}`, {
        status,
      });
      await handleAllRefund(page, totalPages, "");

      toast.success(resp?.data?.message);
    } catch (error) {
      console.log("error.AdminApproval", error);
    } finally {
      setLoading(null);
    }
  };
  useEffect(() => {
    handleAllRefund(page, totalPages, status);
  }, []);

  return (
    <RefundContext.Provider
      value={{
        page,
        totalPages,
        status,

        RefundData,
        refundLoading,
        loading,
        setTotalPages,
        setStatus,
        setWalletRequest,
        walletRequest,
        setPage,
        loadingHandle,
        handleAllRefund,
        handleAdminApproval,
      }}
    >
      {children}
    </RefundContext.Provider>
  );
};

export default RefundComponet;
