import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Upload, X, Image as ImageIcon, CheckCircle2, Loader2, RefreshCw } from "lucide-react";
import axiosInstance from "../../axios";
import toast from "react-hot-toast";

const LogoUploadCard = ({ title, description, fieldName, existingUrl, onSaved }) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [saving, setSaving] = useState(false);

  const processFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === "dragenter" || e.type === "dragover");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) processFile(e.dataTransfer.files[0]);
  };

  const handleChange = (e) => {
    if (e.target.files?.[0]) processFile(e.target.files[0]);
  };

  const clearSelection = () => {
    setSelectedFile(null);
    setPreview(null);
  };

  const handleSave = async () => {
    if (!selectedFile) return;
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append(fieldName, selectedFile);
      const res = await axiosInstance.post("/admin/settings/app", formData);
      const updatedData = res.data?.data || res.data;
      toast.success(`${title} updated successfully`);
      clearSelection();
      onSaved(updatedData);
    } catch (error) {
      toast.error(error?.response?.data?.message || `Failed to update ${title}`);
    } finally {
      setSaving(false);
    }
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

      <div className="p-6 space-y-4">

        {/* ── Existing logo from DB ── */}
        {existingUrl && !preview && (
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Current Logo
            </p>
            <div className="relative group rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center p-4 min-h-[160px]">
              <img
                src={existingUrl}
                alt={`Current ${title}`}
                className="max-h-36 object-contain rounded-lg"
              />
              {/* Hover overlay to replace */}
              <label className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-all cursor-pointer rounded-xl">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center gap-2 text-white">
                  <RefreshCw className="w-6 h-6" />
                  <span className="text-sm font-medium">Click to change</span>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleChange}
                />
              </label>
            </div>
          </div>
        )}

        {/* ── New file selected preview ── */}
        {preview && (
          <div>
            <p className="text-xs font-semibold text-emerald-500 uppercase tracking-wider mb-2">
              New Image Selected
            </p>
            <div className="relative group rounded-xl border border-emerald-200 bg-emerald-50/30 flex items-center justify-center p-4 min-h-[160px]">
              <button
                onClick={clearSelection}
                className="absolute top-3 right-3 z-10 p-1.5 bg-white rounded-full shadow text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                title="Cancel selection"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={preview}
                alt="Preview"
                className="max-h-36 object-contain rounded-lg"
              />
              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Ready to save
              </div>
            </div>
          </div>
        )}

        {/* ── Upload zone — only shown when no existing logo ── */}
        {!existingUrl && !preview && (
          <div
            className={`relative flex flex-col items-center justify-center p-10 border-2 border-dashed rounded-xl transition-all duration-200 ${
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
        )}

        {/* ── Save button — only active when a new file is picked ── */}
        <div className="flex justify-end pt-2">
          <button
            onClick={handleSave}
            disabled={!selectedFile || saving}
            className={`px-6 py-2.5 rounded-lg font-medium transition-all shadow-sm flex items-center gap-2 ${
              selectedFile && !saving
                ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200"
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
            }`}
          >
            {saving && <Loader2 className="w-4 h-4 animate-spin" />}
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>

      </div>
    </motion.div>
  );
};

export default function SettingsForm() {
  const [settings, setSettings] = useState(null);
  const [fetchLoading, setFetchLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await axiosInstance.get("/admin/settings/app");
        // handle both { data: { ... } } and { ... } response shapes
        const data = res.data?.data || res.data;
        setSettings(data);
      } catch {
        // no settings exist yet — cards will show the upload zone
      } finally {
        setFetchLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleSaved = (updatedData) => {
    setSettings(updatedData);
  };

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

        {fetchLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            <LogoUploadCard
              title="Application Logo"
              description="Used for app icon, splash screen, and main identity. Square format recommended."
              fieldName="applogo"
              existingUrl={settings?.AppLogo?.url}
              onSaved={handleSaved}
            />
            <LogoUploadCard
              title="Header Logo"
              description="Displayed on the top navigation bar. Horizontal format recommended."
              fieldName="headerLogo"
              existingUrl={settings?.headerLogo?.url}
              onSaved={handleSaved}
            />
          </div>
        )}

      </div>
    </div>
  );
}
