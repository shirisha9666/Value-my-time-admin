import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ChevronLeft,
    Clock,
    User,
    Phone,
    Mail,
    FileText,
    CreditCard,
    Send,
    Paperclip,
    Shield,
    CheckCircle,
    XOctagon,
    AlertTriangle,
    MessageSquare,
    Lock
} from 'lucide-react';
import api from '../../api/axiosInstance';
import toast from 'react-hot-toast';

// Dummy data for detail view
const DUMMY_TICKET_DETAIL = {
    _id: 'tkt1',
    ticketId: 'TKT1735460001',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    status: 'open',
    priority: 'high',
    issueCategory: 'booking_issue',
    subject: 'Consultant did not join session',
    description: 'I was waiting for 15 minutes but the doctor never joined the call. Please refund my money.',
    raisedBy: {
        _id: 'u1',
        name: 'Rahul Sharma',
        email: 'rahul.sharma@example.com',
        mobile: '+91 9876543210',
        role: 'user',
        city: 'Mumbai',
        state: 'Maharashtra'
    },
    relatedBooking: {
        _id: 'bk1',
        bookingId: 'BK17354567890001',
        status: 'completed', // Inconsistent state, typical support scenario
        scheduledStartTime: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString()
    },
    messages: [
        {
            _id: 'm1',
            sender: { _id: 'u1', name: 'Rahul Sharma' },
            senderRole: 'user',
            message: 'I was waiting for 15 minutes but the doctor never joined the call. Please refund my money.',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
            isInternal: false
        }
    ],
    internalNotes: [],
    auditLog: [
        {
            action: 'Ticket created',
            performedBy: { name: 'Rahul Sharma' },
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
        }
    ]
};

const SupportTicketDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [ticket, setTicket] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('conversation'); // conversation, notes, timeline
    const [newMessage, setNewMessage] = useState('');
    const [newInternalNote, setNewInternalNote] = useState('');
    const [useDummyData, setUseDummyData] = useState(true);

    const fetchTicket = async () => {
        setLoading(true);
        try {
            if (useDummyData) {
                setTimeout(() => {
                    setTicket(DUMMY_TICKET_DETAIL);
                    setLoading(false);
                }, 500);
            } else {
                const response = await api.get(`/admin/support/${id}`);
                if (response.data.success) {
                    setTicket(response.data.data);
                }
                setLoading(false);
            }
        } catch (error) {
            console.error('Error fetching ticket:', error);
            toast.error('Failed to load ticket details');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTicket();
    }, [id, useDummyData]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        // Mock send
        const msg = {
            _id: Date.now().toString(),
            sender: { name: 'Admin (You)' },
            senderRole: 'admin',
            message: newMessage,
            timestamp: new Date().toISOString(),
            isInternal: false
        };

        setTicket(prev => ({
            ...prev,
            messages: [...prev.messages, msg]
        }));
        setNewMessage('');
        toast.success('Reply sent');
        // implementation would call API here
    };

    const handleAddNote = async (e) => {
        e.preventDefault();
        if (!newInternalNote.trim()) return;

        const note = {
            _id: Date.now().toString(),
            note: newInternalNote,
            addedBy: { name: 'Admin (You)' },
            addedAt: new Date().toISOString(),
            noteType: 'general'
        };

        setTicket(prev => ({
            ...prev,
            internalNotes: [...prev.internalNotes, note]
        }));
        setNewInternalNote('');
        toast.success('Internal note added');
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading ticket details...</div>;
    if (!ticket) return <div className="p-8 text-center text-gray-500">Ticket not found</div>;

    return (
        <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
            {/* Top Bar: Back & Title */}
            <div className="mb-6 flex items-center justify-between">
                <button onClick={() => navigate('/support')} className="flex items-center text-gray-600 hover:text-gray-900 transition-colors">
                    <ChevronLeft size={20} />
                    <span className="ml-1 font-medium">Back to Tickets</span>
                </button>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setUseDummyData(!useDummyData)}
                        className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${useDummyData ? 'bg-indigo-100 text-indigo-700' : 'bg-green-100 text-green-700'}`}
                    >
                        {useDummyData ? '🧪 Dummy Data' : '🔌 Live API'}
                    </button>
                    {ticket.status !== 'closed' && (
                        <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors">
                            Close Ticket
                        </button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Column: Context Links & Sender Info */}
                <div className="space-y-6">
                    {/* Status Card */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">{ticket.ticketId}</h2>
                                <p className="text-sm text-gray-500 mt-1">Created on {new Date(ticket.createdAt).toLocaleDateString()}</p>
                            </div>
                            <span className={`px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wide
                                ${ticket.priority === 'high' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
                                {ticket.priority} Priority
                            </span>
                        </div>

                        <div className="flex items-center justify-between py-3 border-t border-b border-gray-50 mb-4">
                            <span className="text-sm text-gray-500">Status</span>
                            <span className={`px-2 py-1 text-xs font-medium rounded capitalize bg-gray-100 text-gray-800`}>
                                {ticket.status.replace(/_/g, ' ')}
                            </span>
                        </div>

                        <div className="space-y-3">
                            <button className="w-full py-2 px-4 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center justify-center gap-2">
                                <User size={16} /> Assign to me
                            </button>
                            <button className="w-full py-2 px-4 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center justify-center gap-2">
                                <AlertTriangle size={16} /> Change Priority
                            </button>
                        </div>
                    </div>

                    {/* Sender Info */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Raised By</h3>
                        <div className="flex items-center mb-4">
                            <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold border border-indigo-200">
                                {ticket.raisedBy?.name?.charAt(0) || 'U'}
                            </div>
                            <div className="ml-3">
                                <div className="font-medium text-gray-900">{ticket.raisedBy?.name}</div>
                                <div className="text-xs text-gray-500 capitalize">{ticket.raisedBy?.role}</div>
                            </div>
                        </div>
                        <div className="space-y-2 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                                <Mail size={14} className="text-gray-400" /> {ticket.raisedBy?.email}
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone size={14} className="text-gray-400" /> {ticket.raisedBy?.mobile}
                            </div>
                            <button className="text-indigo-600 text-xs font-medium mt-2 hover:underline">
                                View Full Profile
                            </button>
                        </div>
                    </div>

                    {/* Linked References */}
                    {(ticket.relatedBooking || ticket.relatedTransaction) && (
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Linked References</h3>
                            {ticket.relatedBooking && (
                                <div className="mb-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-xs font-medium text-gray-500">Booking ID</span>
                                        <span className="text-xs bg-white border border-gray-200 px-1 rounded">Confirmed</span>
                                    </div>
                                    <div className="text-sm font-medium text-indigo-600 cursor-pointer hover:underline" onClick={() => navigate(`/bookings/${ticket.relatedBooking._id}`)}>
                                        {ticket.relatedBooking.bookingId}
                                    </div>
                                </div>
                            )}
                            {ticket.relatedTransaction && (
                                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-xs font-medium text-gray-500">Transaction ID</span>
                                        <span className="text-xs bg-green-50 text-green-700 px-1 rounded">Paid</span>
                                    </div>
                                    <div className="text-sm font-medium text-indigo-600 cursor-pointer hover:underline">
                                        {ticket.relatedTransaction.transactionId}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Right Column: Conversation & Tabs */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Tabs */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="flex border-b border-gray-100">
                            <button
                                onClick={() => setActiveTab('conversation')}
                                className={`flex-1 py-4 text-sm font-medium text-center transition-colors ${activeTab === 'conversation' ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                Conversation
                            </button>
                            <button
                                onClick={() => setActiveTab('notes')}
                                className={`flex-1 py-4 text-sm font-medium text-center transition-colors ${activeTab === 'notes' ? 'text-amber-600 border-b-2 border-amber-600 bg-amber-50/50' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                Internal Notes <span className="ml-1 text-xs bg-gray-100 px-1.5 py-0.5 rounded-full text-gray-600">{ticket.internalNotes?.length || 0}</span>
                            </button>
                            <button
                                onClick={() => setActiveTab('timeline')}
                                className={`flex-1 py-4 text-sm font-medium text-center transition-colors ${activeTab === 'timeline' ? 'text-gray-900 border-b-2 border-gray-900 bg-gray-50' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                Audit Log
                            </button>
                        </div>

                        {/* Content Area */}
                        <div className="p-6 bg-gray-50/50 min-h-[500px] max-h-[700px] overflow-y-auto">

                            {/* CONVERSATION TAB */}
                            {activeTab === 'conversation' && (
                                <div className="space-y-6">
                                    {ticket.messages.map((msg, index) => (
                                        <div key={index} className={`flex ${msg.senderRole === 'admin' ? 'justify-end' : 'justify-start'}`}>
                                            <div className={`max-w-[80%] rounded-2xl p-4 shadow-sm ${msg.senderRole === 'admin' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-white text-gray-800 rounded-bl-none border border-gray-100'}`}>
                                                <div className="flex items-center justify-between gap-4 mb-2">
                                                    <span className={`text-xs font-bold ${msg.senderRole === 'admin' ? 'text-indigo-100' : 'text-gray-500'}`}>
                                                        {msg.sender.name}
                                                    </span>
                                                    <span className={`text-xs ${msg.senderRole === 'admin' ? 'text-indigo-200' : 'text-gray-400'}`}>
                                                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </span>
                                                </div>
                                                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* INTERNAL NOTES TAB */}
                            {activeTab === 'notes' && (
                                <div className="space-y-4">
                                    <div className="flex gap-2 mb-6">
                                        <input
                                            type="text"
                                            value={newInternalNote}
                                            onChange={(e) => setNewInternalNote(e.target.value)}
                                            placeholder="Add a private note for other admins..."
                                            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                                        />
                                        <button
                                            onClick={handleAddNote}
                                            className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 font-medium"
                                        >
                                            Add Note
                                        </button>
                                    </div>

                                    {ticket.internalNotes && ticket.internalNotes.length > 0 ? (
                                        ticket.internalNotes.map((note, idx) => (
                                            <div key={idx} className="bg-amber-50 border border-amber-200 p-4 rounded-lg">
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="text-xs font-bold text-amber-800">{note.addedBy.name}</span>
                                                    <span className="text-xs text-amber-600">{new Date(note.addedAt).toLocaleString()}</span>
                                                </div>
                                                <p className="text-sm text-gray-800">{note.note}</p>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="text-center py-10 text-gray-400 italic">No internal notes yet.</div>
                                    )}
                                </div>
                            )}

                            {/* TIMELINE TAB */}
                            {activeTab === 'timeline' && (
                                <div className="relative border-l-2 border-gray-200 ml-4 space-y-6 py-2">
                                    {ticket.auditLog && ticket.auditLog.map((log, idx) => (
                                        <div key={idx} className="ml-6 relative">
                                            <div className="absolute -left-[31px] bg-white border-2 border-gray-200 rounded-full h-4 w-4"></div>
                                            <div className="text-sm font-medium text-gray-900">{log.action}</div>
                                            <div className="text-xs text-gray-500 mt-1">
                                                by {log.performedBy?.name || 'System'} • {new Date(log.timestamp).toLocaleString()}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                        </div>

                        {/* Reply Box (Only for Conversation Tab) */}
                        {activeTab === 'conversation' && (
                            <div className="p-4 bg-white border-t border-gray-100">
                                <form onSubmit={handleSendMessage} className="relative">
                                    <textarea
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                        placeholder="Type your reply here..."
                                        className="w-full border border-gray-200 rounded-xl p-4 pr-12 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none h-24 text-sm"
                                    />
                                    <div className="absolute bottom-3 right-3 flex gap-2">
                                        <button type="button" className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                                            <Paperclip size={18} />
                                        </button>
                                        <button type="submit" className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm disabled:opacity-50" disabled={!newMessage.trim()}>
                                            <Send size={18} />
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SupportTicketDetail;
