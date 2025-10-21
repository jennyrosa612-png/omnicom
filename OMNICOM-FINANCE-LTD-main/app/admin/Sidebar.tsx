'use client'
import { HiChevronLeft, HiChevronRight, HiMenuAlt1, HiX } from "react-icons/hi";
import { SidebarLink } from "./SidebarLink";
import { useState } from "react";

export const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(true);
  const [hidden, setHidden] = useState(false);

  return (
    <>
      <button 
        onClick={() => setHidden(!hidden)}
        className="fixed top-4 left-4 z-50 p-2 rounded-lg bg-gray-900 text-white hover:bg-gray-800 transition-colors"
      >
        {hidden ? (
          <HiMenuAlt1 className="w-5 h-5" />
        ) : (
          <HiX className="w-5 h-5" />
        )}
      </button>

      {/* Sidebar */}
      <div 
        className={`fixed left-0 top-14 z-50 h-screen bg-gray-900 text-white p-4 transition-all duration-300 ${
          hidden ? '-translate-x-full' : 'translate-x-0'
        } ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="flex items-center justify-between mb-4 mt-4">
          {!collapsed && <h2 className="text-xl font-bold">Admin</h2>}
          <button 
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            {collapsed ? (
              <HiChevronRight className="w-5 h-5" />
            ) : (
              <HiChevronLeft className="w-5 h-5" />
            )}
          </button>
        </div>
        <nav className="space-y-2 mb-10">
          <SidebarLink collapsed={collapsed} href="/admin" icon="presentation-chart-line" label="Dashboard" />
          <SidebarLink collapsed={collapsed} href="/admin/users" icon="users" label="All Users" />
          <SidebarLink collapsed={collapsed} href="/admin/deposits" icon="credit-card" label="Deposits" />
          <SidebarLink collapsed={collapsed} href="/admin/withdrawals" icon="wallet" label="Withdrawals" />
          <SidebarLink collapsed={collapsed} href="/admin/investments" icon="chart-bar" label="Investments" />
          <SidebarLink collapsed={collapsed} href="/admin/kyc" icon="user-circle" label="KYC" />
          <SidebarLink collapsed={collapsed} href="/admin/admins" icon="user-circle" label="Admins" />
        </nav>
      </div>
    </>
  );
};
