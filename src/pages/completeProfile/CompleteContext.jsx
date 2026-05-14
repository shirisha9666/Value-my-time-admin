import { createContext, useState } from "react";
import axiosInstance from "../../axios";
import toast from "react-hot-toast";

export const CompletedContext = createContext();

const CompleterdProfileComponent = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [publickLoadingId, setPublickLoadingId] = useState(null);
  const [PublickRequests, setPublickRequests] = useState([]);
  const [publickError, setPublicError] = useState("");

  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [kycId, setKycId] = useState(null);

  const handleAllPublickRequest = async (page, limit) => {
    try {
      setLoading(true);
      setPublicError("");

      const resp = await axiosInstance.get(`/completeProfile/all`, {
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
      setPublicError(msg);

      if (msg === "Notifications not found") {
        setPublickRequests([]);
      } else {
        setPublicError(msg || "Failed to load chat");
      }
      console.log("error in handleAllPublickRequest", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAllKycdetails = async (kycID) => {
    try {
      const resp = await axiosInstance.get(`/completeProfile/kyc/checking`, {
        params: {
          id: kycID,
        },
      });

      const data = resp.data;

    
let windomeMessage;
      // WARNING FLOW
      if (data.warning) {
        const confirmBox = window.confirm(data.message);

        return {
          success: confirmBox,
          message: data.message,
          windomeMessage:confirmBox
        };
      }

      // NORMAL FLOW
      return {
        success: data.continueProcess,
        message: data.message,
        windomeMessage

      };
    } catch (error) {
      console.log("error in handleAllKycdetails", error);

      return {
        success: false,
        message: error?.response?.data?.message || "Something went wrong",
      };
    }
  };

  const handleApprovedRequest = async (id, payload) => {
    try {
      setPublickLoadingId(id);
      setStatus(payload);

      // MAIN API
      const resp = await axiosInstance.patch(`/completeProfile/update/${id}`, {
        status: payload,
      });

      const result = resp.data.message;

      await handleAllPublickRequest(page, limit);

      toast.success(result || "Successfully updated");

      console.log("result", result);
    } catch (error) {
      console.log("error in handleApprovedRequest", error);

      const msg = error?.response?.data?.message || "Internal Server Error";

      // toast.error(msg);
    } finally {
      setPublickLoadingId(null);
      setStatus("");
    }
  };
  return (
    <CompletedContext.Provider
      value={{
        loading,
        handleAllPublickRequest,
        PublickRequests,
        handleApprovedRequest,
        handleAllKycdetails,
        page,
        limit,
        setPage,
        publickLoadingId,
        status,
        kycId,
        publickError,
      }}
    >
      {children}
    </CompletedContext.Provider>
  );
};

export default CompleterdProfileComponent;
