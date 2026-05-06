import React from "react";
import { NavLink } from "react-router-dom";
import {

  LayoutDashboard,
  Users,
  Briefcase,
  Calendar,
  CreditCard,
  Settings,
  X,
  ChevronRight,
  User,
  DollarSign,
  MessageCircle,
  Shield,
  UserCheck,
  Link,
  BanknoteArrowDown,
  ClipboardMinus,
  Bell,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useBranding } from "../context/BrandingContext";
import logo from "../assets/logo-valuemytime.png";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { user } = useAuth();
  const { appLogoUrl, loading: brandingLoading } = useBranding();
  const displayLogo = appLogoUrl || logo;
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/" },
    { name: "Customers", icon: Users, path: "/customers" },
    { name: "Experts", icon: Briefcase, path: "/experts" },

        { name: "Complete Profile", icon: UserCheck , path: "/Complete-Profile" },
    // { name: 'KYC Verification', icon: Shield, path: '/kyc' },
    { name: "Bookings", icon: Calendar, path: "/bookings" },
    // { name: "Transactions", icon: DollarSign, path: "/transactions" },
    { name: "Support Chat", icon: MessageCircle, path: "/support" },
    { name: "Payments & Refunds", icon: CreditCard, path: "/refunds" },
    { name: "Payouts", icon: BanknoteArrowDown, path: "/payouts" },

    { name: "Reports", icon: ClipboardMinus, path: "/reports" },
    { name: "Notifications", icon: Bell, path: "/notifications" },

    // { name: 'Admin Users', icon: UserCheck, path: '/admins' },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-slate-900/70 backdrop-blur-sm transition-opacity lg:hidden ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={toggleSidebar}
      />

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-gradient-to-b from-white to-slate-50 shadow-xl shadow-slate-200/50 transform transition-all duration-300 ease-out lg:translate-x-0 lg:static lg:inset-0 lg:w-72 border-r border-slate-200/60 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between px-8 border-b border-slate-200/60">
          <div className="flex items-center gap-3">
            {brandingLoading ? (
              <div className="h-8 w-32 rounded-lg bg-slate-200 animate-pulse" />
            ) : displayLogo ? (
              <img src={displayLogo} alt="Value My Time" className=" " width={500} />
            ) : (
              <>
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">V</span>
                </div>
                <span className="text-xl font-bold text-slate-800">
                  Value My Time
                </span>
              </>
            )}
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
                  `group flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 border border-indigo-200/50 shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`
                }
                onClick={() => window.innerWidth < 1024 && toggleSidebar()}
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-3">
                      <item.icon
                        size={20}
                        className={`${isActive ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600"} transition-colors`}
                      />
                      <span>{item.name}</span>
                    </div>
                    {isActive && (
                      <ChevronRight size={16} className="text-indigo-600" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
