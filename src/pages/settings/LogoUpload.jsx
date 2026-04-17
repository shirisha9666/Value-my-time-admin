import React, { useState } from "react";
import { motion } from "framer-motion";
import { Upload, X, Image as ImageIcon, CheckCircle2 } from "lucide-react";

const LogoUploadCard = ({ title, description, id }) => {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (file) => {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const removeImage = () => {
    setPreview(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
    >
      <div className="p-6 border-b border-slate-100">
        <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
        <p className="text-sm text-slate-500 mt-1">{description}</p>
      </div>

      <div className="p-6">
        {!preview ? (
          <div
            className={`relative flex flex-col items-center justify-center p-10 border-2 border-dashed rounded-xl transition-all duration-200 ease-in-out ${
              dragActive
                ? "border-indigo-500 bg-indigo-50/50"
                : "border-slate-300 bg-slate-50 hover:bg-slate-100"
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              id={id}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              accept="image/*"
              onChange={handleChange}
            />
            <div className="bg-white p-4 rounded-full shadow-sm mb-4">
              <Upload className="w-8 h-8 text-indigo-500" />
            </div>
            <p className="text-slate-700 font-medium mb-1">
              Click or drag image to upload
            </p>
            <p className="text-slate-500 text-sm">PNG, JPG, SVG (max. 2MB)</p>
          </div>
        ) : (
          <div className="relative group rounded-xl overflow-hidden border border-slate-200 bg-slate-50 flex items-center justify-center p-4 min-h-[200px]">
            <button
              onClick={removeImage}
              className="absolute top-4 right-4 z-10 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-sm text-slate-500 hover:text-red-500 hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={preview}
              alt="Preview"
              className="max-h-48 object-contain rounded-lg shadow-sm"
            />
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm flex items-center space-x-2 text-sm font-medium text-emerald-600">
              <CheckCircle2 className="w-4 h-4" />
              <span>Ready to save</span>
            </div>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button
            disabled={!preview}
            className={`px-6 py-2.5 rounded-lg font-medium transition-all shadow-sm ${
              preview
                ? "bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow shadow-indigo-200"
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
            }`}
          >
            Save Changes
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default function SettingsForm() {
  return (
    <div className="min-h-screen bg-slate-50/50 p-6 md:p-10">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-4"
        >
          <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-200 text-indigo-600">
            <ImageIcon className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
              App Branding
            </h1>
            <p className="text-slate-500">
              Manage your application and header logos
            </p>
          </div>
        </motion.div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-6">
          <LogoUploadCard
            id="app-logo"
            title="Application Logo"
            description="Used for app icon, splash screen, and main identity. Square format recommended."
          />
          <LogoUploadCard
            id="header-logo"
            title="Header Logo"
            description="Displayed on the top navigation bar. Horizontal format recommended."
          />
        </div>
      </div>
    </div>
  );
}
