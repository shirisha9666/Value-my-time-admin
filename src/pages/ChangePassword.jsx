import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Lock, Eye, EyeOff, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import axiosInstance from '../axios';

const ChangePassword = () => {
    const { changePassword } = useAuth();
    const [formData, setFormData] = useState({
        currentPassword: '',
        newPassword: '',
        ConfirmNewPassword: ''
    });
    const [showPasswords, setShowPasswords] = useState({
        current: false,
        new: false,
        confirm: false
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const togglePasswordVisibility = (field) => {
        setShowPasswords({
            ...showPasswords,
            [field]: !showPasswords[field]
        });
    };
const handleSubmit = async (e) => {
    console.log("formData",formData)
  e.preventDefault();

  try {
    // validations
    if (formData.newPassword.length < 6) {
      toast.error("New password must be at least 6 characters");
      return;
    }

  

    const resp = await axiosInstance.put(
      `/users/updatepassword`,
      {
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
        ConfirmNewPassword:formData.ConfirmNewPassword
      }
    );

    toast.success(resp.data.message || "Password updated successfully");

    setFormData({
      CurrentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

  } catch (error) {
    console.log("handleSubmit.error", error);

    toast.error(
      error?.response?.data?.message ||
      "Failed to update password"
    );
  }
};

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Change Password</h1>
                <p className="mt-1 text-sm text-slate-500">Update your password to keep your account secure</p>
            </div>

            <div className="max-w-2xl">
                <div className="rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
                    <div className="p-6 sm:p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Current Password */}
                            <div>
                                <label htmlFor="currentPassword" className="block text-sm font-medium text-slate-700 mb-2">
                                    <Lock className="inline h-4 w-4 mr-1" />
                                    Current Password
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPasswords.current ? "text" : "password"}
                                        name="currentPassword"
                                        id="currentPassword"
                                        value={formData.currentPassword}
                                        onChange={handleChange}
                                        required
                                        className="block w-full px-4 py-3 pr-12 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                        placeholder="Enter current password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => togglePasswordVisibility('current')}
                                        className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-slate-600"
                                    >
                                        {showPasswords.current ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            {/* New Password */}
                            <div>
                                <label htmlFor="newPassword" className="block text-sm font-medium text-slate-700 mb-2">
                                    <Lock className="inline h-4 w-4 mr-1" />
                                    New Password
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPasswords.new ? "text" : "password"}
                                        name="newPassword"
                                        id="newPassword"
                                        value={formData.newPassword}
                                        onChange={handleChange}
                                        required
                                        className="block w-full px-4 py-3 pr-12 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                        placeholder="Enter new password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => togglePasswordVisibility('new')}
                                        className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-slate-600"
                                    >
                                        {showPasswords.new ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                                <p className="mt-2 text-xs text-slate-500">Must be at least 6 characters</p>
                            </div>

                            {/* Confirm Password */}
                            <div>
                                <label htmlFor="ConfirmNewPassword" className="block text-sm font-medium text-slate-700 mb-2">
                                    <CheckCircle className="inline h-4 w-4 mr-1" />
                                    Confirm New Password
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPasswords.confirm ? "text" : "password"}
                                        name="ConfirmNewPassword"
                                        id="ConfirmNewPassword"
                                        value={formData.ConfirmNewPassword}
                                        onChange={handleChange}
                                        required
                                        className="block w-full px-4 py-3 pr-12 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                        placeholder="Confirm new password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => togglePasswordVisibility('confirm')}
                                        className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-slate-600"
                                    >
                                        {showPasswords.confirm ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            {/* Security Tips */}
                            <div className="rounded-lg bg-blue-50 border border-blue-100 p-4">
                                <h3 className="text-sm font-medium text-blue-900 mb-2">Password Security Tips</h3>
                                <ul className="text-xs text-blue-700 space-y-1">
                                    <li>• Use at least 8 characters with a mix of letters, numbers, and symbols</li>
                                    <li>• Avoid using common words or personal information</li>
                                    <li>• Don't reuse passwords from other accounts</li>
                                </ul>
                            </div>

                            {/* Submit Button */}
                            <div className="flex justify-end pt-6 border-t border-slate-100">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-medium rounded-lg shadow-sm hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 flex items-center gap-2"
                                >
                                    {loading ? (
                                        <>
                                            <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            Updating...
                                        </>
                                    ) : (
                                        'Update Password'
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChangePassword;
