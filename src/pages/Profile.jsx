import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Shield, Camera } from 'lucide-react';

const Profile = () => {
    const { user, updateProfile } = useAuth();
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        city: user?.city || '',
        state: user?.state || '',
        role: user?.role || 'Admin'
    });
    const [loading, setLoading] = useState(false);

    // Sync state with user context when it updates (e.g. after /me fetch)
    React.useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                city: user.city || '',
                state: user.state || '',
                role: user.role || 'Admin'
            });
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        // Remove role from data as it cannot be updated here
        const { role, ...profileData } = formData;

        await updateProfile(profileData);
        setLoading(false);
    };

    // Calculate profile completion
    const calculateCompletion = () => {
        const fields = ['name', 'email', 'city', 'state'];
        const filled = fields.filter(field => formData[field]);
        return Math.round((filled.length / fields.length) * 100);
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Profile Settings</h1>
                <p className="mt-1 text-sm text-slate-500">Manage your account information</p>
            </div>

            <div className="rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
                <div className="p-6 sm:p-8">
                    {/* Profile Picture Section */}
                    <div className="flex items-center gap-6 pb-8 border-b border-slate-100">
                        <div className="relative">
                            <div className="h-24 w-24 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 p-[3px]">
                                {user?.profilePicture ? (
                                    <img
                                        src={user.profilePicture}
                                        alt={user.name}
                                        className="h-full w-full rounded-full object-cover border-2 border-white"
                                    />
                                ) : (
                                    <div className="h-full w-full rounded-full bg-white flex items-center justify-center text-indigo-600 font-bold text-3xl border-2 border-white">
                                        {user?.name ? user.name.charAt(0).toUpperCase() : <User className="h-10 w-10" />}
                                    </div>
                                )}
                            </div>
                            <button className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center shadow-lg transition-colors">
                                <Camera size={16} />
                            </button>
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-slate-900">{user?.name || 'User'}</h2>
                            <p className="text-sm text-slate-500">{user?.email || ''}</p>

                            <div className="mt-4 flex items-center gap-4">
                                <div className="h-2 w-32 bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                                        style={{ width: `${calculateCompletion()}%` }}
                                    ></div>
                                </div>
                                <span className="text-xs font-medium text-slate-600">{calculateCompletion()}% Complete</span>
                            </div>
                        </div>
                    </div>

                    {/* Profile Form */}
                    <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            {/* Name Field */}
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                                    <User className="inline h-4 w-4 mr-1" />
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="block w-full px-4 py-3 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                    placeholder="Enter your name"
                                />
                            </div>

                            {/* Email Field */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                                    <Mail className="inline h-4 w-4 mr-1" />
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    id="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="block w-full px-4 py-3 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                    placeholder="Enter your email"
                                />
                            </div>

                            {/* City Field */}
                            <div>
                                <label htmlFor="city" className="block text-sm font-medium text-slate-700 mb-2">
                                    <User className="inline h-4 w-4 mr-1" />
                                    City
                                </label>
                                <input
                                    type="text"
                                    name="city"
                                    id="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    className="block w-full px-4 py-3 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                    placeholder="Enter your city"
                                />
                            </div>

                            {/* State Field */}
                            <div>
                                <label htmlFor="state" className="block text-sm font-medium text-slate-700 mb-2">
                                    <User className="inline h-4 w-4 mr-1" />
                                    State
                                </label>
                                <input
                                    type="text"
                                    name="state"
                                    id="state"
                                    value={formData.state}
                                    onChange={handleChange}
                                    className="block w-full px-4 py-3 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                    placeholder="Enter your state"
                                />
                            </div>

                            {/* Role Field (Read-only) */}
                            <div className="sm:col-span-2">
                                <label htmlFor="role" className="block text-sm font-medium text-slate-700 mb-2">
                                    <Shield className="inline h-4 w-4 mr-1" />
                                    Role
                                </label>
                                <input
                                    type="text"
                                    name="role"
                                    id="role"
                                    value={formData.role}
                                    disabled
                                    className="block w-full px-4 py-3 border border-slate-200 rounded-lg shadow-sm bg-slate-50 text-slate-500 cursor-not-allowed"
                                />
                            </div>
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
                                        Saving...
                                    </>
                                ) : (
                                    'Save Changes'
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;
