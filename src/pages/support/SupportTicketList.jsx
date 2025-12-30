import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Search,
    Filter,
    MoreVertical,
    Eye,
    RefreshCw,
    AlertCircle,
    User,
    MessageSquare,
    Clock,
    CheckCircle
} from 'lucide-react';
import api from '../../api/axiosInstance';

// Comprehensive dummy data for testing
const DUMMY_TICKETS = [
    {
        _id: 'tkt1',
        ticketId: 'TKT1735460001',
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        raisedBy: { name: 'Rahul Sharma', role: 'user' },
        issueCategory: 'booking_issue',
        subject: 'Consultant did not join session',
        priority: 'high',
        status: 'open',
        assignedTo: null,
        lastUpdated: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        relatedBooking: { bookingId: 'BK17354567890001' }
    },
    {
        _id: 'tkt2',
        ticketId: 'TKT1735460002',
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        raisedBy: { name: 'Dr. Rajesh Verma', role: 'consultant' },
        issueCategory: 'payment_refund',
        subject: 'Payout for last week pending',
        priority: 'medium',
        status: 'in_progress',
        assignedTo: { name: 'Admin User' },
        lastUpdated: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
        relatedTransaction: { transactionId: 'PYT17354567890001' }
    },
    {
        _id: 'tkt3',
        ticketId: 'TKT1735460003',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        raisedBy: { name: 'Sneha Reddy', role: 'user' },
        issueCategory: 'technical_issue',
        subject: 'Cannot upload profile picture',
        priority: 'low',
        status: 'resolved',
        assignedTo: { name: 'Support Agent' },
        lastUpdated: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        relatedBooking: null
    },
    {
        _id: 'tkt4',
        ticketId: 'TKT1735460004',
        createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
        raisedBy: { name: 'Amit Kumar', role: 'user' },
        issueCategory: 'session_issue',
        subject: 'Video quality was very poor',
        priority: 'medium',
        status: 'waiting_for_user',
        assignedTo: { name: 'Tech Support' },
        lastUpdated: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
        relatedBooking: { bookingId: 'BK17354567890003' }
    },
    {
        _id: 'tkt5',
        ticketId: 'TKT1735460005',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        raisedBy: { name: 'Kavita Desai', role: 'consultant' },
        issueCategory: 'general_query',
        subject: 'How to update availability?',
        priority: 'low',
        status: 'closed',
        assignedTo: { name: 'Admin User' },
        lastUpdated: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
        relatedBooking: null
    }
];

