import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  UserPlus, 
  UserMinus, 
  CalendarCheck, 
  Calendar, 
  CalendarDays, 
  TrendingUp, 
  ChevronRight, 
  PanelLeftClose, 
  PanelLeftOpen,
  Wallet
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { PayroleLogo } from '../common/PayroleLogo';

interface SidebarProps {
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

interface MenuItem {
  name: string;
  path: string;
  icon: LucideIcon;
  hasArrow?: boolean;
  specialRing?: boolean;
}

interface MenuGroup {
  group: string;
  items: MenuItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  mobileOpen, 
  setMobileOpen,
  collapsed,
  setCollapsed
}) => {
  const { user } = useAuth();
  const location = useLocation();

  const menuGroups: MenuGroup[] = [
    {
      group: 'Overview',
      items: [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
      ],
    },
    {
      group: 'People',
      items: [
        { name: 'Employees', path: '/employees', icon: Users, hasArrow: true },
        { name: 'Recruitment', path: '/recruitment', icon: Briefcase },
        { name: 'Onboarding', path: '/onboarding', icon: UserPlus },
        { name: 'Offboarding', path: '/offboarding', icon: UserMinus },
      ],
    },
    {
      group: 'Time & Attendance',
      items: [
        { name: 'Attendance', path: '/attendance', icon: CalendarCheck, hasArrow: true },
        { name: 'Leaves', path: '/leaves', icon: Calendar, hasArrow: true, specialRing: true },
        { name: 'Workforce Scheduling', path: '/scheduling', icon: CalendarDays, hasArrow: true },
        { name: 'Overtime', path: '/overtime', icon: TrendingUp },
        { name: 'Holidays', path: '/holidays', icon: Calendar },
      ],
    },
    {
      group: 'Payroll',
      items: [
        { name: 'Payroll', path: '/payroll', icon: Wallet, hasArrow: true },
      ],
    },
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 flex flex-col bg-[#0b1328] text-slate-300 border-r border-slate-800/80 transition-all duration-300 ease-in-out ${
          collapsed ? 'w-20' : 'w-64'
        } ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className={`h-16 flex items-center border-b border-slate-800/60 transition-all ${
          collapsed ? 'justify-center px-2' : 'justify-between px-4'
        }`}>
          {!collapsed ? (
            <>
              <NavLink to="/dashboard" className="flex items-center gap-3 overflow-hidden">
                <PayroleLogo size="md" />
                <div className="flex flex-col">
                  <span className="font-bold text-base text-white tracking-tight leading-tight">PayroleHR</span>
                  <span className="text-[11px] text-slate-400 font-medium">HR & Payroll</span>
                </div>
              </NavLink>

              <button
                onClick={() => setCollapsed(true)}
                className="hidden lg:flex items-center justify-center w-7 h-7 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition cursor-pointer"
                title="Collapse sidebar"
              >
                <PanelLeftClose className="w-4 h-4" />
              </button>
            </>
          ) : (
            <button
              onClick={() => setCollapsed(false)}
              className="group relative flex items-center justify-center hover:scale-105 transition cursor-pointer"
              title="Click to expand sidebar"
            >
              <PayroleLogo size="md" />
              <div className="absolute inset-0 bg-slate-900/60 rounded-xl opacity-0 group-hover:opacity-100 flex items-center justify-center transition backdrop-blur-2xs">
                <PanelLeftOpen className="w-4 h-4 text-cyan-400" />
              </div>
            </button>
          )}
        </div>

        {/* Navigation items */}
        <div className="flex-1 overflow-y-auto px-2.5 py-4 space-y-4">
          {menuGroups.map((group, groupIdx) => (
            <div key={group.group}>
              {!collapsed ? (
                <div className="px-3 mb-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  {group.group}
                </div>
              ) : groupIdx > 0 ? (
                <div className="w-6 h-[1px] bg-slate-800/80 mx-auto my-2" />
              ) : null}

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;

                  return (
                    <NavLink
                      key={item.name}
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={`group relative flex items-center transition-all duration-150 ${
                        collapsed
                          ? 'w-11 h-11 mx-auto justify-center rounded-xl'
                          : 'justify-between px-3 py-2 rounded-xl text-xs font-medium'
                      } ${
                        isActive
                          ? 'bg-[#0080ff] text-white shadow-sm font-semibold'
                          : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                      } ${item.specialRing && !isActive && !collapsed ? 'border border-emerald-500/60' : ''}`}
                    >
                      <div className={`flex items-center min-w-0 ${collapsed ? 'justify-center' : 'gap-3'}`}>
                        <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`} />
                        {!collapsed && (
                          <span className="truncate">{item.name}</span>
                        )}
                      </div>

                      {!collapsed && item.hasArrow && (
                        <ChevronRight className={`w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300 transition-transform ${isActive ? 'text-white' : ''}`} />
                      )}

                      {/* Floating Tooltip when collapsed */}
                      {collapsed && (
                        <div className="fixed left-[84px] px-3 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-lg shadow-2xl border border-slate-700/80 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-150 z-[60] flex items-center gap-1.5">
                          <span>{item.name}</span>
                          {isActive && <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />}
                        </div>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* User Card at bottom */}
        <div className={`p-3 border-t border-slate-800/80 bg-[#090f20] ${collapsed ? 'flex justify-center' : ''}`}>
          <div className={`flex items-center rounded-xl hover:bg-slate-800/40 transition cursor-pointer group relative ${
            collapsed ? 'justify-center w-11 h-11' : 'gap-3 p-2'
          }`}>
            <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs flex-shrink-0 shadow-sm">
              {user?.initials || 'SA'}
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-white truncate">
                  {user?.displayName || 'System Admin'}
                </div>
                <div className="text-[11px] text-slate-400 truncate">
                  {user?.role || 'Super Admin'}
                </div>
              </div>
            )}

            {/* Floating Tooltip for user profile when collapsed */}
            {collapsed && (
              <div className="fixed left-[84px] px-3 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-lg shadow-2xl border border-slate-700/80 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-150 z-[60]">
                <div className="font-bold text-white">{user?.displayName || 'System Admin'}</div>
                <div className="text-[10px] text-slate-400">{user?.role || 'Super Admin'}</div>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};
