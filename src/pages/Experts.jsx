import React, { useState } from 'react';
import { Eye, CheckCircle, XCircle, Search, Filter, MoreHorizontal } from 'lucide-react';
import Modal from '../components/Modal';

const Experts = () => {
    const [experts, setExperts] = useState([
        { id: 1, name: 'Alice Freeman', expertise: 'Legal Consultant', status: 'Verified', email: 'alice@example.com' },
        { id: 2, name: 'Bob Smith', expertise: 'Financial Advisor', status: 'Pending', email: 'bob.smith@finance.com' },
        { id: 3, name: 'Charlie Kim', expertise: 'Yoga Instructor', status: 'Rejected', email: 'charlie@yoga.com' },
        { id: 4, name: 'Diana Prince', expertise: 'Career Coach', status: 'Pending', email: 'diana@career.com' },
        { id: 5, name: 'Evan Wright', expertise: 'Tech Mentor', status: 'Verified', email: 'evan@tech.com' },
    ]);

    const [selectedExpert, setSelectedExpert] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleOpenModal = (expert) => {
        setSelectedExpert(expert);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedExpert(null);
    };

    const updateStatus = (id, newStatus) => {
        setExperts(experts.map(exp => exp.id === id ? { ...exp, status: newStatus } : exp));
        handleCloseModal();
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Verified': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
            case 'Rejected': return 'bg-rose-50 text-rose-700 border-rose-200';
            default: return 'bg-amber-50 text-amber-700 border-amber-200';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Experts Management</h1>
                    <p className="mt-1 text-sm text-slate-500">View and manage expert registrations and KYC.</p>
                </div>
                <div className="flex gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search experts..."
                            className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-full sm:w-64"
                        />
                    </div>
                    <button className="p-2 border border-slate-200 rounded-lg bg-white text-slate-600 hover:bg-slate-50">
                        <Filter size={20} />
                    </button>
                </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead className="bg-slate-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Expert Name</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Expertise</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                                <th scope="col" className="px-6 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                            {experts.map((expert) => (
                                <tr key={expert.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="h-10 w-10 flex-shrink-0 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                                                {expert.name.charAt(0)}
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-slate-900">{expert.name}</div>
                                                <div className="text-sm text-slate-500">{expert.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="inline-flex items-center rounded-md bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-700/10">
                                            {expert.expertise}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border ${getStatusColor(expert.status)}`}>
                                            {expert.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button
                                            onClick={() => handleOpenModal(expert)}
                                            className="text-indigo-600 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 p-2 rounded-lg transition-colors"
                                        >
                                            <Eye size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title="Expert Verification"
            >
                {selectedExpert && (
                    <div className="space-y-6">
                        {/* ID Card Placeholder */}
                        <div className="bg-slate-50 rounded-xl p-6 border-2 border-dashed border-slate-200 text-center">
                            <div className="mx-auto h-12 w-12 text-slate-400 mb-2">
                                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                                </svg>
                            </div>
                            <p className="text-sm font-medium text-slate-900">Aadhaar / ID Verification</p>
                            <p className="text-xs text-slate-500 mt-1">Provided by Signzy (Mock)</p>

                            <div className="mt-4 grid grid-cols-2 gap-4 text-left bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                                <div>
                                    <p className="text-xs text-slate-400 uppercase">Aadhaar Number</p>
                                    <p className="text-sm font-semibold text-slate-700">XXXX-XXXX-1234</p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400 uppercase">DOB</p>
                                    <p className="text-sm font-semibold text-slate-700">12/05/1990</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 pt-2">
                            <button
                                onClick={() => updateStatus(selectedExpert.id, 'Verified')}
                                className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-xl hover:bg-emerald-700 transition-colors font-medium shadow-sm shadow-emerald-200"
                            >
                                <CheckCircle size={18} />
                                Approve Expert
                            </button>
                            <button
                                onClick={() => updateStatus(selectedExpert.id, 'Rejected')}
                                className="flex-1 flex items-center justify-center gap-2 bg-white text-rose-600 border border-rose-200 px-4 py-2.5 rounded-xl hover:bg-rose-50 transition-colors font-medium"
                            >
                                <XCircle size={18} />
                                Reject Application
                            </button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default Experts;
