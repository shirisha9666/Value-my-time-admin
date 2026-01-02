import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ChevronLeft,
    CheckCircle,
    XCircle,
    AlertTriangle,
    FileText,
    Download,
    Eye,
    History,
    MessageSquare,
    Shield
} from 'lucide-react';
import api from '../../api/axiosInstance';
import toast from 'react-hot-toast';

// Mock Detail Data
const DUMMY_KYC_DETAIL = {
    _id: 'C1',
    caseId: 'KYC1735460001',
    consultant: { _id: 'cons1', primaryProfession: 'Doctor', name: 'Dr. Rajesh Koothrappali' },
    user: { name: 'Dr. Rajesh Koothrappali', email: 'rajesh@example.com', mobile: '+91 9876543210' },
    status: 'submitted',
    aadhaar: {
        number: 'XXXX XXXX 1234',
        status: 'pending',
        files: [{ url: 'https://via.placeholder.com/600x400?text=Aadhaar+Front', type: 'front' }, { url: 'https://via.placeholder.com/600x400?text=Aadhaar+Back', type: 'back' }]
    },
    pan: {
        number: 'ABCDE1234F',
        status: 'verified',
        files: [{ url: 'https://via.placeholder.com/600x400?text=PAN+Card', type: 'front' }],
        verifiedAt: new Date(Date.now() - 100000).toISOString()
    },
    bank: {
        holderName: 'Rajesh Koothrappali',
        accountNumber: 'XXXXXXXX1234',
        ifsc: 'HDFC0001234',
        status: 'pending',
        files: [{ url: 'https://via.placeholder.com/600x400?text=Cancelled+Cheque', type: 'cheque' }]
    },
    createdAt: new Date().toISOString(),
    auditLog: [
        { action: 'KYC Submitted', performedBy: { name: 'System' }, timestamp: new Date().toISOString() },
        { action: 'PAN status updated', performedBy: { name: 'Admin' }, details: { newStatus: 'verified' }, timestamp: new Date().toISOString() }
    ],
    internalNotes: []
};

const KYCDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [kyc, setKyc] = useState(null);
    const [loading, setLoading] = useState(true);
    const [useDummyData, setUseDummyData] = useState(true);
    const [activeTab, setActiveTab] = useState('documents'); // documents, history
    const [rejectModal, setRejectModal] = useState({ open: false, docType: null });
    const [note, setNote] = useState('');
    const [rejectReason, setRejectReason] = useState('');

    const fetchDetail = async () => {
        setLoading(true);
        try {
            if (useDummyData) {
                setTimeout(() => {
                    setKyc(DUMMY_KYC_DETAIL);
                    setLoading(false);
                }, 500);
            } else {
                const response = await api.get(`/admin/kyc/${id}`);
                if (response.data.success) {
                    setKyc(response.data.data);
                }
                setLoading(false);
            }
        } catch (error) {
            toast.error('Failed to load KYC detail');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDetail();
    }, [id, useDummyData]);

    const handleAction = async (docType, status, reasonString = null) => {
        const reasonFn = reasonString;
        try {
            if (useDummyData) {
                setKyc(prev => ({
                    ...prev,
                    [docType]: { ...prev[docType], status, failureReason: reasonFn, verifiedAt: status === 'verified' ? new Date().toISOString() : null }
                }));
                toast.success(`${docType.toUpperCase()} ${status}`);
            } else {
                await api.patch(`/admin/kyc/${id}/document`, { docType, status, reason: reasonFn });
                toast.success(`${docType.toUpperCase()} ${status}`);
                fetchDetail();
            }
            if (status === 'failed') setRejectModal({ open: false, docType: null });
        } catch (error) {
            toast.error('Action failed');
        }
    };

    const handleAddNote = async () => {
        if (!note.trim()) return;
        try {
            if (useDummyData) {
                setKyc(prev => ({
                    ...prev,
                    internalNotes: [...prev.internalNotes, { note, addedBy: { name: 'Admin (You)' }, addedAt: new Date().toISOString() }]
                }));
            } else {
                await api.post(`/admin/kyc/${id}/notes`, { note });
                fetchDetail();
            }
            setNote('');
            toast.success('Note added');
        } catch (error) {
            toast.error('Failed to add note');
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading details...</div>;
    if (!kyc) return <div className="p-8 text-center text-gray-500">KYC Case not found</div>;

    const DocumentCard = ({ title, docKey, data }) => (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
            <div className="p-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${data.status === 'verified' ? 'bg-green-100 text-green-600' : data.status === 'failed' ? 'bg-red-100 text-red-600' : 'bg-gray-200 text-gray-600'}`}>
                        <FileText size={20} />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900">{title} Verification</h3>
                        <p className="text-xs text-gray-500 font-mono">
                            {data.number || data.accountNumber || 'Pending Upload'}
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    {data.status === 'pending' && (
                        <>
                            <button
                                onClick={() => handleAction(docKey, 'verified')}
                                className="px-3 py-1.5 text-sm font-medium bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-1"
                            >
                                <CheckCircle size={16} /> Approve
                            </button>
                            <button
                                onClick={() => setRejectModal({ open: true, docType: docKey })}
                                className="px-3 py-1.5 text-sm font-medium bg-red-100 text-red-700 rounded-lg hover:bg-red-200 flex items-center gap-1"
                            >
                                <XCircle size={16} /> Reject
                            </button>
                        </>
                    )}
                    {data.status === 'verified' && (
                        <span className="flex items-center gap-1 text-sm font-medium text-green-600">
                            <CheckCircle size={16} /> Verified
                        </span>
                    )}
                    {data.status === 'failed' && (
                        <span className="flex items-center gap-1 text-sm font-medium text-red-600">
                            <XCircle size={16} /> Failed: {data.failureReason}
                        </span>
                    )}
                </div>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <h4 className="text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">Data Points</h4>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between py-1 border-b border-gray-50">
                            <span className="text-gray-500">Status</span>
                            <span className={`font-medium capitalize ${data.status === 'verified' ? 'text-green-600' : data.status === 'failed' ? 'text-red-600' : 'text-yellow-600'}`}>
                                {data.status}
                            </span>
                        </div>
                        {data.holderName && (
                            <div className="flex justify-between py-1 border-b border-gray-50">
                                <span className="text-gray-500">Name on Card</span>
                                <span className="font-medium">{data.holderName}</span>
                            </div>
                        )}
                        {data.ifsc && (
                            <div className="flex justify-between py-1 border-b border-gray-50">
                                <span className="text-gray-500">IFSC</span>
                                <span className="font-medium font-mono">{data.ifsc}</span>
                            </div>
                        )}
                        <div className="flex justify-between py-1 border-b border-gray-50">
                            <span className="text-gray-500">Last Updated</span>
                            <span className="font-medium">{data.verifiedAt ? new Date(data.verifiedAt).toLocaleDateString() : 'N/A'}</span>
                        </div>
                    </div>
                </div>
                <div>
                    <h4 className="text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">Documents</h4>
                    <div className="grid grid-cols-2 gap-2">
                        {data.files && data.files.map((file, idx) => (
                            <div key={idx} className="relative group rounded-lg overflow-hidden border border-gray-200 cursor-pointer h-32 bg-gray-50 flex items-center justify-center">
                                <img src={file.url} alt="Doc" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                    <button className="p-1.5 bg-white rounded-full text-gray-800 hover:text-indigo-600">
                                        <Eye size={16} />
                                    </button>
                                    <button className="p-1.5 bg-white rounded-full text-gray-800 hover:text-indigo-600">
                                        <Download size={16} />
                                    </button>
                                </div>
                                <span className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/60 text-white text-[10px] rounded uppercase">{file.type}</span>
                            </div>
                        ))}
                        {(!data.files || data.files.length === 0) && (
                            <div className="h-32 flex items-center justify-center text-gray-400 text-sm border border-dashed border-gray-300 rounded bg-gray-50">
                                No files uploaded
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate('/kyc')} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
                        <ChevronLeft size={20} />
                    </button>
                    <div>
                        <h1 className="text-xl font-bold text-gray-900">{kyc.caseId}</h1>
                        <p className="text-xs text-gray-500">Submitted by {kyc.user.name}</p>
                    </div>
                    <span className={`ml-2 px-2 py-1 text-xs font-bold rounded uppercase ${kyc.status === 'verified' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                        {kyc.status.replace(/_/g, ' ')}
                    </span>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setUseDummyData(!useDummyData)}
                        className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${useDummyData ? 'bg-indigo-100 text-indigo-700' : 'bg-green-100 text-green-700'}`}
                    >
                        {useDummyData ? '🧪 Dummy Data' : '🔌 Live API'}
                    </button>
                </div>
            </div>

            <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left: Documents */}
                <div className="lg:col-span-2">
                    <DocumentCard title="Aadhaar" docKey="aadhaar" data={kyc.aadhaar} />
                    <DocumentCard title="PAN Card" docKey="pan" data={kyc.pan} />
                    <DocumentCard title="Bank Account" docKey="bank" data={kyc.bank} />
                </div>

                {/* Right: History & Notes */}
                <div className="space-y-6">
                    {/* Internal Notes */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <MessageSquare size={18} /> Internal Notes
                        </h3>
                        <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                            {kyc.internalNotes.length === 0 && <p className="text-sm text-gray-400 italic">No notes yet.</p>}
                            {kyc.internalNotes.map((n, i) => (
                                <div key={i} className="bg-amber-50 p-3 rounded-lg border border-amber-100">
                                    <p className="text-sm text-gray-800">{n.note}</p>
                                    <p className="text-xs text-amber-600 mt-1 flex justify-between">
                                        <span>{n.addedBy.name}</span>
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
                                placeholder="Add risk note..."
                                className="flex-1 text-sm p-2 border border-gray-300 rounded-lg outline-none focus:border-indigo-500"
                            />
                            <button onClick={handleAddNote} className="px-3 py-2 bg-gray-800 text-white text-sm font-medium rounded-lg hover:bg-gray-900">Add</button>
                        </div>
                    </div>

                    {/* Audit Log */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <History size={18} /> Audit Log
                        </h3>
                        <div className="relative border-l-2 border-gray-200 ml-2 space-y-6 py-1">
                            {kyc.auditLog.map((log, idx) => (
                                <div key={idx} className="ml-4 relative">
                                    <div className="absolute -left-[21px] bg-white border-2 border-gray-200 rounded-full h-3 w-3 top-1.5"></div>
                                    <div className="text-xs font-semibold text-gray-900">{log.action}</div>
                                    <div className="text-[10px] text-gray-500 mt-0.5">
                                        by {log.performedBy?.name || 'System'} • {new Date(log.timestamp).toLocaleString()}
                                    </div>
                                    {log.details && (
                                        <div className="mt-1 text-xs text-gray-600 bg-gray-50 p-1.5 rounded">
                                            {JSON.stringify(log.details)}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Reject Modal */}
            {rejectModal.open && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 animate-in fade-in zoom-in duration-200">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Reject {rejectModal.docType?.toUpperCase()}</h3>
                        <p className="text-sm text-gray-500 mb-4">Please provide a reason for rejection. This will be sent to the consultant.</p>

                        <textarea
                            value={rejectReason}
                            onChange={(e) => setRejectReason(e.target.value)}
                            className="w-full h-32 border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-red-500 outline-none resize-none"
                            placeholder="e.g., Image is blurry, Name verification failed..."
                        ></textarea>

                        <div className="flex justify-end gap-3 mt-4">
                            <button
                                onClick={() => setRejectModal({ open: false, docType: null })}
                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => handleAction(rejectModal.docType, 'failed', rejectReason)}
                                disabled={!rejectReason.trim()}
                                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 disabled:opacity-50"
                            >
                                Confirm Rejection
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default KYCDetail;
