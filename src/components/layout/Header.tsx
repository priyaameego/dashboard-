import React, { useState, useRef, useEffect } from 'react';
import { 
  Building2, 
  ChevronDown, 
  MessageSquareText, 
  Bell, 
  User, 
  LogOut, 
  Menu, 
  Check, 
  CheckCheck,
  Shield, 
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  onOpenMobileSidebar: () => void;
  onOpenHRAssistant: () => void;
  sidebarCollapsed?: boolean;
  onToggleSidebar?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onOpenMobileSidebar, 
  onOpenHRAssistant,
  sidebarCollapsed,
  onToggleSidebar
}) => {
  const { user, logout } = useAuth();
  const { 
    currentCompany, 
    setCurrentCompany, 
    availableCompanies,
    notifications,
    markNotificationAsRead,
    clearAllNotifications
  } = useApp();
  const navigate = useNavigate();

  const [companyOpen, setCompanyOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const companyRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (companyRef.current && !companyRef.current.contains(event.target as Node)) {
        setCompanyOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#f8fafc]/90 backdrop-blur-md border-b border-slate-200/60 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
      {/* Left side: Mobile menu toggle, Desktop toggle & Company selector */}
      <div className="flex items-center gap-2.5">
        <button
          onClick={onOpenMobileSidebar}
          className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition"
        >
          <Menu className="w-5 h-5" />
        </button>

        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            className="hidden lg:flex items-center justify-center p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition cursor-pointer"
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {sidebarCollapsed ? <PanelLeftOpen className="w-4 h-4 text-blue-600" /> : <PanelLeftClose className="w-4 h-4" />}
          </button>
        )}

        {/* Company Selector Dropdown (matches Ameego Labs in screenshot) */}
        <div className="relative" ref={companyRef}>
          <button
            onClick={() => setCompanyOpen(!companyOpen)}
            className="flex items-center gap-2.5 px-3 py-1.5 bg-white border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-semibold text-slate-800 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition cursor-pointer"
          >
            <Building2 className="w-4 h-4 text-slate-500" />
            <span>{currentCompany}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {companyOpen && (
            <div className="absolute left-0 mt-2 w-60 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Select Organization
              </div>
              {availableCompanies.map((comp) => (
                <button
                  key={comp}
                  onClick={() => {
                    setCurrentCompany(comp);
                    setCompanyOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3.5 py-2 text-xs text-left text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition"
                >
                  <div className="flex items-center gap-2">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    <span className={comp === currentCompany ? 'font-semibold text-blue-600' : ''}>
                      {comp}
                    </span>
                  </div>
                  {comp === currentCompany && <Check className="w-3.5 h-3.5 text-blue-600" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right side: Ask HR Assistant, Notifications, Profile */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Ask HR Assistant button matching screenshot */}
        <button
          onClick={onOpenHRAssistant}
          className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50/60 rounded-xl transition cursor-pointer"
        >
          <MessageSquareText className="w-4 h-4 text-slate-600" />
          <span className="hidden sm:inline">Ask HR Assistant</span>
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="relative p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-600 ring-2 ring-white" />
            )}
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="p-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-slate-900">Notifications</h4>
                  {unreadCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={clearAllNotifications}
                    className="text-[11px] text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
                  >
                    <CheckCheck className="w-3 h-3" />
                    <span>Mark all read</span>
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    onClick={() => markNotificationAsRead(notif.id)}
                    className={`p-3.5 text-xs hover:bg-slate-50 transition cursor-pointer flex gap-3 ${
                      !notif.read ? 'bg-blue-50/30' : ''
                    }`}
                  >
                    <div className="mt-0.5">
                      <span className={`inline-block w-2 h-2 rounded-full ${!notif.read ? 'bg-blue-600' : 'bg-slate-300'}`} />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-slate-800 leading-snug">{notif.title}</div>
                      <div className="text-slate-500 text-[11px] mt-0.5 leading-relaxed">{notif.message}</div>
                      <div className="text-slate-400 text-[10px] mt-1">{notif.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* System Profile matching screenshot */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl hover:bg-slate-100 text-slate-700 transition cursor-pointer"
          >
            <User className="w-4 h-4 text-slate-600" />
            <span className="text-xs font-semibold hidden sm:inline">System</span>
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/50">
                <div className="font-bold text-xs text-slate-900">{user?.displayName || 'System Admin'}</div>
                <div className="text-[11px] text-slate-500 truncate">{user?.email || 'admin@payrolehr.com'}</div>
                <div className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-semibold">
                  <Shield className="w-3 h-3" />
                  <span>{user?.role || 'Super Admin'}</span>
                </div>
              </div>

              <div className="py-1">
                <button
                  onClick={() => {
                    setProfileOpen(false);
                    navigate('/dashboard');
                  }}
                  className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition"
                >
                  Dashboard Overview
                </button>
                <button
                  onClick={() => {
                    setProfileOpen(false);
                    navigate('/employees');
                  }}
                  className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition"
                >
                  Manage Employees
                </button>
              </div>

              <div className="border-t border-slate-100 pt-1">
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 font-medium flex items-center gap-2 transition"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Log out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
