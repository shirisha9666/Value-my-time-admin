import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ChevronLeft,
    Shield,
    Lock,
    UserCheck,
    Activity,
    FileText,
    AlertTriangle,
    CheckCircle,
    XCircle
} from 'lucide-react';
import api from '../../api/axiosInstance';
import toast from 'react-hot-toast';

// Dummy Detail Data
const DUMMY_ADMIN = {
    _id: 'a1',
    name: 'Sarah Finance',
    email: 'sarah@buymytime.com',
    role: 'finance',
    accountStatus: 'active',
    lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    createdBy: { name: 'Super Admin' },
    permissions: {
        financial: { view: true, create: false, update: true, delete: false },
        users: { view: true, create: false, update: false, delete: false },
        bookings: { view: true, create: false, update: true, delete: false }
    },
    activityLog: [
        { action: 'Payout Approved', target: 'PYT123', timestamp: new Date(Date.now() - 100000).toISOString() },
        { action: 'Refund Initiated', target: 'TRX456', timestamp: new Date(Date.now() - 500000).toISOString() }
    ],
    adminNotes: [
        { note: 'Promoted to Finance Lead', addedBy: { name: 'Super Admin' }, addedAt: new Date(Date.now() - 10000000).toISOString() }
    ]
};

const AdminUserDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [admin, setAdmin] = useState(null);
    const [loading, setLoading] = useState(true);
    const [useDummyData, setUseDummyData] = useState(true);
    const [note, setNote] = useState('');

    const fetchAdmin = async () => {
        setLoading(true);
        try {
            if (useDummyData) {
                setTimeout(() => {
                    setAdmin(DUMMY_ADMIN);
                    setLoading(false);
                }, 500);
            } else {
                const response = await api.get(`/admin/admins/${id}`);
                if (response.data.success) {
                    setAdmin(response.data.data);
                }
                setLoading(false);
            }
        } catch (error) {
            toast.error('Failed to load admin details');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAdmin();
    }, [id, useDummyData]);

    const handleAddNote = async () => {
        if (!note.trim()) return;
        try {
            if (useDummyData) {
                setAdmin(prev => ({
                    ...prev,
                    adminNotes: [...prev.adminNotes, { note, addedBy: { name: 'You' }, addedAt: new Date().toISOString() }]
                }));
            } else {
                await api.post(`/admin/admins/${id}/notes`, { note });
                fetchAdmin();
            }
            setNote('');
            toast.success('Note added');
        } catch (error) {
            toast.error('Failed to add note');
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading admin profile...</div>;
    if (!admin) return <div className="p-8 text-center text-gray-500">Admin not found</div>;

    return (
        <div className="bg-white min-h-screen">
            {/* Header */}
            <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 bg-white z-10">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate('/admins')} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
                        <ChevronLeft size={20} />
                    </button>
                    <div>
                        <h1 className="text-xl font-bold text-gray-900">{admin.name}</h1>
                        <p className="text-xs text-gray-500">{admin.email} • ID: {admin._id}</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setUseDummyData(!useDummyData)}
                        className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${useDummyData ? 'bg-indigo-100 text-indigo-700' : 'bg-green-100 text-green-700'}`}
                    >
                        {useDummyData ? '🧪 Dummy Data' : '🔌 Live API'}
                    </button>
                    {admin.role !== 'admin' && (
                        <button className="px-3 py-1.5 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg">Suspended</button>
                    )}
                </div>
            </div>

            <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 bg-gray-50">

                {/* Left Column: Profile & Metadata */}
                <div className="space-y-6">
                    {/* Profile Card */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="h-16 w-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                                {admin.name.charAt(0)}
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-gray-900">{admin.name}</h2>
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 capitalize mt-1">
                                    <Shield size={12} /> {admin.role}
                                </span>
                            </div>
                        </div>
                        <div className="space-y-3 text-sm text-gray-600">
                            <div className="flex justify-between">
                                <span>Status</span>
                                <span className={`font-medium capitalize ${admin.accountStatus === 'active' ? 'text-green-600' : 'text-red-600'}`}>{admin.accountStatus}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Created On</span>
                                <span>{new Date(admin.createdAt).toLocaleDateString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Created By</span>
                                <span>{admin.createdBy?.name || 'System'}</span>
                            </div>
                        </div>
                    </div>

                    {/* Security Metadata */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-4 flex items-center gap-2">
                            <Lock size={16} /> Security Metadata
                        </h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between py-2 border-b border-gray-50">
                                <span className="text-gray-500">Last Login</span>
                                <span className="font-medium text-gray-900">{new Date(admin.lastLogin).toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-gray-50">
                                <span className="text-gray-500">Last IP</span>
                                <span className="font-mono text-gray-900">192.168.1.1</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-gray-50">
                                <span className="text-gray-500">Failed Attempts</span>
                                <span className="font-medium text-green-600">0</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Middle Column: Permissions & Activity */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Permissions Matrix */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-4 flex items-center gap-2">
                            <Shield size={16} /> Permissions Matrix (Role Based)
                        </h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-gray-500 uppercase bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-2">Module</th>
                                        <th className="px-4 py-2 text-center">View</th>
                                        <th className="px-4 py-2 text-center">Create</th>
                                        <th className="px-4 py-2 text-center">Update</th>
                                        <th className="px-4 py-2 text-center">Delete</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {['Financial', 'Users', 'Bookings', 'Consultants'].map(module => (
                                        <tr key={module}>
                                            <td className="px-4 py-3 font-medium">{module}</td>
                                            {/* Dummy checkmarks based on role logic roughly */}
                                            <td className="px-4 py-3 text-center"><CheckCircle size={16} className="text-green-500 inline" /></td>
                                            <td className="px-4 py-3 text-center">
                                                {admin.role === 'admin' ? <CheckCircle size={16} className="text-green-500 inline" /> : <XCircle size={16} className="text-gray-300 inline" />}
                                            </td>
                                            <td className="px-4 py-3 text-center">
                                                {admin.role === 'admin' || (admin.role === 'finance' && module === 'Financial') ? <CheckCircle size={16} className="text-green-500 inline" /> : <XCircle size={16} className="text-gray-300 inline" />}
                                            </td>
                                            <td className="px-4 py-3 text-center"><XCircle size={16} className="text-gray-300 inline" /></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Activity Log */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-4 flex items-center gap-2">
                            <Activity size={16} /> Recent Actions
                        </h3>
                        <div className="space-y-4">
                            {(!admin.activityLog || admin.activityLog.length === 0) && (
                                <p className="text-gray-400 italic text-sm">No recent activity found.</p>
                            )}
                            {admin.activityLog && admin.activityLog.map((log, i) => (
                                <div key={i} className="flex items-start gap-3 pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                                    <div className="mt-1">
                                        <div className="h-2 w-2 rounded-full bg-indigo-500"></div>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">{log.action}</p>
                                        <p className="text-xs text-gray-500">{new Date(log.timestamp).toLocaleString()} • Target: {log.target}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Internal Notes */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-4 flex items-center gap-2">
                            <FileText size={16} /> Internal Notes (Super Admin Only)
                        </h3>
                        <div className="space-y-3 mb-4 max-h-40 overflow-y-auto">
                            {admin.adminNotes && admin.adminNotes.map((n, i) => (
                                <div key={i} className="bg-yellow-50 p-3 rounded-lg border border-yellow-100">
                                    <p className="text-sm text-gray-800">{n.note}</p>
                                    <p className="text-xs text-yellow-600 mt-1 flex justify-between">
                                        <span>{n.addedBy?.name}</span>
                                        <span>{new Date(n.addedAt).toLocaleDateString()}</span>
                                    </p>
                                </div>
                            ))}
                        </div>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                                placeholder="Add performance note..."
                                className="flex-1 text-sm p-2 border border-gray-300 rounded-lg outline-none focus:border-indigo-500"
                            />
                            <button onClick={handleAddNote} className="px-3 py-2 bg-gray-800 text-white text-sm font-medium rounded-lg hover:bg-gray-900">Add</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminUserDetail;
