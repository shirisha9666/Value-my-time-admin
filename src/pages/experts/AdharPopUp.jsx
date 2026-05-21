import axios from "axios";
import { CheckCircle, XCircle } from "lucide-react";
import React, { useContext, useState } from "react";
import { ExpertContext } from "./expertsContext";
import toast from "react-hot-toast";
import axiosInstance from "../../axios";

const AdharPopUp = ({ handleCloseModal }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));

  const {
    allExpertsData,
    tagname,
    setTagName,
    handleAllExperts,
    page,
    limit,
    expertDetails,
    showAdharDetails,
    handleAllExpertById,
    expertView,
    score,
  } = useContext(ExpertContext);

  const [loading, setLoading] = useState(false);
  const [storeStatus, setStoreStatus] = useState("");
  let userId = showAdharDetails._id;

  const handleAdharVarification = async (status) => {
    try {
      setLoading(true);
      setStoreStatus(status);
      const response = await axiosInstance.patch(
        `/experts/varify/experts/${userId}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );
      await handleAllExperts(page, limit, tagname);
      handleCloseModal();
      toast.success(response.data.message);
      console.log("Verification success", response.data.message);
    } catch (error) {
      let message=error?.response?.data?.message
      console.log("handleAdharVarification.error", message);
       toast.error(response.data.message);
    } finally {
      setLoading(false);
      setStoreStatus("");
    }
  };

  return (
    <div className="space-y-6">
      {/* ID Card Placeholder */}
      {/* <div className="rounded-xl p-6 border-2 border-dashed border-slate-200 text-center">
        <div className="mx-auto  w-102 text-slate-400 mb-2 ">
          <img
            className=" object-cover rounded-lg border"
            src={
              showAdharDetails?.expertKYCId?.aadhaar?.aadhaarFile?.url ||
              "https://cdn.pixabay.com/photo/2021/12/12/20/00/play-6865967_1280.jpg"
            }
          />
        </div>
        <p className="text-sm font-medium text-slate-900">
          Aadhaar / ID Verification
        </p>
        <p className="text-xs text-slate-500 mt-1">
          Provided by {showAdharDetails?.name}
        </p>
      </div> */}

      <div className="rounded-xl p-6 border-2 border-dashed border-slate-200 text-center">
        <div className="mx-auto w-72 mb-2">
          <img
            className="w-full h-52 object-cover rounded-lg border"
            src={
              showAdharDetails?.expertKYCId?.aadhaar?.aadhaarFile?.url ||
              "https://cdn.pixabay.com/photo/2021/12/12/20/00/play-6865967_1280.jpg"
            }
            alt="Aadhaar"
          />
        </div>

        <p className="text-sm font-medium text-slate-900">
          Aadhaar / ID Verification
        </p>

        <p className="text-xs text-slate-500 mt-1">
          Provided by {showAdharDetails?.name}
        </p>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          onClick={() => handleAdharVarification("Verified")}
          className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-xl hover:bg-emerald-700 transition-colors font-medium shadow-sm shadow-emerald-200"
        >
          <CheckCircle size={18} />

          {storeStatus === "Verified" ? "Loading..." : "Approve Expert"}
        </button>
        <button
          onClick={() => handleAdharVarification("Rejected")}
          className="flex-1 flex items-center justify-center gap-2 bg-white text-rose-600 border border-rose-200 px-4 py-2.5 rounded-xl hover:bg-rose-50 transition-colors font-medium"
        >
          <XCircle size={18} />
          {storeStatus === "Rejected" ? "Loading..." : "Reject Application"}
        </button>
      </div>
    </div>
  );
};

export default AdharPopUp;
