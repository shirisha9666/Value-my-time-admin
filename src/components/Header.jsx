import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Menu, Search, Bell, User, Loader, LogOut, Settings, ChevronDown, Key } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axiosInstance from '../axios';

const Header = ({ toggleSidebar }) => {
    const { user, logout } = useAuth();
    const [profileOpen, setProfileOpen] = useState(false);
    const [unreadCount, setUnreadCount] = useState(0);
    const navigate = useNavigate();
    const dropdownRef = useRef(null);

    const fetchUnreadCount = useCallback(async () => {
        try {
            const resp = await axiosInstance.get('/notifications/all');
            // API response shape: { message: "...", result: [...] }
            const raw = resp?.data?.result ?? resp?.data?.data ?? resp?.data ?? [];
            const list = Array.isArray(raw) ? raw : [];
            const count = list.filter(n => !n.isRead && !n.read).length;
            setUnreadCount(count);
        } catch {
            // silent — bell still shows without badge
        }
    }, []);

    useEffect(() => {
        if (user) fetchUnreadCount();
    }, [user, fetchUnreadCount]);

    const handleLogout = () => {
        logout();
        setProfileOpen(false);
        navigate('/login');
    };

    // Click outside to close dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setProfileOpen(false);
            }
        };

        if (profileOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [profileOpen]);

    return (
        <header className="sticky top-0 z-30 flex h-20 flex-shrink-0 bg-white/80 backdrop-blur-md border-b border-slate-100 transition-all duration-300">
            <div className="flex flex-1 justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex flex-1 items-center gap-4">
                    <button
                        type="button"
                        className="lg:hidden -ml-2 p-2 text-slate-500 hover:bg-slate-50 rounded-lg transition-colors"
                        onClick={toggleSidebar}
                    >
                        <Menu size={24} />
                    </button>
{/* 
                    <div className="hidden md:flex items-center max-w-md w-full">
                        <div className="relative w-full">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search size={18} className="text-slate-400" />
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-10 pr-3 py-2 border-none rounded-xl bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all sm:text-sm"
                                placeholder="Search..."
                            />
                        </div>
                    </div> */}
                </div>

                <div className="ml-4 flex items-center gap-2 sm:gap-4">
                    <button
                        onClick={() => {
                            setUnreadCount(0); // reset badge immediately on click
                            navigate('/notifications');
                        }}
                        className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-all relative"
                        title="Notifications"
                    >
                        <span className="sr-only">View notifications</span>
                        <Bell size={20} />
                        {unreadCount > 0 && (
                            <span className="absolute top-1.5 right-1.5 flex h-4 min-w-[16px] px-1 items-center justify-center rounded-full bg-rose-500 ring-2 ring-white text-[9px] font-bold text-white leading-none">
                                {unreadCount > 9 ? '9+' : unreadCount}
                            </span>
                        )}
                    </button>

                    <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-slate-200" aria-hidden="true" />

                    {/* Profile Dropdown */}
                    <div className="relative" ref={dropdownRef}>
                        {user && (
                            <button
                                className="-m-1.5 flex items-center gap-2 p-1.5 focus:outline-none transition-all duration-200 hover:bg-slate-50 rounded-lg"
                                id="user-menu-button"
                                aria-expanded={profileOpen}
                                aria-haspopup="true"
                                onClick={() => setProfileOpen(!profileOpen)}
                            >
                                <span className="sr-only">Open user menu</span>
                                <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 p-[2px] ring-2 ring-transparent hover:ring-indigo-100 transition-all">
                                    <div className="h-full w-full rounded-full bg-white flex items-center justify-center text-indigo-600 font-bold">
                                        {/* Fallback to initials if no image */}
                                        {user.name ? user.name.charAt(0).toUpperCase() : <User className="h-5 w-5" />}
                                    </div>
                                </div>
                                {/* Chevron Icon */}
                                <ChevronDown
                                    size={16}
                                    className={`text-slate-400 transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''
                                        }`}
                                />
                            </button>
                        )}

                        {/* Dropdown Menu */}
                        {profileOpen && user && (
                            <div
                                className="absolute right-0 z-10 mt-2.5 w-56 origin-top-right rounded-xl bg-white py-2 shadow-lg ring-1 ring-gray-900/5 focus:outline-none transition ease-out duration-100 transform opacity-100 scale-100"
                                role="menu"
                                aria-orientation="vertical"
                                aria-labelledby="user-menu-button"
                                tabIndex="-1"
                            >
                                {/* <div className="px-4 py-3 border-b border-gray-50">
                                    <p className="text-sm font-medium text-gray-900">Signed in as</p>
                                    <p className="text-xs text-gray-500 truncate mt-1">{user.email}</p>
                                </div> */}

                                <Link
                                    to="/profile"
                                    className="block px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 flex items-center gap-3 transition-colors"
                                    role="menuitem"
                                    tabIndex="-1"
                                    onClick={() => setProfileOpen(false)}
                                >
                                    <User className="h-4 w-4" />Profile
                                </Link>

                                <Link
                                    to="/change-password"
                                    className="block px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 flex items-center gap-3 transition-colors"
                                    role="menuitem"
                                    tabIndex="-1"
                                    onClick={() => setProfileOpen(false)}
                                >
                                    <Key className="h-4 w-4" /> Change Password
                                </Link>

                                <Link
                                    to="/settings"
                                    className="block px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 flex items-center gap-3 transition-colors"
                                    role="menuitem"
                                    tabIndex="-1"
                                    onClick={() => setProfileOpen(false)}
                                >
                                    <Settings className="h-4 w-4" /> Settings
                                </Link>

                                <div className="border-t border-gray-50 mt-1"></div>

                                <button
                                    onClick={handleLogout}
                                    className="w-full text-left px-4 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 flex items-center gap-3 transition-colors"
                                    role="menuitem"
                                    tabIndex="-1"
                                >
                                    <LogOut className="h-4 w-4" /> Sign out
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
