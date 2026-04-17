import { createContext, useEffect, useState } from "react";
import axiosInstance from "../../axios";
import toast from "react-hot-toast";

export const PayoutContext = createContext();

const PayoutComponent = ({ children }) => {
  const [payOutsData, setPayOutsData] = useState([]);
  const [payoutsLoading, setpayOutsLoading] = useState(false);
  const [loading, setLoading] = useState(null);
  const [page, setPage] = useState(null);
  const [totalPages, setTotalPages] = useState(null);
  const [status, setStatus] = useState("");
  const [walletRequest, setWalletRequest] = useState("");
  const [rowhandle,setRowHandle]=useState("")

  const handleAllPayouts = async (page, totalPages, status) => {
    try {
      setpayOutsLoading(true);
      const resp = await axiosInstance.get("/expert/wallet/get", {
        params: {
          page,
          limit: totalPages,
          status,
          // expertName: searchName,
        },
      });

      setPayOutsData(resp?.data);
    } catch (error) {
      console.log("error.handleAllPayouts", error);
    } finally {
      setpayOutsLoading(false);
    }
  };
  const handleAdminApproval = async (id, status) => {

    try {
      setLoading(id);
      setRowHandle(status)

      const resp = await axiosInstance.patch(`/expert/wallet/status/${id}`, {
        status,
      });
      await handleAllPayouts(page, totalPages, "");
     
      toast.success(resp?.data?.message)

    } catch (error) {
      console.log("error.AdminApproval", error);
    } finally {
      setLoading(null);
    }
  };
  useEffect(() => {
    handleAllPayouts(page, totalPages, status);
  }, []);

  return (
    <PayoutContext.Provider
      value={{
        page,
        totalPages,
        status,

        payOutsData,
        payoutsLoading,
        loading,
        setTotalPages,
        setStatus,
        setWalletRequest,
        walletRequest,
        setPage,
        rowhandle,
        handleAllPayouts,
        handleAdminApproval,
      }}
    >
      {children}
    </PayoutContext.Provider>
  );
};

export default PayoutComponent;
