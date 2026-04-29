import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import {
  MapPin,
  Star,
  ExternalLink,
  Shield,
  Clock,
} from "lucide-react";

const BASE_URL = "https://buymytime-api.onrender.com/api";

export default function ShareView() {
  const { id } = useParams();
  const [expertData, setExpertData] = useState(null);
  const [ratingData, setRatingData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchExpert = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${BASE_URL}/user/dashboard/get/${id}`);
        setExpertData(res.data.result);
        setRatingData(res.data.rating);
      } catch (err) {
        setError(
          err?.response?.data?.message ||
            "Expert profile not found or unavailable."
        );
      } finally {
        setLoading(false);
      }
    };
    fetchExpert();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-600 font-medium">Loading expert profile...</p>
        </div>
      </div>
    );
  }

  if (error || !expertData) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center max-w-md w-full border border-red-100">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Profile Unavailable
          </h2>
          <p className="text-slate-600 mb-6">
            {error || "This expert profile could not be found."}
          </p>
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

  const details = expertData?.expertProfileId;

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Minimal branded header — no nav links, no auth controls */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-center">
          <span className="font-semibold text-slate-700 text-sm tracking-wide">
            Expert Profile
          </span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ── Left: Profile Card ── */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden lg:sticky lg:top-24">
              <div className="h-32 bg-gradient-to-r from-amber-700 to-amber-500" />
              <div className="px-6 pb-6 relative">
                <div className="w-32 h-32 rounded-full border-4 border-white bg-slate-200 mx-auto -mt-16 overflow-hidden shadow-md">
                  {expertData?.profilePicture?.url ? (
                    <img
                      src={expertData.profilePicture.url}
                      alt={expertData.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-amber-100 text-amber-700 font-bold text-4xl">
                      {expertData?.name?.charAt(0)?.toUpperCase()}
                    </div>
                  )}
                </div>

                <div className="text-center mt-4 mb-6">
                  <h1 className="text-2xl font-bold text-slate-900">
                    {expertData?.name}
                  </h1>
                  {details?.experience?.[0]?.designation && (
                    <p className="text-amber-700 font-medium mt-1">
                      {details.experience[0].designation}
                    </p>
                  )}
                </div>

                <div className="space-y-3">
                  {ratingData && (
                    <div className="flex items-center gap-3 text-slate-600 bg-slate-50 p-3 rounded-xl">
                      <Star className="w-5 h-5 text-amber-500 fill-amber-500 shrink-0" />
                      <div>
                        <span className="font-bold text-slate-900">
                          {ratingData.avgRating ?? "—"}
                        </span>
                        <span className="text-sm ml-1">
                          ({ratingData.totalMessages ?? 0} reviews)
                        </span>
                      </div>
                    </div>
                  )}

                  {expertData?.rank != null && (
                    <div className="flex items-center gap-3 text-slate-600 bg-slate-50 p-3 rounded-xl">
                      <span className="font-bold text-slate-900">Rank:</span>
                      <span className="text-sm ml-2">
                        {expertData.rank || 0}
                      </span>
                    </div>
                  )}

                  {details?.Location?.[0] && (
                    <div className="flex items-center gap-3 text-slate-600 bg-slate-50 p-3 rounded-xl">
                      <MapPin className="w-5 h-5 text-slate-400 shrink-0" />
                      <span className="text-sm">{details.Location[0]}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ── Right: Details ── */}
          <div className="lg:col-span-2 space-y-6">

            {/* Verification status */}
            <div
              className={`border rounded-2xl p-4 flex items-center gap-3 ${
                details?.status === "Verified"
                  ? "bg-emerald-50 border-emerald-100"
                  : "bg-amber-50 border-amber-100"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  details?.status === "Verified"
                    ? "bg-emerald-100"
                    : "bg-amber-100"
                }`}
              >
                <Clock
                  className={`w-5 h-5 ${
                    details?.status === "Verified"
                      ? "text-emerald-600"
                      : "text-amber-600"
                  }`}
                />
              </div>
              <div>
                <p
                  className={`text-xs font-semibold uppercase tracking-wider ${
                    details?.status === "Verified"
                      ? "text-emerald-600"
                      : "text-amber-600"
                  }`}
                >
                  Status
                </p>
                <p className="font-semibold text-slate-800">
                  {details?.status || "Pending Verification"}
                </p>
              </div>
            </div>

            {/* About */}
            {details?.bio && (
              <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-3">
                  About
                </h2>
                <p className="text-slate-600 leading-relaxed">{details.bio}</p>
              </section>
            )}

            {/* Consultation Fees */}
            {details?.consultationFee && (
              <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  Consultation Fees
                  {details?.consultationType && (
                    <span className="ml-2 bg-amber-50 text-amber-800 border border-amber-100 text-sm font-medium px-3 py-1 rounded-lg">
                      {details.consultationType}
                    </span>
                  )}
                </h3>
                <div className="space-y-4">
                  {[
                    { label: "In-Person (Meet)", key: "personMeetPrice" },
                    { label: "Video Call", key: "videoCallPrice" },
                    { label: "Voice Call", key: "voiceCallPrice" },
                  ].map(({ label, key }) => {
                    const fee = details.consultationFee[key];
                    if (!fee) return null;
                    return (
                      <div key={key} className="flex flex-col gap-1.5">
                        <span className="font-semibold text-slate-700">
                          {label}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          <span className="bg-amber-50 text-amber-800 border border-amber-100 text-sm font-medium px-3 py-1.5 rounded-lg">
                            Price: ₹{fee.price || "N/A"}
                          </span>
                          <span className="bg-amber-50 text-amber-800 border border-amber-100 text-sm font-medium px-3 py-1.5 rounded-lg">
                            Duration: {fee.duration || "N/A"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Experience */}
              {details?.experience?.length > 0 && (
                <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">
                    Experience
                  </h3>
                  <ul className="space-y-4">
                    {details.experience.map((item, idx) => (
                      <li
                        key={item._id || idx}
                        className="border border-slate-100 rounded-xl p-4"
                      >
                        <span className="block text-sm text-slate-500 mb-1">
                          {item.company}
                        </span>
                        <span className="text-slate-900 font-semibold block">
                          {item.designation}
                        </span>
                        {item.description && (
                          <span className="text-slate-600 text-sm mt-1 block">
                            {item.description}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Languages / Locations / HashTags */}
              <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  Information
                </h3>
                <ul className="space-y-4">
                  {details?.Languages?.length > 0 && (
                    <li>
                      <span className="block text-sm text-slate-500 mb-2">
                        Languages
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {details.Languages.map((lang, i) => (
                          <span
                            key={i}
                            className="bg-blue-50 text-blue-800 border border-blue-100 text-sm font-medium px-3 py-1.5 rounded-lg"
                          >
                            {lang}
                          </span>
                        ))}
                      </div>
                    </li>
                  )}

                  {details?.Location?.length > 0 && (
                    <li>
                      <span className="block text-sm text-slate-500 mb-2">
                        Locations
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {details.Location.map((loc, i) => (
                          <span
                            key={i}
                            className="bg-green-50 text-green-800 border border-green-100 text-sm font-medium px-3 py-1.5 rounded-lg"
                          >
                            {loc}
                          </span>
                        ))}
                      </div>
                    </li>
                  )}

                  {details?.HashTags?.length > 0 && (
                    <li>
                      <span className="block text-sm text-slate-500 mb-2">
                        HashTags
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {details.HashTags.map((tag, i) => (
                          <span
                            key={i}
                            className="bg-amber-50 text-amber-800 border border-amber-100 text-sm font-medium px-3 py-1.5 rounded-lg"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </li>
                  )}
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
                  {details.myFaqs.map((faq, i) => (
                    <div
                      key={faq._id || i}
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
                  {details.KnowNetworks.map((network, i) => (
                    <a
                      key={network._id || i}
                      href={network.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200 hover:border-amber-300 hover:bg-amber-50 transition-colors"
                    >
                      <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-200 shrink-0">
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
                      <ExternalLink className="w-4 h-4 text-amber-500 shrink-0" />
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
