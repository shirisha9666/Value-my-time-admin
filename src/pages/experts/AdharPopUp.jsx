import axios from "axios";
import { CheckCircle, XCircle } from "lucide-react";
import React, { useContext, useState } from "react";
import { ExpertContext } from "./expertsContext";
import toast from "react-hot-toast";

const AdharPopUp = ({ handleCloseModal}) => {
  const [token, setToken] = useState(localStorage.getItem("token"));

  const baseURL = "https://buymytime-api.onrender.com/api";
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
  } = useContext(ExpertContext);

  const [loading, setLoading] = useState(false);
  let userId = showAdharDetails._id;

  const handleAdharVarification = async (status) => {
    try {
      setLoading(true);
      const response = await axios.patch(
        `${baseURL}/experts/varify/experts/${userId}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );
      await handleAllExperts(page, limit, tagname);
      handleCloseModal()
      toast.success(response.data.message);
      console.log("Verification success", response.data.message);
    } catch (error) {
      console.log("handleAdharVarification.error", error);
    } finally {
      setLoading(false);
    }
  };
  console.log(" showAdharDetails", showAdharDetails);
  return (
    <div className="space-y-6">
      {/* ID Card Placeholder */}
      <div className="bg-slate-50 rounded-xl p-6 border-2 border-dashed border-slate-200 text-center">
        <div className="mx-auto h-12 w-12 text-slate-400 mb-2">
          <img src={showAdharDetails?.expertKYCId?.url || "https://cdn.pixabay.com/photo/2021/12/12/20/00/play-6865967_1280.jpg"}/>
          {/* <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"
            />
          </svg> */}
        </div>
        <p className="text-sm font-medium text-slate-900">
          Aadhaar / ID Verification
        </p>
        <p className="text-xs text-slate-500 mt-1">Provided by Signzy (Mock)</p>

        <div className="mt-4 grid grid-cols-2 gap-4 text-left bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
          <div>
            <p className="text-xs text-slate-400 uppercase">Aadhaar Number</p>
            <p className="text-sm font-semibold text-slate-700">
              XXXX-XXXX-1234
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400 uppercase">DOB</p>
            <p className="text-sm font-semibold text-slate-700">12/05/1990</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          onClick={() => handleAdharVarification("Verified")}
          className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-xl hover:bg-emerald-700 transition-colors font-medium shadow-sm shadow-emerald-200"
        >
          <CheckCircle size={18} />

          {loading ? "loading..." : "Approve Expert"}
        </button>
        <button
          onClick={() => handleAdharVarification("Rejected")}
          className="flex-1 flex items-center justify-center gap-2 bg-white text-rose-600 border border-rose-200 px-4 py-2.5 rounded-xl hover:bg-rose-50 transition-colors font-medium"
        >
          <XCircle size={18} />
          {loading ? "loading..." : "Reject Application"}
        </button>
      </div>
    </div>
  );
};

export default AdharPopUp;
