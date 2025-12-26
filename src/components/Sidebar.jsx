import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Briefcase, Calendar, CreditCard, Settings, X, LogOut, ChevronRight } from 'lucide-react';

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
        { name: 'Customers', icon: Users, path: '/customers' },
        { name: 'Experts', icon: Briefcase, path: '/experts' },
        { name: 'Bookings', icon: Calendar, path: '/bookings' },
        { name: 'Payments', icon: CreditCard, path: '/payments' },
        { name: 'Settings', icon: Settings, path: '/settings' },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={`fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm transition-opacity lg:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={toggleSidebar}
            />

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-100 shadow-xl shadow-slate-200/50 transform transition-all duration-300 ease-out lg:translate-x-0 lg:static lg:inset-0 lg:shadow-none lg:border-r lg:w-72 ${isOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                <div className="flex h-20 items-center justify-between px-8 border-b border-slate-50">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                            <span className="text-white font-bold text-lg">B</span>
                        </div>
                        <span className="text-xl font-bold text-slate-900 tracking-tight">BuyMyTime</span>
                    </div>
                    <button
                        onClick={toggleSidebar}
                        className="lg:hidden p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                <nav className="flex flex-col p-6 space-y-2 overflow-y-auto h-[calc(100vh-5rem)]">
                    <div className="pb-4">
                        <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Menu</p>
                        {menuItems.map((item) => (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                className={({ isActive }) =>
                                    `group flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive
                                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                                        : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
                                    }`
                                }
                                onClick={() => window.innerWidth < 1024 && toggleSidebar()}
                            >
                                {({ isActive }) => (
                                    <>
                                        <div className="flex items-center gap-3">
                                            <item.icon size={20} className={`${isActive ? 'text-white' : 'text-slate-400 group-hover:text-indigo-600'} transition-colors`} />
                                            <span>{item.name}</span>
                                        </div>
                                        {isActive && <ChevronRight size={16} className="text-white/80" />}
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </div>

                    <div className="mt-auto pt-8 border-t border-slate-50">
                        <button className="group flex w-full items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-600 hover:bg-rose-50 hover:text-rose-600 transition-all duration-200">
                            <LogOut size={20} className="text-slate-400 group-hover:text-rose-600 transition-colors" />
                            Sign Out
                        </button>
                    </div>
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;
