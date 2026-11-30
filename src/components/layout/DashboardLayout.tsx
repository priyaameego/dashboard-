import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { HRAssistantDrawer } from '../modals/HRAssistantDrawer';

export const DashboardLayout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hrAssistantOpen, setHrAssistantOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[#f4f6fa] flex">
      {/* Left Sidebar */}
      <Sidebar 
        mobileOpen={mobileOpen} 
        setMobileOpen={setMobileOpen}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />

      {/* Main Content Area - dynamically adjusts padding when sidebar collapses */}
      <div 
        className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ease-in-out ${
          sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'
        }`}
      >
        <Header 
          onOpenMobileSidebar={() => setMobileOpen(true)}
          onOpenHRAssistant={() => setHrAssistantOpen(true)}
          sidebarCollapsed={sidebarCollapsed}
          onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto transition-all duration-300">
          <Outlet />
        </main>
      </div>

      {/* Slide-out HR Assistant Drawer */}
      <HRAssistantDrawer 
        isOpen={hrAssistantOpen} 
        onClose={() => setHrAssistantOpen(false)} 
      />
    </div>
  );
};
