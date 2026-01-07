import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, Download, RotateCcw, Search, Filter } from 'lucide-react';

const data = [
    { name: 'Jan', revenue: 4000 },
    { name: 'Feb', revenue: 3000 },
    { name: 'Mar', revenue: 5000 },
    { name: 'Apr', revenue: 2780 },
    { name: 'May', revenue: 1890 },
    { name: 'Jun', revenue: 2390 },
    { name: 'Jul', revenue: 3490 },
];

const initialTransactions = [
    { id: 1, user: 'John Doe', expert: 'Alice Freeman', amount: 150, date: '2023-10-25', status: 'Paid' },
    { id: 2, user: 'Jane Smith', expert: 'Bob Smith', amount: 200, date: '2023-10-26', status: 'Pending' },
    { id: 3, user: 'Mike Johnson', expert: 'Alice Freeman', amount: 150, date: '2023-10-27', status: 'Paid' },
    { id: 4, user: 'Sarah Wilson', expert: 'David Kim', amount: 100, date: '2023-10-27', status: 'Disputed' },
    { id: 5, user: 'Tom Brown', expert: 'Evan Wright', amount: 300, date: '2023-10-28', status: 'Paid' },
];

const Payments = () => {
    const [transactions, setTransactions] = useState(initialTransactions);

    const handleRefund = (id) => {
        setTransactions(transactions.map(t =>
            t.id === id ? { ...t, status: 'Refunded' } : t
        ));
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Paid': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
            case 'Pending': return 'bg-amber-50 text-amber-700 border-amber-200';
            case 'Disputed': return 'bg-rose-50 text-rose-700 border-rose-200';
            case 'Refunded': return 'bg-slate-100 text-slate-600 border-slate-200';
            default: return 'bg-slate-50 text-slate-700 border-slate-200';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Finance Dashboard</h1>
                    <p className="mt-1 text-sm text-slate-500">Track platform revenue and manage payments.</p>
                </div>
                {/* <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
                    <Download size={18} />
                    Export Report
                </button> */}
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                {/* Revenue Chart */}
                <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-900 mb-6">Platform Revenue (20%)</h3>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} tickFormatter={(value) => `₹${value}`} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    cursor={{ stroke: '#6366f1', strokeWidth: 2 }}
                                />
                                <Line type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} dot={{ stroke: '#6366f1', strokeWidth: 2, r: 4, fill: '#fff' }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="space-y-6">
                    <div className="rounded-xl bg-indigo-600 p-6 text-white shadow-lg shadow-indigo-200">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                                <DollarSign className="text-white" size={24} />
                            </div>
                            <span className="text-indigo-100 text-sm font-medium">+12.5%</span>
                        </div>
                        <p className="text-indigo-100 text-sm">Total Revenue</p>
                        <p className="text-3xl font-bold mt-1">₹124,500.00</p>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                        <h4 className="font-semibold text-slate-900 mb-4">Pending Payouts</h4>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-xs">AF</div>
                                    <span className="text-sm font-medium text-slate-700">Alice Freeman</span>
                                </div>
                                <span className="text-sm font-bold text-slate-900">₹1,250.00</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-xs">BS</div>
                                    <span className="text-sm font-medium text-slate-700">Bob Smith</span>
                                </div>
                                <span className="text-sm font-bold text-slate-900">₹840.00</span>
                            </div>
                            <button className="w-full mt-2 py-2 text-sm text-indigo-600 font-medium hover:bg-indigo-50 rounded-lg transition-colors">
                                View All Payouts
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Transactions Table */}
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <h3 className="text-lg font-bold text-slate-900">Recent Transactions</h3>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search transactions..."
                            className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-full sm:w-64"
                        />
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">User</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Expert</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Amount</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                            {transactions.map((tx) => (
                                <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{tx.date}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{tx.user}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{tx.expert}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900">₹{tx.amount.toFixed(2)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border ${getStatusColor(tx.status)}`}>
                                            {tx.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        {tx.status === 'Disputed' || tx.status === 'Paid' ? (
                                            <button
                                                onClick={() => handleRefund(tx.id)}
                                                disabled={tx.status === 'Refunded'}
                                                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${tx.status === 'Refunded'
                                                    ? 'text-slate-400 cursor-not-allowed'
                                                    : 'text-rose-600 bg-rose-50 hover:bg-rose-100'
                                                    }`}
                                            >
                                                <RotateCcw size={14} />
                                                Refund
                                            </button>
                                        ) : null}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Payments;
