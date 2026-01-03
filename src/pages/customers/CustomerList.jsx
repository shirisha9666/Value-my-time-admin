import React, { useState, useEffect } from 'react';
import {
    Search, Filter, MoreVertical, Eye, Ban, CheckCircle,
    ChevronLeft, ChevronRight, User, Mail, Phone, MapPin
} from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

// Dummy customer data
const DUMMY_CUSTOMERS = [
    {
        _id: 'u1',
        name: 'Rahul Sharma',
        email: 'rahul.sharma@example.com',
        mobile: '+91 9876543210',
        city: 'Mumbai',
        state: 'Maharashtra',
        accountStatus: 'active',
        createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        _id: 'u2',
        name: 'Priya Patel',
        email: 'priya.patel@example.com',
        mobile: '+91 9876543211',
        city: 'Ahmedabad',
        state: 'Gujarat',
        accountStatus: 'active',
        createdAt: new Date(Date.now() - 38 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        _id: 'u3',
        name: 'Amit Kumar',
        email: 'amit.kumar@example.com',
        mobile: '+91 9876543212',
        city: 'Delhi',
        state: 'Delhi',
        accountStatus: 'active',
        createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        _id: 'u4',
        name: 'Sneha Reddy',
        email: 'sneha.reddy@example.com',
        mobile: '+91 9876543213',
        city: 'Hyderabad',
        state: 'Telangana',
        accountStatus: 'blocked',
        createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        _id: 'u5',
        name: 'Vikram Singh',
        email: 'vikram.singh@example.com',
        mobile: '+91 9876543214',
        city: 'Jaipur',
        state: 'Rajasthan',
        accountStatus: 'active',
        createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        _id: 'u6',
        name: 'Anjali Mehta',
        email: 'anjali.mehta@example.com',
        mobile: '+91 9876543215',
        city: 'Pune',
        state: 'Maharashtra',
        accountStatus: 'active',
        createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        _id: 'u7',
        name: 'Karan Malhotra',
        email: 'karan.malhotra@example.com',
        mobile: '+91 9876543216',
        city: 'Bangalore',
        state: 'Karnataka',
        accountStatus: 'active',
        createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        _id: 'u8',
        name: 'Divya Nair',
        email: 'divya.nair@example.com',
        mobile: '+91 9876543217',
        city: 'Chennai',
        state: 'Tamil Nadu',
        accountStatus: 'restricted',
        createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        _id: 'u9',
        name: 'Rohan Desai',
        email: 'rohan.desai@example.com',
        mobile: '+91 9876543218',
        city: 'Surat',
        state: 'Gujarat',
        accountStatus: 'active',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        _id: 'u10',
        name: 'Neha Kapoor',
        email: 'neha.kapoor@example.com',
        mobile: '+91 9876543219',
        city: 'Kolkata',
        state: 'West Bengal',
        accountStatus: 'active',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
    }
];

const CustomerList = () => {
    const navigate = useNavigate();
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [useDummyData, setUseDummyData] = useState(true); // Toggle for dummy data
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

    useEffect(() => {
        fetchCustomers();
    }, [pagination.page, statusFilter, useDummyData]);

    const fetchCustomers = async () => {
        try {
            setLoading(true);

            if (useDummyData) {
                // Use dummy data
                setTimeout(() => {
                    let filteredCustomers = [...DUMMY_CUSTOMERS];

                    // Apply status filter
                    if (statusFilter !== 'all') {
                        filteredCustomers = filteredCustomers.filter(c => c.accountStatus === statusFilter);
                    }

                    // Apply search filter
                    if (searchTerm) {
                        const searchLower = searchTerm.toLowerCase();
                        filteredCustomers = filteredCustomers.filter(c =>
                            c.name.toLowerCase().includes(searchLower) ||
                            c.email.toLowerCase().includes(searchLower) ||
                            c.mobile.includes(searchLower)
                        );
                    }

                    setCustomers(filteredCustomers);
                    setPagination(prev => ({ ...prev, total: filteredCustomers.length }));
                    setLoading(false);
                }, 500);
            } else {
                // Use real API
                const response = await axiosInstance.get('/admin/users', {
                    params: {
                        role: 'user',
                        search: searchTerm,
                        status: statusFilter === 'all' ? undefined : statusFilter,
                        page: pagination.page,
                        limit: pagination.limit
                    }
                });
                setCustomers(response.data.data);
                setPagination(prev => ({ ...prev, total: response.data.count }));
                setLoading(false);
            }
        } catch (error) {
            console.error(error);
            if (!useDummyData) {
                toast.error('API failed. Switching to Dummy Data.');
                setUseDummyData(true); // Automatic fallback
            }
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        setPagination({ ...pagination, page: 1 });
        fetchCustomers();
    };

    const getStatusBadge = (status) => {
        const styles = {
            active: 'bg-green-100 text-green-700 font-medium px-2.5 py-1 rounded-full text-xs',
            blocked: 'bg-red-100 text-red-700 font-medium px-2.5 py-1 rounded-full text-xs',
            restricted: 'bg-yellow-100 text-yellow-700 font-medium px-2.5 py-1 rounded-full text-xs'
        };
        return <span className={styles[status] || styles.active}>{status.charAt(0).toUpperCase() + status.slice(1)}</span>;
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Customers</h1>
                    <p className="text-sm text-slate-500 mt-1">Manage and monitor demand-side participants</p>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setUseDummyData(!useDummyData)}
                        className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors border ${useDummyData
                                ? 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100'
                                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                            }`}
                    >
                        {useDummyData ? '🧪 Dummy Data' : '🔌 Live API'}
                    </button>
                    <button
                        onClick={() => toast.success('Exporting customers...')}
                        className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                        Export CSV
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-4">
                <form onSubmit={handleSearch} className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search by name, email, or mobile..."
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </form>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        <Filter size={18} className="text-slate-500" />
                        <select
                            className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="all">All Status</option>
                            <option value="active">Active</option>
                            <option value="blocked">Blocked</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Customers Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">User Details</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Contact</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Location</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Reg. Date</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {loading ? (
                                Array(5).fill(0).map((_, i) => (
                                    <tr key={i} className="animate-pulse">
                                        <td colSpan="6" className="px-6 py-4 bg-slate-50/50"></td>
                                    </tr>
                                ))
                            ) : customers.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                                        No customers found matching your criteria.
                                    </td>
                                </tr>
                            ) : (
                                customers.map((customer) => (
                                    <tr key={customer._id} className="hover:bg-slate-50 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold border border-slate-200">
                                                    {customer.name.charAt(0).toUpperCase()}
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-slate-900">{customer.name}</div>
                                                    <div className="text-xs text-slate-500">ID: {customer._id.slice(-8).toUpperCase()}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-slate-600 flex flex-col gap-1">
                                                <span className="flex items-center gap-1.5"><Mail size={14} className="text-slate-400" /> {customer.email}</span>
                                                <span className="flex items-center gap-1.5"><Phone size={14} className="text-slate-400" /> {customer.mobile}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            <span className="flex items-center gap-1.5">
                                                <MapPin size={14} className="text-slate-400" />
                                                {customer.city}, {customer.state}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            {new Date(customer.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                                        </td>
                                        <td className="px-6 py-4">
                                            {getStatusBadge(customer.accountStatus || 'active')}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => navigate(`/customers/${customer._id}`)}
                                                    className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                                                    title="View Details"
                                                >
                                                    <Eye size={18} />
                                                </button>
                                                <button
                                                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                                    title="Block User"
                                                >
                                                    <Ban size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
                    <span className="text-sm text-slate-500">
                        Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} results
                    </span>
                    <div className="flex items-center gap-2">
                        <button
                            disabled={pagination.page === 1}
                            onClick={() => setPagination({ ...pagination, page: pagination.page - 1 })}
                            className="p-2 border border-slate-300 rounded-lg hover:bg-white disabled:opacity-50 disabled:hover:bg-transparent transition-all"
                        >
                            <ChevronLeft size={18} />
                        </button>
                        <button
                            disabled={pagination.page * pagination.limit >= pagination.total}
                            onClick={() => setPagination({ ...pagination, page: pagination.page + 1 })}
                            className="p-2 border border-slate-300 rounded-lg hover:bg-white disabled:opacity-50 disabled:hover:bg-transparent transition-all"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerList;
