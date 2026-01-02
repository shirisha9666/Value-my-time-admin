import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Briefcase, Calendar, CreditCard, Settings, X, ChevronRight, User, DollarSign, MessageCircle, Shield, UserCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const { user } = useAuth();
    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
        { name: 'Customers', icon: Users, path: '/customers' },
        { name: 'Consultants', icon: Briefcase, path: '/consultants' },
        { name: 'KYC Verification', icon: Shield, path: '/kyc' },
        { name: 'Bookings', icon: Calendar, path: '/bookings' },
        { name: 'Transactions', icon: DollarSign, path: '/transactions' },
        { name: 'Support Tickets', icon: MessageCircle, path: '/support' },
        { name: 'Payments', icon: CreditCard, path: '/payments' },
        { name: 'Admin Users', icon: UserCheck, path: '/admins' },
        { name: 'Settings', icon: Settings, path: '/settings' },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={`fixed inset-0 z-40 bg-slate-900/70 backdrop-blur-sm transition-opacity lg:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={toggleSidebar}
            />

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 w-72 bg-gradient-to-b from-white to-slate-50 shadow-xl shadow-slate-200/50 transform transition-all duration-300 ease-out lg:translate-x-0 lg:static lg:inset-0 lg:w-72 border-r border-slate-200/60 ${isOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                <div className="flex h-20 items-center justify-between px-8 border-b border-slate-200/60">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md shadow-indigo-200">
                            <span className="text-white font-bold text-lg">B</span>
                        </div>
                        <span className="text-xl font-bold text-slate-800 tracking-tight">BuyMyTime</span>
                    </div>
                    <button
                        onClick={toggleSidebar}
                        className="lg:hidden p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                <nav className="flex flex-col p-6 space-y-2 overflow-y-auto h-[calc(100vh-5rem)]">
                    <div className="pb-4">
                        {menuItems.map((item) => (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                className={({ isActive }) =>
                                    `group flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive
                                        ? 'bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 border border-indigo-200/50 shadow-sm'
                                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                    }`
                                }
                                onClick={() => window.innerWidth < 1024 && toggleSidebar()}
                            >
                                {({ isActive }) => (
                                    <>
                                        <div className="flex items-center gap-3">
                                            <item.icon size={20} className={`${isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'} transition-colors`} />
                                            <span>{item.name}</span>
                                        </div>
                                        {isActive && <ChevronRight size={16} className="text-indigo-600" />}
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </div>

                    {/* Admin Profile Icon - Only show when logged in */}
                    {/* {user && (
                        <div className="mt-auto pt-8 border-t border-slate-50">
                            <div className="px-4 py-3 rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100">
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 p-[2px]">
                                        <div className="h-full w-full rounded-full bg-white flex items-center justify-center text-indigo-600 font-bold text-sm">
                                            {user.name ? user.name.charAt(0).toUpperCase() : <User className="h-5 w-5" />}
                                        </div>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-slate-900">Admin</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )} */}
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;
