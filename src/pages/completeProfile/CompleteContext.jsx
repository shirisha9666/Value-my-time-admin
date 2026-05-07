import { createContext, useState } from "react";
import axiosInstance from "../../axios";
import toast from "react-hot-toast";

export const CompletedContext = createContext();

const CompleterdProfileComponent = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [publickLoadingId, setPublickLoadingId] = useState(null);
  const [PublickRequests, setPublickRequests] = useState([]);
  const [publickError, setPublicError] = useState("");
  const [status,setStatus]=useState("")
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);

  const handleAllPublickRequest = async (page, limit) => {
    try {
      setLoading(true);
      setPublicError("");

      const resp = await axiosInstance.get(`/completeProfile/all/`, {
        params: {
          limit,
          page,
        },
      });
      const result = resp.data.message;
      setPublickRequests(resp.data);
      console.log("resp.data.setPublickRequests", resp.data);
    } catch (error) {
      let msg = error.response.data.message;
      toast.error(msg);

      if (msg === "Notifications not found") {
        setPublickRequests([]);
      } else {
        setPublicError(msg || "Failed to load chat");
      }
      console.log("error in handleBookingChat", error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprovedRequest = async (id, payload) => {
    try {
      setPublickLoadingId(id);
      setStatus(payload)

      const resp = await axiosInstance.patch(`/completeProfile/update/${id}`, {
        status: payload,
      });
      const result = resp.data.message;
      await handleAllPublickRequest(page, limit);
      toast.success(result || "Successfully updated");
      console.log("result", result);
    } catch (error) {
      const msg = error?.response?.data?.message || "Something went wrong";

      toast.error(msg);

      console.log("error in handleMarkRead", error);
    } finally {
      setPublickLoadingId(null);
            setStatus("")
    }
  };

  return (
    <CompletedContext.Provider
      value={{
        loading,
        handleAllPublickRequest,
        PublickRequests,
        handleApprovedRequest,

        page,
        limit,
        setPage,
        publickLoadingId,
        status
      }}
    >
      {children}
    </CompletedContext.Provider>
  );
};

export default CompleterdProfileComponent;
