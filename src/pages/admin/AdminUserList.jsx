import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Users,
    Shield,
    CheckCircle,
    XCircle,
    Search,
    Plus,
    Lock,
    Eye,
    RefreshCw
} from 'lucide-react';
import api from '../../api/axiosInstance';
import toast from 'react-hot-toast';

// Dummy data
const DUMMY_ADMINS = [
    {
        _id: 'a1',
        name: 'Super Admin',
        email: 'admin@buymytime.com',
        role: 'admin',
        accountStatus: 'active',
        lastLogin: new Date().toISOString(),
        createdAt: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        _id: 'a2',
        name: 'Sarah Finance',
        email: 'sarah@buymytime.com',
        role: 'finance',
        accountStatus: 'active',
        lastLogin: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        _id: 'a3',
        name: 'Mike Support',
        email: 'mike@buymytime.com',
        role: 'support',
        accountStatus: 'suspended',
        lastLogin: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString()
    }
];

const AdminUserList = () => {
    const navigate = useNavigate();
    const [admins, setAdmins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [useDummyData, setUseDummyData] = useState(true);
    const [search, setSearch] = useState('');

    const fetchAdmins = async () => {
        setLoading(true);
        try {
            if (useDummyData) {
                setTimeout(() => {
                    setAdmins(DUMMY_ADMINS.filter(a =>
                        a.name.toLowerCase().includes(search.toLowerCase()) ||
                        a.email.toLowerCase().includes(search.toLowerCase())
                    ));
                    setLoading(false);
                }, 500);
            } else {
                const response = await api.get(`/admin/admins?search=${search}`);
                if (response.data.success) {
                    setAdmins(response.data.data);
                }
                setLoading(false);
            }
        } catch (error) {
            toast.error('Failed to load admins');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAdmins();
    }, [useDummyData, search]);

    const getRoleBadge = (role) => {
        const styles = {
            admin: 'bg-indigo-100 text-indigo-700 border-indigo-200',
            finance: 'bg-green-100 text-green-700 border-green-200',
            support: 'bg-blue-100 text-blue-700 border-blue-200',
            operations: 'bg-amber-100 text-amber-700 border-amber-200',
            read_only: 'bg-gray-100 text-gray-700 border-gray-200'
        };
        const labels = {
            admin: 'Super Admin',
            finance: 'Finance',
            support: 'Support',
            operations: 'Operations',
            read_only: 'Read Only'
        };
        return (
            <span className={`px-2 py-1 text-xs font-bold rounded border ${styles[role] || styles.read_only}`}>
                {labels[role] || role}
            </span>
        );
    };

    return (
        <div className="bg-gray-50 min-h-screen p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <Users className="text-gray-700" />
                        Admin Users & Roles
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">Manage internal staff access and permissions.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setUseDummyData(!useDummyData)}
                        className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${useDummyData ? 'bg-indigo-100 text-indigo-700' : 'bg-green-100 text-green-700'}`}
                    >
                        {useDummyData ? '🧪 Dummy Data' : '🔌 Live API'}
                    </button>
                    <button onClick={fetchAdmins} className="p-2 text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50">
                        <RefreshCw size={18} />
                    </button>
                    <button onClick={() => toast('Create Admin Modal Trigger')} className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 flex items-center gap-2">
                        <Plus size={18} /> Create Admin
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="relative max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                            <th className="px-6 py-4">Admin Name</th>
                            <th className="px-6 py-4">Email</th>
                            <th className="px-6 py-4">Role</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Last Login</th>
                            <th className="px-6 py-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {loading ? (
                            <tr><td colSpan="6" className="px-6 py-8 text-center text-gray-500">Loading admins...</td></tr>
                        ) : admins.length === 0 ? (
                            <tr><td colSpan="6" className="px-6 py-8 text-center text-gray-500">No admins found.</td></tr>
                        ) : (
                            admins.map(admin => (
                                <tr key={admin._id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs">
                                                {admin.name.charAt(0)}
                                            </div>
                                            <span className="font-medium text-gray-900">{admin.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500">{admin.email}</td>
                                    <td className="px-6 py-4">{getRoleBadge(admin.role)}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium capitalize 
                                            ${admin.accountStatus === 'active' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                                            {admin.accountStatus === 'active' ? <CheckCircle size={10} /> : <XCircle size={10} />}
                                            {admin.accountStatus}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        {admin.lastLogin ? new Date(admin.lastLogin).toLocaleString() : 'Never'}
                                    </td>
                                    <td className="px-6 py-4">
                                        <button
                                            onClick={() => navigate(`/admins/${admin._id}`)}
                                            className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                                        >
                                            <Eye size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminUserList;
