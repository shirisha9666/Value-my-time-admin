import React, { useState, useEffect, useContext } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Star,
  Award,
  Calendar,
  ChevronLeft,
  MessageSquare,
  Video,
  Shield,
  Clock,
  UserPen,
  ExternalLink,
  Pencil,
  Check,
  X,
  Camera,
} from "lucide-react";
import { ExpertContext } from "./expertsContext";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../../axios";
import toast from "react-hot-toast";

export default function ExpertView() {
  const { id } = useParams();

  const [expert, setExpert] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingName, setEditingName] = useState(false);
  const [nameValue, setNameValue] = useState("");
  const [nameLoading, setNameLoading] = useState(false);
  const [profilePicLoading, setProfilePicLoading] = useState(false);
  let navigation = useNavigate();
  const {
    selectedPage,
    limit,
    tagname,
    handleAllExperts,
    handleverifyWithoutKYC,
    kycLoading,
    kycStatus,
    expertView,
    handleAllExpertview,
    ratingData,
    score,
  } = useContext(ExpertContext);

  const handleProfilePicUpdate = async (file) => {
    if (!file) return;
    setProfilePicLoading(true);
    try {
      const formData = new FormData();
      formData.append("profilePicture", file);
      await axiosInstance.patch(
        `/experts/mobile/expert/profilepic/update/${id}`,
        formData,
      );
      await handleAllExpertview(id);
      toast.success("Profile picture updated successfully");
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to update profile picture",
      );
    } finally {
      setProfilePicLoading(false);
    }
  };

  const handleNameUpdate = async () => {
    if (!nameValue.trim()) return;
    setNameLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", nameValue.trim());
      await axiosInstance.patch(
        `/experts/mobile/expert/profilepic/update/${id}`,
        formData,
      );
      await handleAllExpertview(id);
      toast.success("Name updated successfully");
      setEditingName(false);
      await handleAllExperts(selectedPage, limit, tagname);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update name");
    } finally {
      setNameLoading(false);
    }
  };

  useEffect(() => {
    const fetchExpertProfile = async () => {
      try {
        setLoading(true);
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Mock data that would typically come from an API based on an ID
        const mockData = {
          id: "exp_123",
          name: "Meera Deshmukh",
          title: "Senior Gemologist & Master Valuer",
          Rank: "1",
          experience: "15+ Years",
          rating: 4.9,
          reviewsCount: 342,
          location: "Mumbai, India (Available Online)",
          availability: "Next available: Tomorrow at 10:00 AM",
          bio: "With over 15 years of experience in the fine jewelry industry, I specialize in diamond grading, antique jewelry valuation, and custom bridal design. I have a passion for helping clients find the perfect piece that tells their unique story while ensuring authenticity and value.",
          image:
            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          specialties: [
            "Diamond Grading",
            "Bridal Jewelry",
            "Antique Valuation",
            "Custom Design",
          ],
          languages: ["English", "Hindi", "Marathi"],
          education: "GIA Graduate Gemologist",
        };

        setExpert(mockData);
      } catch (err) {
        setError("Failed to load expert profile. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchExpertProfile();
  }, []);

  useEffect(() => {
    handleAllExpertview(id);
  }, []);
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-600 font-medium">
            Loading expert profile...
          </p>
        </div>
      </div>
    );
  }

  if (error || !expert) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center max-w-md w-full border border-red-100">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Oops!</h2>
          <p className="text-slate-600 mb-6">{error || "Expert not found"}</p>
          <button
            onClick={() => window.location.reload()}
            className="w-full bg-amber-600 text-white py-3 px-4 rounded-xl font-medium hover:bg-amber-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  let details = expertView?.expertProfileId;

  const getProfileCompletion = () => {
    let completed = 0;
    let total = 8;
    const missingFields = [];

    if (expertView?.name) completed++;
    else missingFields.push("Name");
    if (expertView?.profilePicture?.url) completed++;
    else missingFields.push("Profile Picture");
    if (details?.bio) completed++;
    else missingFields.push("Bio");
    if (details?.experience?.length > 0) completed++;
    else missingFields.push("Experience");
    if (details?.Location?.length > 0) completed++;
    else missingFields.push("Locations");
    if (details?.Languages?.length > 0) completed++;
    else missingFields.push("Languages");
    if (details?.consultationType) completed++;
    else missingFields.push("Consultation Type");
    if (details?.consultationFee) completed++;
    else missingFields.push("Consultation Fees");

    const percentage = Math.round((completed / total) * 100);
    return {
      percentage: isNaN(percentage) ? 0 : percentage,
      missingFields,
    };
  };

  const { percentage: completionPercentage, missingFields } =
    getProfileCompletion();

  console.log("score", score);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header/Nav */}
      <header className="bg-white sticky top-0 z-10 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Left: Back button */}
          <button
            onClick={() => navigation("/experts")}
            className="p-2 -ml-2 text-slate-600 hover:bg-slate-50 rounded-full transition-colors flex items-center gap-2"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="font-medium hidden sm:inline">Back</span>
          </button>

          {/* Center: Title */}
          <div className="font-semibold text-slate-900 absolute left-1/2 -translate-x-1/2">
            Expert Profile
          </div>

          {/* Right: Edit button */}
          <button
            onClick={() => navigation(`/experts/update/${details.userId}`)}
            className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3 py-2 rounded-lg transition-colors text-sm font-medium"
          >
            <UserPen size={16} />
            <span className="hidden sm:inline">Edit Profile</span>
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Profile Completion Banner */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Profile Completeness
              </h2>
              <p className="text-slate-600 mt-1">
                Complete the missing fields to hit 100% and attract more
                clients.
              </p>
            </div>
            <div className="text-4xl font-black text-amber-600 drop-shadow-sm">
              {score?.percentage}
            </div>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-4 mb-6 shadow-inner">
            <div
              className="bg-gradient-to-r from-amber-400 to-amber-600 h-4 rounded-full transition-all duration-1000 ease-in-out relative flex items-center justify-end"
              style={{ width: `${score?.percentage}` }}
            >
              {score?.percentage > 0 && (
                <div className="w-3 h-3 bg-white/30 rounded-full mr-1"></div>
              )}
            </div>
          </div>

          {score?.missingFieldsList.length > 0 && (
            <div className="bg-amber-50 rounded-2xl p-5 border border-amber-100">
              <h3 className="font-semibold text-amber-900 mb-3 flex items-center gap-2">
                <Shield className="w-5 h-5 text-amber-600" />
                Fields missing to complete your profile:
              </h3>
              <div className="flex flex-wrap gap-2">
                {score?.missingFieldsList.map((field, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-white border border-amber-200 text-amber-800 text-sm font-medium rounded-lg shadow-sm"
                  >
                    {field}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Verification Panel */}

        <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 mb-6">
          <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Expert Verification
              </h3>
              <p className="text-sm text-slate-500 mt-0.5">
                Manually verify or reject this expert without KYC
              </p>
            </div>

            {/* Current status pill */}
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full ${
                details?.status === "Verified"
                  ? "bg-emerald-50 text-emerald-700"
                  : details?.status === "Rejected"
                    ? "bg-red-50 text-red-700"
                    : "bg-amber-50 text-amber-700"
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              {details?.status || "Pending"}
            </span>
          </div>

          <div className="h-px bg-slate-100 mb-5" />

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => handleverifyWithoutKYC(score.userId, "Verified")}
              disabled={kycLoading}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-emerald-50 text-emerald-800 hover:bg-emerald-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {kycLoading && kycStatus === "Verified" ? (
                <div className="w-4 h-4 border-2 border-emerald-700 border-t-transparent rounded-full animate-spin" />
              ) : (
                <Check className="w-4 h-4" />
              )}
              Verify expert
            </button>

            <button
              onClick={() => handleverifyWithoutKYC(score.userId, "Rejected")}
              disabled={kycLoading}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-red-50 text-red-800 hover:bg-red-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {kycLoading && kycStatus === "Rejected" ? (
                <div className="w-4 h-4 border-2 border-red-700 border-t-transparent rounded-full animate-spin" />
              ) : (
                <X className="w-4 h-4" />
              )}
              Reject expert
            </button>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden sticky top-24">
              <div className="h-32 bg-gradient-to-r from-amber-700 to-amber-500"></div>
              <div className="px-6 pb-6 relative">
                <label className="w-32 h-32 rounded-full border-4 border-white bg-slate-200 mx-auto -mt-16 overflow-hidden relative z-1 shadow-md block cursor-pointer group">
                  <img
                    src={expertView?.profilePicture?.url}
                    alt={expertView?.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-full">
                    {profilePicLoading ? (
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Camera className="w-6 h-6 text-white" />
                    )}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    disabled={profilePicLoading}
                    onChange={(e) => handleProfilePicUpdate(e.target.files[0])}
                  />
                </label>

                <div className="text-center mt-4 mb-6">
                  {editingName ? (
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <input
                        type="text"
                        value={nameValue}
                        onChange={(e) => setNameValue(e.target.value)}
                        onKeyDown={(e) =>
                          e.key === "Enter" && handleNameUpdate()
                        }
                        autoFocus
                        className="text-center text-lg font-bold border border-slate-300 rounded-lg px-3 py-1 w-44 focus:outline-none focus:border-amber-500"
                      />
                      <button
                        onClick={handleNameUpdate}
                        disabled={nameLoading}
                        className="p-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition disabled:opacity-60"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setEditingName(false)}
                        className="p-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg transition"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <h1 className="text-2xl font-bold text-slate-900">
                        {expertView?.name}
                      </h1>
                      <button
                        onClick={() => {
                          setNameValue(expertView?.name || "");
                          setEditingName(true);
                        }}
                        className="p-1 text-slate-400 hover:text-amber-600 transition"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                  <p className="text-amber-700 font-medium mt-1">
                    {details?.experience[0]?.designation}
                  </p>

                  <p className="text-amber-700 font-medium mt-1">
                    {expertView?.phoneNumber}
                  </p>

                  <p className="text-amber-700 font-medium mt-1">
                    {expertView?.createdAt}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-slate-600 bg-slate-50 p-3 rounded-xl">
                    <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                    <div>
                      <span className="font-bold text-slate-900">
                        {ratingData.avgRating}
                      </span>
                      <span className="text-sm ml-1">
                        ({ratingData.totalMessages} reviews)
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-slate-600 bg-slate-50 p-3 rounded-xl">
                    <div>
                      <span className="font-bold text-slate-900">Rank:</span>
                      <span className="text-sm ml-5">
                        {expertView.rank || 0}
                      </span>
                    </div>
                  </div>
                  {/* <div className="flex items-center gap-3 text-slate-600 bg-slate-50 p-3 rounded-xl">
                    <Award className="w-5 h-5 text-amber-600" />
                    <span className="font-medium text-slate-900">
                      {expert.experience} Experience
                    </span>
                  </div> */}

                  <div className="flex items-center gap-3 text-slate-600 bg-slate-50 p-3 rounded-xl">
                    <MapPin className="w-5 h-5 text-slate-400" />
                    <span className="text-sm">{details?.Location[0]}</span>
                  </div>
                </div>

                {/* Quick Actions */}
              </div>
            </div>
          </div>

          {/* Right Column: Details */}
          <div className="lg:col-span-2 space-y-8">
            <div
              className={`border rounded-2xl p-4 flex items-center justify-between ${
                details?.status === "Verified"
                  ? "bg-emerald-50 border-emerald-100"
                  : "bg-red-50 border-red-100"
              }`}
            >
              <div
                className={`flex items-center gap-3 ${
                  details?.status === "Verified"
                    ? "text-emerald-800"
                    : "text-red-800"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    details?.status === "Verified"
                      ? "bg-emerald-100"
                      : "bg-red-100"
                  }`}
                >
                  <Clock className="w-5 h-5" />
                </div>

                <div>
                  <p
                    className={`text-sm font-medium uppercase tracking-wider ${
                      details?.status === "Verified"
                        ? "text-emerald-600"
                        : "text-red-600"
                    }`}
                  >
                    Status
                  </p>
                  <p className="font-semibold">
                    {details?.status || "Not Verified"}
                  </p>
                </div>
              </div>
            </div>

            {/* About Section */}
            <section className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-4">
                About Me
              </h2>
              <p className="text-slate-600 leading-relaxed">{details?.bio}</p>
            </section>

            {/* Specialties & Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  Consultation Fees{" "}
                  <span className="bg-amber-50 text-amber-800 border border-amber-100 text-sm font-medium px-3 py-1.5 rounded-lg">
                    {details?.consultationType}
                  </span>
                </h3>

                <div className="space-y-4">
                  {/* In-Person */}
                  <div className="flex flex-col gap-2">
                    <span className="font-semibold text-slate-700">
                      In-Person (Meet)
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-amber-50 text-amber-800 border border-amber-100 text-sm font-medium px-3 py-1.5 rounded-lg">
                        Price: ₹
                        {details?.consultationFee?.personMeetPrice?.price ||
                          "N/A"}
                      </span>
                      <span className="bg-amber-50 text-amber-800 border border-amber-100 text-sm font-medium px-3 py-1.5 rounded-lg">
                        Duration:{" "}
                        {details?.consultationFee?.personMeetPrice?.duration ||
                          "N/A"}
                      </span>
                    </div>
                  </div>

                  {/* Video Call */}
                  <div className="flex flex-col gap-2">
                    <span className="font-semibold text-slate-700">
                      Video Call
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-amber-50 text-amber-800 border border-amber-100 text-sm font-medium px-3 py-1.5 rounded-lg">
                        Price: ₹
                        {details?.consultationFee?.videoCallPrice?.price ||
                          "N/A"}
                      </span>
                      <span className="bg-amber-50 text-amber-800 border border-amber-100 text-sm font-medium px-3 py-1.5 rounded-lg">
                        Duration:{" "}
                        {details?.consultationFee?.videoCallPrice?.duration ||
                          "N/A"}
                      </span>
                    </div>
                  </div>

                  {/* Voice Call */}
                  <div className="flex flex-col gap-2">
                    <span className="font-semibold text-slate-700">
                      Voice Call
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-amber-50 text-amber-800 border border-amber-100 text-sm font-medium px-3 py-1.5 rounded-lg">
                        Price: ₹
                        {details?.consultationFee?.voiceCallPrice?.price ||
                          "N/A"}
                      </span>
                      <span className="bg-amber-50 text-amber-800 border border-amber-100 text-sm font-medium px-3 py-1.5 rounded-lg">
                        Duration:{" "}
                        {details?.consultationFee?.voiceCallPrice?.duration ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                </div>
              </section>

              <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  Experience
                </h3>

                <ul className="space-y-4">
                  {details?.experience?.length > 0 ? (
                    details.experience.map((item) => (
                      <li
                        key={item._id}
                        className="border border-slate-100 rounded-xl p-4"
                      >
                        <span className="block text-sm text-slate-500 mb-1">
                          {item.company}
                        </span>

                        <span className="text-slate-900 font-semibold block">
                          {item.designation}
                        </span>

                        <span className="text-slate-600 text-sm mt-1 block">
                          {item.description || "No description available"}
                        </span>
                      </li>
                    ))
                  ) : (
                    <span className="text-slate-500 text-sm">
                      No experience available
                    </span>
                  )}
                </ul>
              </section>

              <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  Information
                </h3>

                <ul className="space-y-4">
                  {/* Languages */}
                  <li>
                    <span className="block text-sm text-slate-500 mb-2">
                      Languages
                    </span>

                    <div className="flex flex-wrap gap-2">
                      {details?.Languages?.length > 0 ? (
                        details.Languages.map((lang, index) => (
                          <span
                            key={index}
                            className="bg-blue-50 text-blue-800 border border-blue-100 text-sm font-medium px-3 py-1.5 rounded-lg"
                          >
                            {lang}
                          </span>
                        ))
                      ) : (
                        <span className="text-slate-500 text-sm">
                          No languages available
                        </span>
                      )}
                    </div>
                  </li>

                  {/* Locations */}
                  <li>
                    <span className="block text-sm text-slate-500 mb-2">
                      Locations
                    </span>

                    <div className="flex flex-wrap gap-2">
                      {details?.Location?.length > 0 ? (
                        details.Location.map((loc, index) => (
                          <span
                            key={index}
                            className="bg-green-50 text-green-800 border border-green-100 text-sm font-medium px-3 py-1.5 rounded-lg"
                          >
                            {loc}
                          </span>
                        ))
                      ) : (
                        <span className="text-slate-500 text-sm">
                          No locations available
                        </span>
                      )}
                    </div>
                  </li>

                  {/* HashTags */}
                  <li>
                    <span className="block text-sm text-slate-500 mb-2">
                      HashTags
                    </span>

                    <div className="flex flex-wrap gap-2">
                      {details?.HashTags?.length > 0 ? (
                        details.HashTags.map((tag, index) => (
                          <span
                            key={index}
                            className="bg-amber-50 text-amber-800 border border-amber-100 text-sm font-medium px-3 py-1.5 rounded-lg"
                          >
                            #{tag}
                          </span>
                        ))
                      ) : (
                        <span className="text-slate-500 text-sm">
                          No hashtags available
                        </span>
                      )}
                    </div>
                  </li>
                </ul>
              </section>
            </div>

            {/* FAQs */}
            {details?.myFaqs?.length > 0 && (
              <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  Frequently Asked Questions
                </h3>
                <div className="space-y-3">
                  {details.myFaqs.map((faq, index) => (
                    <div
                      key={faq._id || index}
                      className="bg-slate-50 rounded-2xl p-4 border border-slate-100"
                    >
                      <p className="font-semibold text-slate-800">
                        Q: {faq.question}
                      </p>
                      {faq.answer && (
                        <p className="text-slate-600 text-sm mt-2">
                          A: {faq.answer}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Known Networks */}
            {details?.KnowNetworks?.length > 0 && (
              <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  Known Networks
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {details.KnowNetworks.map((network) => (
                    <a
                      key={network._id}
                      href={
                        network.url.startsWith("http")
                          ? network.url
                          : `https://${network.url}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200 hover:border-amber-300 hover:bg-amber-50 transition-colors"
                    >
                      <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-200 flex-shrink-0">
                        {network.profilePic?.url ? (
                          <img
                            src={network.profilePic.url}
                            alt={network.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-amber-100 text-amber-700 font-bold text-lg">
                            {network.name?.charAt(0)?.toUpperCase()}
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-slate-900 truncate">
                          {network.name}
                        </p>
                        <p className="text-sm text-slate-500 truncate">
                          {network.Designation}
                        </p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