const SupportTicketList = () => {
    const navigate = useNavigate();
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [useDummyData, setUseDummyData] = useState(true);
    const [pagination, setPagination] = useState({
        currentPage: 1,
        totalPages: 1,
        totalTickets: 0
    });

    // Filters
    const [filters, setFilters] = useState({
        search: '',
        status: '',
        priority: '',
        issueCategory: '',
        raisedByRole: '',
        page: 1,
        limit: 20
    });

    const fetchTickets = async () => {
        try {
            setLoading(true);
            if (useDummyData) {
                setTimeout(() => {
                    let filtered = [...DUMMY_TICKETS];
                    if (filters.status) filtered = filtered.filter(t => t.status === filters.status);
                    if (filters.priority) filtered = filtered.filter(t => t.priority === filters.priority);
                    if (filters.issueCategory) filtered = filtered.filter(t => t.issueCategory === filters.issueCategory);
                    if (filters.search) {
                        const s = filters.search.toLowerCase();
                        filtered = filtered.filter(t =>
                            t.ticketId.toLowerCase().includes(s) ||
                            t.subject.toLowerCase().includes(s) ||
                            t.raisedBy.name.toLowerCase().includes(s)
                        );
                    }
                    setTickets(filtered);
                    setPagination({ currentPage: 1, totalPages: 1, totalTickets: filtered.length });
                    setLoading(false);
                }, 500);
            } else {
                const queryParams = new URLSearchParams();
                Object.keys(filters).forEach(key => {
                    if (filters[key]) queryParams.append(key, filters[key]);
                });
                const response = await api.get(`/admin/support?${queryParams.toString()}`);
                if (response.data.success) {
                    setTickets(response.data.data);
                    setPagination(response.data.pagination);
                }
                setLoading(false);
            }
        } catch (error) {
            console.error('Error fetching tickets:', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTickets();
    }, [filters, useDummyData]);

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
    };

    const getStatusBadge = (status) => {
        const styles = {
            open: 'bg-blue-100 text-blue-700',
            in_progress: 'bg-yellow-100 text-yellow-700',
            waiting_for_user: 'bg-purple-100 text-purple-700',
            resolved: 'bg-green-100 text-green-700',
            closed: 'bg-gray-100 text-gray-700',
            escalated: 'bg-red-100 text-red-700'
        };
        return (
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status] || styles.open}`}>
                {status.replace(/_/g, ' ').toUpperCase()}
            </span>
        );
    };

    const getPriorityBadge = (priority) => {
        const styles = {
            low: 'bg-gray-100 text-gray-600',
            medium: 'bg-blue-50 text-blue-600',
            high: 'bg-orange-50 text-orange-600',
            critical: 'bg-red-50 text-red-600'
        };
        return (
            <span className={`flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full ${styles[priority]}`}>
                <AlertCircle size={12} />
                {priority.toUpperCase()}
            </span>
        );
    };

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Support Tickets</h1>
                    <p className="text-sm text-gray-500">Manage and resolve user and consultant issues.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setUseDummyData(!useDummyData)}
                        className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${useDummyData ? 'bg-indigo-100 text-indigo-700' : 'bg-green-100 text-green-700'}`}
                    >
                        {useDummyData ? '🧪 Dummy Data' : '🔌 Live API'}
                    </button>
                    <button onClick={fetchTickets} className="p-2 text-gray-500 hover:bg-white rounded-lg border border-transparent hover:border-gray-200 transition-all">
                        <RefreshCw size={20} />
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative col-span-1 md:col-span-2">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search tickets..."
                        value={filters.search}
                        onChange={(e) => handleFilterChange('search', e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    />
                </div>
                <select
                    value={filters.status}
                    onChange={(e) => handleFilterChange('status', e.target.value)}
                    className="px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                    <option value="">All Statuses</option>
                    <option value="open">Open</option>
                    <option value="in_progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="closed">Closed</option>
                </select>
                <select
                    value={filters.priority}
                    onChange={(e) => handleFilterChange('priority', e.target.value)}
                    className="px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                    <option value="">All Priorities</option>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                </select>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                <th className="px-6 py-4">Ticket ID</th>
                                <th className="px-6 py-4">Created On</th>
                                <th className="px-6 py-4">Raised By</th>
                                <th className="px-6 py-4">Category</th>
                                <th className="px-6 py-4">Subject</th>
                                <th className="px-6 py-4">Priority</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {loading ? (
                                <tr><td colSpan="8" className="px-6 py-8 text-center text-gray-500">Loading tickets...</td></tr>
                            ) : tickets.length === 0 ? (
                                <tr><td colSpan="8" className="px-6 py-8 text-center text-gray-500">No tickets found.</td></tr>
                            ) : (
                                tickets.map(ticket => (
                                    <tr key={ticket._id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <span onClick={() => navigate(`/support/${ticket._id}`)} className="font-medium text-indigo-600 cursor-pointer hover:underline">
                                                {ticket.ticketId}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            {new Date(ticket.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="text-sm font-medium text-gray-900">{ticket.raisedBy?.name || 'Unknown'}</span>
                                                <span className="text-xs text-gray-500 capitalize">{ticket.raisedBy?.role}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600 capitalize">
                                            {ticket.issueCategory.replace(/_/g, ' ')}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-900 truncate max-w-xs" title={ticket.subject}>
                                            {ticket.subject}
                                        </td>
                                        <td className="px-6 py-4">{getPriorityBadge(ticket.priority)}</td>
                                        <td className="px-6 py-4">{getStatusBadge(ticket.status)}</td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => navigate(`/support/${ticket._id}`)}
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
                {/* Pagination (Simplified) */}
                <div className="px-6 py-4 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
                    <span>Showing {tickets.length} tickets</span>
                    <div className="flex gap-2">
                        <button disabled className="px-3 py-1 border rounded opacity-50 cursor-not-allowed">Previous</button>
                        <button disabled className="px-3 py-1 border rounded opacity-50 cursor-not-allowed">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SupportTicketList;
