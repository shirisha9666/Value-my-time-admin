import React, { useContext, useEffect, useState } from "react";
import {
  Upload,
  Plus,
  Trash2,
  Mic,
  Save,
  ChevronLeft,
  Building,
  Link as LinkIcon,
  DollarSign,
  Clock,
  BadgeCheck,
  Eye,
  MapPin,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../../axios";
import { ExpertContext } from "./expertsContext";
import toast from "react-hot-toast";

function ExpertProfileUpdate() {
  const { id } = useParams();
  const {
    expertView,
    handleAllExpertview,
    ratingData,
    score,
    selectedPage,
    limit,
    tagname,
    handleAllExperts,
  } = useContext(ExpertContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    bio: "",
    consultationType: "", // Virtual, In-Person, Both
    consultationFee: {
      personMeetPrice: { price: "", duration: "" },
      videoCallPrice: { price: "", duration: "" },
      voiceCallPrice: { price: "", duration: "" },
    },
    KnowNetworks: [],
    experience: [],
    Languages: [""],
    myFaqs: [],
    HashTags: [""],
    Location: [""],
    foundationName: "",
    description: "",
    websiteReferalLink: "",
  });

  const [voiceIntro, setVoiceIntro] = useState(null);

  // Flat field handling
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNestedChange = (parent, objectKey, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [parent]: {
        ...prev[parent],
        [objectKey]: { ...prev[parent][objectKey], [field]: value },
      },
    }));
  };

  // Generic Array handling
  const handleArrayAdd = (field, defaultValue) => {
    setFormData((prev) => ({
      ...prev,
      [field]: [...prev[field], defaultValue],
    }));
  };

  const handleArrayRemove = (field, index) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  const handleArrayChange = (field, index, value) => {
    setFormData((prev) => {
      const newArray = [...prev[field]];
      newArray[index] = value;
      return { ...prev, [field]: newArray };
    });
  };

  // Object Array Handling (Experience, Faqs, Networks)
  const handleObjectArrayChange = (field, index, key, value) => {
    setFormData((prev) => {
      const newArray = [...prev[field]];
      newArray[index] = { ...newArray[index], [key]: value };
      return { ...prev, [field]: newArray };
    });
  };

  // Handle Networks with Files
  const handleNetworkFileChange = (index, file) => {
    setFormData((prev) => {
      const newArray = [...prev.KnowNetworks];
      newArray[index] = {...newArray[index], _rawFile: file };
      return { ...prev, KnowNetworks: newArray };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const submission = new FormData();

      // Append flat strings
      submission.append("bio", formData.bio);
      submission.append("consultationType", formData.consultationType);
      submission.append("foundationName", formData.foundationName);
      submission.append("description", formData.description);
      submission.append(
        "Location",
        JSON.stringify(formData.Location.filter((l) => l.trim())),
      );
      submission.append("websiteReferalLink", formData.websiteReferalLink);

      // Append Nested JSON structures
      submission.append(
        "consultationFee",
        JSON.stringify(formData.consultationFee),
      );
      submission.append("experience", JSON.stringify(formData.experience));
      submission.append("myFaqs", JSON.stringify(formData.myFaqs));

      // Append flat arrays (some backends accept multiple appends, or JSON)
      submission.append(
        "Languages",
        JSON.stringify(formData.Languages.filter((l) => l.trim())),
      );
      submission.append(
        "HashTags",
        JSON.stringify(formData.HashTags.filter((h) => h.trim())),
      );

      // Append Networks and corresponding profilePics
      const networksPayload = formData.KnowNetworks.map((net) => ({
        name: net.name,
        url: net.url,
        Designation: net.Designation,
        // profilePic: net.profilePic,
      }));
     
      submission.append("KnowNetworks", JSON.stringify(networksPayload));

      // formData.KnowNetworks.forEach((net) => {
      //   if (net._rawFile) {
      //     submission.append("profilePic", net._rawFile);
      //   }
      // });.

      for (const net of formData.KnowNetworks) {
  if (!net._rawFile && net.profilePic?.url) {
    const blob = await fetch(net.profilePic.url).then((r) => r.blob());

    const file = new File(
      [blob],
      "existing.jpg",
      { type: blob.type }
    );

    submission.append("profilePic", file);
  } else if (net._rawFile) {
    submission.append("profilePic", net._rawFile);
  }
}


      if (voiceIntro) {
        submission.append("voiceIntro", voiceIntro);
      }


      // 1. Validation loop before submission ✅
for (let i = 0; i < formData.KnowNetworks.length; i++) {
  const net = formData.KnowNetworks[i];
  const hasNewFile = !!net._rawFile;
  const hasExisting = net.profilePic?.url && net.profilePic.url.trim() !== "";
  if (!hasNewFile && !hasExisting) {
    toast.error(`Profile picture is required for "${net.name || `Network #${i + 1}`}"`);
    setLoading(false);
    return;
  }
}

      const res = await axiosInstance.patch(
        `/experts/mobile/expert/profile/update/${id}`,
        submission, // ✅ CORRECT
      );
      // await handleAllExpertview(id);
      await handleAllExperts(selectedPage, limit, tagname);
      toast.success("Profile Updated Successfully");
      navigate(`/experts/view/${id}`);
    } catch (error) {
      console.error(error);
      alert("Failed to submit");
    } finally {
      setLoading(false);
    }
  };

  const sectionClasses =
    "bg-white rounded-3xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-6";
  const inputClasses =
    "w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-xl focus:ring-amber-500 focus:border-amber-500 block p-3 transition-colors";
  const labelClasses = "block mb-2 text-sm font-medium text-slate-700";

  useEffect(() => {
    handleAllExpertview(id);
  }, []);

  useEffect(() => {
    const details = expertView?.expertProfileId;
    if (details) {
      setFormData({
        bio: details.bio || "",
        consultationType: details.consultationType || "",
        consultationFee: details.consultationFee || {
          personMeetPrice: { price: "", duration: "" },
          videoCallPrice: { price: "", duration: "" },
          voiceCallPrice: { price: "", duration: "" },
        },
        KnowNetworks: (details.KnowNetworks || []).map((net) => ({
          ...net,
          _rawFile: null,
        })),
        experience: details.experience || [],
        Languages: details.Languages?.length ? details.Languages : [""],
        myFaqs: details.myFaqs || [],
        HashTags: details.HashTags?.length ? details.HashTags : [""],
        Location: details.Location?.length ? details.Location : [""],
        foundationName: details.foundationName || "",
        description: details.description || "",
        websiteReferalLink: details.websiteReferalLink || "",
      });
    }
  }, [expertView]);

  console.log("expertView", expertView);
  return (
    <div className="min-h-screen bg-slate-50 pb-20 font-sans">
      {/* Header */}
      <header className="bg-white sticky top-0 z-10 border-b border-slate-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors flex items-center gap-2"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="font-medium hidden sm:inline">Back</span>
          </button>
          <div className="font-bold text-lg text-slate-900 absolute left-1/2 -translate-x-1/2">
            Update Profile Data
          </div>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium rounded-full transition-all shadow-sm disabled:opacity-70 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" />
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* General Bio Section */}
          <section className={sectionClasses}>
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <BadgeCheck className="w-6 h-6 text-amber-600" />
              <h2 className="text-xl font-bold text-slate-900">
                Basic Information
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className={labelClasses}>Bio</label>
                <textarea
                  name="bio"
                  rows={4}
                  value={formData.bio}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="Tell clients about yourself..."
                ></textarea>
              </div>

              <div>
                <label className={labelClasses}>Foundation Name</label>
                <input
                  type="text"
                  name="foundationName"
                  value={formData.foundationName}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="e.g. Gemology Foundation"
                />
              </div>

              <div>
                <label className={labelClasses}>Description</label>
                <textarea
                  name="description"
                  rows={3}
                  value={formData.description}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="Additional descriptions..."
                ></textarea>
              </div>

              <div>
                <label className={labelClasses}>Website Referral Link</label>
                <input
                  type="url"
                  name="websiteReferalLink"
                  value={formData.websiteReferalLink}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="https://example.com"
                />
              </div>

              {/* <div>
                <label className={labelClasses}>Voice Intro</label>
                <label className="flex items-center justify-center w-full min-h-[8rem] border-2 border-slate-300 border-dashed rounded-2xl cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Mic className="w-8 h-8 text-amber-500 mb-3" />
                    <p className="mb-2 text-sm text-slate-600">
                      <span className="font-semibold text-amber-600">
                        Click to upload
                      </span>{" "}
                      an audio intro
                    </p>
                    <p className="text-xs text-slate-500">MP3, WAV</p>
                    {voiceIntro && (
                      <p className="mt-3 text-sm font-medium text-amber-700 bg-amber-100 px-3 py-1 rounded-full">
                        {voiceIntro.name}
                      </p>
                    )}
                  </div>
                  <input
                    type="file"
                    className="hidden"
                    accept="audio/*"
                    onChange={(e) => setVoiceIntro(e.target.files[0])}
                  />
                </label>
              </div> */}
            </div>
          </section>

          {/* Consultation Fees Section */}
          <section className={sectionClasses}>
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div className="flex items-center gap-3">
                <DollarSign className="w-6 h-6 text-amber-600" />
                <h2 className="text-xl font-bold text-slate-900">
                  Consultation Fees
                </h2>
              </div>
              <div className="w-48">
                <select
                  name="consultationType"
                  value={formData.consultationType}
                  onChange={handleChange}
                  className={inputClasses}
                >
                  <option value="" disabled>
                    Select Type
                  </option>
                  <option value="Paid">Paid</option>
                  <option value="Free">Free</option>
                  <option value="Charity">Charity</option>
                  <option value="NGO">NGO</option>
                </select>
              </div>
            </div>

            <div className="space-y-6">
              {["personMeetPrice", "videoCallPrice", "voiceCallPrice"].map(
                (type, idx) => (
                  <div
                    key={type}
                    className="bg-slate-50 p-5 rounded-2xl border border-slate-200"
                  >
                    <h3 className="font-semibold text-slate-800 mb-4 capitalize">
                      {type
                        .replace(/Price/, "")
                        .replace(/([A-Z])/g, " $1")
                        .trim()}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 block">
                          Price ($/₹)
                        </label>
                        <input
                          type="number"
                          placeholder="e.g. 1500"
                          value={formData.consultationFee[type].price}
                          onChange={(e) =>
                            handleNestedChange(
                              "consultationFee",
                              type,
                              "price",
                              e.target.value,
                            )
                          }
                          className={inputClasses}
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 block">
                          Duration (Mins)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. 30 mins"
                          value={formData.consultationFee[type].duration}
                          onChange={(e) =>
                            handleNestedChange(
                              "consultationFee",
                              type,
                              "duration",
                              e.target.value,
                            )
                          }
                          className={inputClasses}
                        />
                      </div>
                    </div>
                  </div>
                ),
              )}
            </div>
          </section>

          {/* Arrays Data Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Languages */}
            <section className={sectionClasses}>
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                <h2 className="text-xl font-bold text-slate-900">Languages</h2>
                <button
                  type="button"
                  onClick={() => handleArrayAdd("Languages", "")}
                  className="p-2 bg-amber-50 text-amber-600 rounded-full hover:bg-amber-100 transition"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-3">
                {formData.Languages.map((lang, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      type="text"
                      className={inputClasses}
                      value={lang}
                      onChange={(e) =>
                        handleArrayChange("Languages", idx, e.target.value)
                      }
                      placeholder="e.g. English"
                    />
                    <button
                      type="button"
                      onClick={() => handleArrayRemove("Languages", idx)}
                      className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
                {formData.Languages.length === 0 && (
                  <p className="text-sm text-slate-500">No languages added.</p>
                )}
              </div>
            </section>

            {/* Hashtags */}
            <section className={sectionClasses}>
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                <h2 className="text-xl font-bold text-slate-900">Hashtags</h2>
                <button
                  type="button"
                  onClick={() => handleArrayAdd("HashTags", "")}
                  className="p-2 bg-amber-50 text-amber-600 rounded-full hover:bg-amber-100 transition"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-3">
                {formData.HashTags.map((tag, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      type="text"
                      className={inputClasses}
                      value={tag}
                      onChange={(e) =>
                        handleArrayChange("HashTags", idx, e.target.value)
                      }
                      placeholder="e.g. #diamondgrading"
                    />
                    <button
                      type="button"
                      onClick={() => handleArrayRemove("HashTags", idx)}
                      className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
                {formData.HashTags.length === 0 && (
                  <p className="text-sm text-slate-500">No hashtags added.</p>
                )}
              </div>
            </section>

            {/* Location */}
            <section className={sectionClasses}>
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-amber-600" />
                  <h2 className="text-xl font-bold text-slate-900">Location</h2>
                </div>
                <button
                  type="button"
                  onClick={() => handleArrayAdd("Location", "")}
                  className="p-2 bg-amber-50 text-amber-600 rounded-full hover:bg-amber-100 transition"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-3">
                {formData.Location.map((loc, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      type="text"
                      className={inputClasses}
                      value={loc}
                      onChange={(e) =>
                        handleArrayChange("Location", idx, e.target.value)
                      }
                      placeholder="e.g. New York, USA"
                    />
                    <button
                      type="button"
                      onClick={() => handleArrayRemove("Location", idx)}
                      className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
                {formData.Location.length === 0 && (
                  <p className="text-sm text-slate-500">No locations added.</p>
                )}
              </div>
            </section>
          </div>

          {/* Experience Section */}
          <section className={sectionClasses}>
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div className="flex items-center gap-3">
                <Building className="w-6 h-6 text-amber-600" />
                <h2 className="text-xl font-bold text-slate-900">Experience</h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleArrayAdd("experience", {
                    company: "",
                    designation: "",
                    description: "",
                  })
                }
                className="flex items-center gap-1 text-sm font-medium text-amber-600 hover:text-amber-800"
              >
                <Plus className="w-4 h-4" /> Add Experience
              </button>
            </div>

            <div className="space-y-6">
              {formData.experience.map((exp, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 p-5 rounded-2xl border border-slate-200 relative"
                >
                  <button
                    type="button"
                    onClick={() => handleArrayRemove("experience", idx)}
                    className="absolute top-4 right-4 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                    <div>
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 block">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) =>
                          handleObjectArrayChange(
                            "experience",
                            idx,
                            "company",
                            e.target.value,
                          )
                        }
                        className={inputClasses}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 block">
                        Designation
                      </label>
                      <input
                        type="text"
                        value={exp.designation}
                        onChange={(e) =>
                          handleObjectArrayChange(
                            "experience",
                            idx,
                            "designation",
                            e.target.value,
                          )
                        }
                        className={inputClasses}
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 block">
                        Description
                      </label>
                      <textarea
                        rows={2}
                        value={exp.description}
                        onChange={(e) =>
                          handleObjectArrayChange(
                            "experience",
                            idx,
                            "description",
                            e.target.value,
                          )
                        }
                        className={inputClasses}
                      />
                    </div>
                  </div>
                </div>
              ))}
              {formData.experience.length === 0 && (
                <p className="text-sm text-slate-500 text-center py-4">
                  No working experience provided.
                </p>
              )}
            </div>
          </section>

          {/* FAQs Section */}
          <section className={sectionClasses}>
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <h2 className="text-xl font-bold text-slate-900">Custom FAQs</h2>
              <button
                type="button"
                onClick={() =>
                  handleArrayAdd("myFaqs", { question: "", answer: "" })
                }
                className="flex items-center gap-1 text-sm font-medium text-amber-600 hover:text-amber-800"
              >
                <Plus className="w-4 h-4" /> Add FAQ
              </button>
            </div>

            <div className="space-y-4">
              {formData.myFaqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 p-5 rounded-2xl border border-slate-200"
                >
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <div className="flex-1 space-y-4">
                      <div>
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 block">
                          Question
                        </label>
                        <input
                          type="text"
                          value={faq.question}
                          onChange={(e) =>
                            handleObjectArrayChange(
                              "myFaqs",
                              idx,
                              "question",
                              e.target.value,
                            )
                          }
                          className={inputClasses}
                          placeholder="e.g. What is included in diamond grading?"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 block">
                          Answer
                        </label>
                        <textarea
                          rows={2}
                          value={faq.answer}
                          onChange={(e) =>
                            handleObjectArrayChange(
                              "myFaqs",
                              idx,
                              "answer",
                              e.target.value,
                            )
                          }
                          className={inputClasses}
                          placeholder="Provide the answer here..."
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleArrayRemove("myFaqs", idx)}
                      className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition mt-5"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
              {formData.myFaqs.length === 0 && (
                <p className="text-sm text-slate-500 text-center py-4">
                  No FAQs added.
                </p>
              )}
            </div>
          </section>

          {/* KnowNetworks & Profile Pics Section */}
          <section className={sectionClasses}>
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div className="flex items-center gap-3">
                <Eye className="w-6 h-6 text-amber-600" />
                <h2 className="text-xl font-bold text-slate-900">
                  Social & Known Networks
                </h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleArrayAdd("KnowNetworks", {
                    url: "",
                    name: "",
                    Designation: "",
                    profilePic:"",
                    // profilePic: { url: "", public_id: "" },
                    _rawFile: null,
                  })
                }
                className="flex items-center gap-1 text-sm font-medium text-amber-600 hover:text-amber-800"
              >
                <Plus className="w-4 h-4" /> Add Network
              </button>
            </div>

      <div className="space-y-6">
  {formData.KnowNetworks.map((net, idx) => (
    <div
      key={idx}
      className="bg-slate-50 p-5 rounded-2xl border border-slate-200"
    >
      <div className="flex flex-col md:flex-row gap-6">
        {/* Left: Fields */}
        <div className="flex-1 space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 block">
              Platform Name
            </label>
            <input
              type="text"
              value={net.name}
              onChange={(e) =>
                handleObjectArrayChange(
                  "KnowNetworks",
                  idx,
                  "name",           // ✅ was "platform"
                  e.target.value,
                )
              }
              className={inputClasses}
              placeholder="e.g. LinkedIn, Instagram"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 block">
              Profile Link
            </label>
            <input
              type="url"
              value={net.url}
              onChange={(e) =>
                handleObjectArrayChange(
                  "KnowNetworks",
                  idx,
                  "url",            // ✅ was "link"
                  e.target.value,
                )
              }
              className={inputClasses}
              placeholder="https://"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 block">
              Designation
            </label>
            <input
              type="text"
              value={net.Designation}
              onChange={(e) =>
                handleObjectArrayChange(
                  "KnowNetworks",
                  idx,
                  "Designation",    // ✅ new field added
                  e.target.value,
                )
              }
              className={inputClasses}
              placeholder="e.g. CEO, Software Engineer"
            />
          </div>
        </div>

        {/* Right: Picture Upload */}
        <div className="w-full md:w-48">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 block">
            Profile Picture
          </label>
          <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-slate-300 border-dashed rounded-2xl cursor-pointer hover:bg-slate-100 transition overflow-hidden bg-white">
            {net._rawFile ? (
              <div className="flex flex-col items-center w-full p-2 text-center h-full justify-center">
                <img
                  src={URL.createObjectURL(net._rawFile)}
                  className="h-12 w-12 rounded-full object-cover mb-2"
                  alt="Preview"
                />
                <p className="text-xs truncate w-full px-2">
                  {net._rawFile.name}
                </p>
              </div>
            ) : net.profilePic?.url ? (   // ✅ show existing image from backend
              <div className="flex flex-col items-center w-full p-2 text-center h-full justify-center">
                <img
                  src={net.profilePic.url}
                  className="h-12 w-12 rounded-full object-cover mb-2"
                  alt="Profile"
                />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center space-y-2">
                <Upload className="w-6 h-6 text-slate-400" />
                <span className="text-xs font-medium text-slate-500">
                  Upload Pic
                </span>
              </div>
            )}
            <input
              type="file"
              className="hidden"
              accept="image/*"
              onChange={(e) =>
                handleNetworkFileChange(idx, e.target.files[0])
              }
            />
          </label>
        </div>

        <button
          type="button"
          onClick={() => handleArrayRemove("KnowNetworks", idx)}
          className="mt-8 p-3 text-slate-400 h-fit hover:text-red-500 hover:bg-red-50 rounded-xl transition"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  ))}

  {formData.KnowNetworks.length === 0 && (
    <p className="text-sm text-slate-500 text-center py-4">
      No networks added.
    </p>
  )}
</div>
          </section>

          {/* Submit Action */}
          <div className="flex justify-end pt-4 pb-12">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="px-8 py-3 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-full transition-all shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed text-lg flex items-center gap-3"
            >
              <Save className="w-5 h-5" />
              {loading ? "Saving Profile Data..." : "Save Profile Data"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default ExpertProfileUpdate;
