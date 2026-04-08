import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Filter, 
  Download, 
  MoreVertical,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowUpRight,
  Wallet,
  Landmark,
  CreditCard,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Mock Data
const stats = [
  { id: 1, name: 'Total Payouts', value: '₹124,500.00', change: '+12.5%', isUp: true, icon: Wallet, color: 'text-blue-600', bg: 'bg-blue-100' },
  { id: 2, name: 'Pending Approvals', value: '₹4,320.00', change: '12 orders', isUp: false, icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-100' },
  { id: 3, name: 'Completed Today', value: '₹8,240.00', change: '+4.2%', isUp: true, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  { id: 4, name: 'Failed Transactions', value: '₹850.00', change: '-2.1%', isUp: false, icon: XCircle, color: 'text-red-600', bg: 'bg-red-100' },
];

const mockPayouts = [
  { id: 'PO-9821', recipient: 'Alex Johnson', email: 'alex.j@example.com', date: '2026-03-16', amount: 1250.00, method: 'Bank Transfer', methodIcon: Landmark, status: 'Completed' },
  { id: 'PO-9822', recipient: 'Sarah Williams', email: 'sarah.w@example.com', date: '2026-03-16', amount: 450.00, method: 'PayPal', methodIcon: Wallet, status: 'Completed' },
  { id: 'PO-9823', recipient: 'Michael Brown', email: 'michael.b@example.com', date: '2026-03-15', amount: 3200.00, method: 'Bank Transfer', methodIcon: Landmark, status: 'Pending' },
  { id: 'PO-9824', recipient: 'Jessica Davis', email: 'jess.davis@example.com', date: '2026-03-15', amount: 890.00, method: 'Card', methodIcon: CreditCard, status: 'Failed' },
  { id: 'PO-9825', recipient: 'David Miller', email: 'david.m@example.com', date: '2026-03-14', amount: 2100.00, method: 'Bank Transfer', methodIcon: Landmark, status: 'Completed' },
  { id: 'PO-9826', recipient: 'Emily Wilson', email: 'emily.w@example.com', date: '2026-03-14', amount: 150.00, method: 'PayPal', methodIcon: Wallet, status: 'Pending' },
  { id: 'PO-9827', recipient: 'James Taylor', email: 'james.t@example.com', date: '2026-03-13', amount: 5600.00, method: 'Bank Transfer', methodIcon: Landmark, status: 'Completed' },
];

const statusStyles = {
  Completed: 'bg-emerald-100 text-emerald-700 ring-emerald-600/20',
  Pending: 'bg-yellow-100 text-yellow-700 ring-yellow-600/20',
  Failed: 'bg-red-100 text-red-700 ring-red-600/20',
};

const statusIcons = {
  Completed: CheckCircle2,
  Pending: Clock,
  Failed: XCircle,
};

export default function Payouts() {
  const navigation=useNavigate()
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  
  const filteredPayouts = mockPayouts.filter(payout => {
    const matchesSearch = payout.recipient.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          payout.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || payout.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">Payouts Management</h1>
            <p className="text-sm text-gray-500 mt-1">Track, manage, and process all outbound payments.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all">
              <Download className="h-4 w-4" />
              Export CSV
            </button>
            <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all">
              Process Payouts
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              key={stat.id} 
              className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <stat.icon className={`h-24 w-24 ${stat.color} translate-x-4 -translate-y-4`} />
              </div>
              <div className="flex items-center gap-4 relative z-10">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-0.5">{stat.value}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 relative z-10">
                <span className={`text-xs font-semibold ${stat.isUp ? 'text-emerald-600' : 'text-gray-600'}`}>
                  {stat.change}
                </span>
                <span className="text-xs text-gray-400">vs last month</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Filters and Table Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden"
        >
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row items-center justify-between p-5 md:p-6 gap-4 border-b border-gray-100 bg-white">
            <div className="relative w-full sm:max-w-md">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search payouts by ID or recipient..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full rounded-xl border border-gray-200 bg-gray-50/50 py-2.5 pl-10 pr-4 text-sm text-gray-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
              />
            </div>
            
            <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
              {['All', 'Completed', 'Pending', 'Failed'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    filterStatus === status
                      ? 'bg-gray-900 text-white'
                      : 'bg-white text-gray-600 hover:bg-gray-50 border border-transparent hover:border-gray-200'
                  }`}
                >
                  {status}
                </button>
              ))}
              <div className="ml-2 pl-2 border-l border-gray-200">
                <button className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition-all">
                  <Filter className="h-4 w-4 text-gray-500" />
                  <span className="hidden sm:inline">Filters</span>
                </button>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-50/80 text-xs uppercase text-gray-500 border-b border-gray-100">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold tracking-wider">Payout ID</th>
                  <th scope="col" className="px-6 py-4 font-semibold tracking-wider">Recipient</th>
                  <th scope="col" className="px-6 py-4 font-semibold tracking-wider">Date</th>
                  <th scope="col" className="px-6 py-4 font-semibold tracking-wider">Method</th>
                  <th scope="col" className="px-6 py-4 font-semibold tracking-wider">Amount</th>
                  <th scope="col" className="px-6 py-4 font-semibold tracking-wider">Status</th>
                  <th scope="col" className="px-6 py-4 text-right font-semibold tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                <AnimatePresence>
                  {filteredPayouts.length > 0 ? (
                    filteredPayouts.map((payout, idx) => {
                      const StatusIcon = statusIcons[payout.status];
                      return (
                        <motion.tr 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2, delay: idx * 0.05 }}
                          key={payout.id} 
                          className="hover:bg-gray-50/50 transition-colors group"
                        >
                          <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900">
                            {payout.id}
                          </td>
                          <td className="whitespace-nowrap px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-100 to-purple-100 flex items-center justify-center text-indigo-700 font-bold text-xs">
                                {payout.recipient.split(' ').map(n => n[0]).join('')}
                              </div>
                              <div>
                                <div className="font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">{payout.recipient}</div>
                                <div className="text-xs text-gray-500">{payout.email}</div>
                              </div>
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-6 py-4 text-gray-500">
                            {new Date(payout.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </td>
                          <td className="whitespace-nowrap px-6 py-4">
                            <div className="flex items-center gap-2 text-gray-600">
                              <payout.methodIcon className="h-4 w-4 text-gray-400" />
                              <span className="text-sm">{payout.method}</span>
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-6 py-4 font-semibold text-gray-900">
                           ₹{payout.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </td>
                          <td className="whitespace-nowrap px-6 py-4">
                            <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyles[payout.status]}`}>
                              <StatusIcon className="h-3.5 w-3.5" />
                              {payout.status}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-6 py-4 text-right" >
                            <button onClick={()=>navigation("/payouts/:id")} className="rounded p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors focus:outline-none">
                              <MoreVertical className="h-4 w-4" />
                            </button>
                          </td>
                        </motion.tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                        <div className="flex flex-col items-center justify-center">
                          <Search className="h-10 w-10 text-gray-300 mb-3" />
                          <p className="text-base font-medium text-gray-900">No payouts found</p>
                          <p className="text-sm mt-1 text-gray-500">Try adjusting your search or filters to find what you're looking for.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-gray-100 bg-white px-6 py-4">
            <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Showing <span className="font-semibold text-gray-900">1</span> to <span className="font-semibold text-gray-900">{filteredPayouts.length}</span> of <span className="font-semibold text-gray-900">{mockPayouts.length}</span> results
                </p>
              </div>
              <div>
                <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                  <button className="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-200 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 transition-colors">
                    <span className="sr-only">Previous</span>
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button aria-current="page" className="relative z-10 inline-flex items-center bg-indigo-600 px-4 py-2 text-sm font-semibold text-white focus:z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                    1
                  </button>
                  <button className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-200 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 transition-colors">
                    2
                  </button>
                  <button className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-200 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 hidden md:inline-flex transition-colors">
                    3
                  </button>
                  <button  className="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-200 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 transition-colors">
                    <span className="sr-only">Next</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </nav>
              </div>
            </div>
          </div>
        </motion.div>
        
      </div>
    </div>
  );
}
