import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    User, Mail, Phone, MapPin, Calendar, CreditCard,
    MessageSquare, Ban, CheckCircle, ArrowLeft, History,
    Shield, Globe, Smartphone, Clock, AlertCircle
} from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';

const CustomerDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [customer, setCustomer] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');
    const [actionLoading, setActionLoading] = useState(false);

    useEffect(() => {
        fetchCustomerDetails();
    }, [id]);

    const DUMMY_CUSTOMER = {
        _id: 'u1-dummy',
        name: 'Rahul Sharma',
        email: 'rahul.sharma@example.com',
        emailVerified: true,
        mobile: '+91 9876543210',
        mobileVerified: true,
        city: 'Mumbai',
        state: 'Maharashtra',
        country: 'India',
        accountStatus: 'active',
        role: 'user',
        createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
        registrationSource: 'web',
        lastLogin: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        preferredLanguages: ['English', 'Hindi'],
        bio: 'Tech enthusiast and regular user of consultation services.'
    };

    const fetchCustomerDetails = async () => {
        try {
            setLoading(true);
            const response = await axiosInstance.get(`/admin/users/${id}`);
            if (response.data?.data) {
                setCustomer(response.data.data);
            } else {
                throw new Error('No data');
            }
        } catch (error) {
            console.error("API failed or user not found, falling back to dummy data", error);
            // Fallback to dummy data if API fails or returns no data
            // In a real app, you might want check status code ie 404 vs 500
            // For this request: "view button ... when api data not come ... show dummy"
            setCustomer(DUMMY_CUSTOMER);
            toast('Viewing Dummy Data (API Unreachable)', { icon: '🧪' });
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (action, note = '') => {
        try {
            setActionLoading(true);
            const endpoint = action === 'block' ? `/admin/users/${id}/block` : `/admin/users/${id}/unblock`;
            await axiosInstance.put(endpoint, { note });
            toast.success(`User ${action === 'block' ? 'blocked' : 'unblocked'} successfully`);
            fetchCustomerDetails();
        } catch (error) {
            toast.error(`Failed to ${action} user`);
            console.error(error);
        } finally {
            setActionLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    if (!customer) {
        return (
            <div className="text-center py-20">
                <AlertCircle size={48} className="mx-auto text-slate-300 mb-4" />
                <h2 className="text-xl font-semibold text-slate-900">Customer Not Found</h2>
                <button onClick={() => navigate('/customers')} className="mt-4 text-indigo-600 font-medium hover:underline flex items-center justify-center gap-2 mx-auto">
                    <ArrowLeft size={16} /> Back to Customer List
                </button>
            </div>
        );
    }
    console.log("customer",customer)

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate('/customers')}
                        className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-500"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">{customer.name}</h1>
                        <p className="text-sm text-slate-500">Customer ID: {customer._id.toUpperCase()}</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${customer.accountStatus === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                        {customer.accountStatus?.toUpperCase()}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                        {customer.role?.toUpperCase()}
                    </span>
                </div>
            </div>

            {/* Top Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <div className="flex items-start gap-6">
                        <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold">
                            {/* {customer.name.charAt(0).toUpperCase() || ""} */}
                            {customer.name}
                        </div>
                        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Email Address</label>
                                <p className="text-slate-900 font-medium flex items-center gap-2">
                                    <Mail size={16} className="text-slate-400" />
                                    {customer.email}
                                    {customer.emailVerified && <CheckCircle size={14} className="text-green-500" />}
                                </p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Mobile Number</label>
                                <p className="text-slate-900 font-medium flex items-center gap-2">
                                    <Phone size={16} className="text-slate-400" />
                                    {customer?.phoneNumber}
                                    {customer?.mobileVerified && <CheckCircle size={14} className="text-green-500" />}
                                </p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Location</label>
                                <p className="text-slate-900 font-medium flex items-center gap-2">
                                    <MapPin size={16} className="text-slate-400" />
                                    {customer.city}, {customer.state}, {customer.country}
                                </p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Date Joined</label>
                                <p className="text-slate-900 font-medium flex items-center gap-2">
                                    <Calendar size={16} className="text-slate-400" />
                                    {customer?.createdAt}
                                    {/* {new Date(customer.createdAt).toLocaleDateString('en-IN', { dateStyle: 'long' })} */}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-4">
                    <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                        <Shield size={18} className="text-indigo-600" />
                        Account Metadata
                    </h3>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-500 flex items-center gap-2"><Smartphone size={14} /> Source</span>
                            <span className="font-medium text-slate-900 capitalize">{customer.registrationSource || 'Web'}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-500 flex items-center gap-2"><Clock size={14} /> Last Login</span>
                            <span className="font-medium text-slate-900">
                                {customer.lastLogin ? new Date(customer.lastLogin).toLocaleDateString() : 'Never'}
                            </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-500 flex items-center gap-2"><Globe size={14} /> Languages</span>
                            <span className="font-medium text-slate-900">{customer.preferredLanguages?.join(', ') || 'English'}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 border-b border-slate-200">
                {[
                    { id: 'overview', label: 'Overview', icon: History },
                    { id: 'bookings', label: 'Booking History', icon: Calendar },
                    { id: 'payments', label: 'Payment History', icon: CreditCard },
                    { id: 'support', label: 'Support & Tickets', icon: MessageSquare },
                    { id: 'controls', label: 'Admin Controls', icon: Shield }
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-6 py-4 text-sm font-medium flex items-center gap-2 transition-all border-b-2 relative ${activeTab === tab.id
                            ? 'border-indigo-600 text-indigo-600 bg-indigo-50/30'
                            : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                            }`}
                    >
                        <tab.icon size={16} />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 min-h-[300px]">
                {activeTab === 'overview' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h4 className="font-semibold text-slate-900 mb-4 uppercase tracking-wider text-xs">Activity Summary</h4>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                                    <p className="text-indigo-600 font-bold text-2xl">0</p>
                                    <p className="text-xs text-indigo-500 font-medium">Total Bookings</p>
                                </div>
                                <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                                    <p className="text-green-600 font-bold text-2xl">₹0</p>
                                    <p className="text-xs text-green-500 font-medium">Spends</p>
                                </div>
                                <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
                                    <p className="text-amber-600 font-bold text-2xl">0</p>
                                    <p className="text-xs text-amber-500 font-medium">Support Tickets</p>
                                </div>
                                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                                    <p className="text-slate-600 font-bold text-2xl">0</p>
                                    <p className="text-xs text-slate-500 font-medium">Cancelled</p>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h4 className="font-semibold text-slate-900 mb-4 uppercase tracking-wider text-xs">Bio / Notes</h4>
                            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 italic text-slate-500">
                                {customer.bio || 'No bio provided by user.'}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'bookings' && (
                    <div className="text-center py-20 text-slate-400">
                        <Calendar size={48} className="mx-auto mb-4 opacity-20" />
                        <p>No booking history found for this user.</p>
                    </div>
                )}

                {activeTab === 'payments' && (
                    <div className="text-center py-20 text-slate-400">
                        <CreditCard size={48} className="mx-auto mb-4 opacity-20" />
                        <p>No payment history found for this user.</p>
                    </div>
                )}

                {activeTab === 'support' && (
                    <div className="text-center py-20 text-slate-400">
                        <MessageSquare size={48} className="mx-auto mb-4 opacity-20" />
                        <p>No support tickets raised by this user.</p>
                    </div>
                )}

                {activeTab === 'controls' && (
                    <div className="max-w-xl space-y-6">
                        <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-4">
                            <AlertCircle className="text-red-500 mt-1" size={24} />
                            <div>
                                <h4 className="font-bold text-red-900">Critical Actions</h4>
                                <p className="text-sm text-red-700 mt-1 leading-relaxed">
                                    Blocking a user will immediately terminate their active sessions and prevent any future bookings. Use this only for platform policy violations.
                                </p>
                                <div className="mt-4 flex gap-3">
                                    {customer.accountStatus === 'active' ? (
                                        <button
                                            onClick={() => {
                                                const note = prompt('Enter reason for blocking:');
                                                if (note) handleAction('block', note);
                                            }}
                                            disabled={actionLoading}
                                            className="px-6 py-2 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700 transition-all flex items-center gap-2"
                                        >
                                            <Ban size={16} /> Block User Account
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => handleAction('unblock')}
                                            disabled={actionLoading}
                                            className="px-6 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 transition-all flex items-center gap-2"
                                        >
                                            <CheckCircle size={16} /> Unblock User Account
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                            <h4 className="font-semibold text-slate-900">Internal Admin Remarks</h4>
                            <textarea
                                className="w-full bg-white border border-slate-300 rounded-xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all h-32"
                                placeholder="Add confidential notes about this customer (Admin only)..."
                            ></textarea>
                            <button className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-all">
                                Save Notes
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CustomerDetail;
