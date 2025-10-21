// components/SidebarLink.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IconType } from 'react-icons';
import { 
  HiUsers, 
  HiCreditCard, 
  HiWallet, 
  HiChartBar, 
  HiBuildingLibrary,
  HiCurrencyDollar,
  HiUserCircle,
  HiPresentationChartLine,
  HiChevronLeft,
  HiChevronRight
} from 'react-icons/hi2';
import { useState } from 'react';

interface SidebarLinkProps {
  href: string;
  icon: string;
  label: string;
  collapsed: boolean;
}

const iconMap: Record<string, IconType> = {
  'users': HiUsers,
  'credit-card': HiCreditCard,
  'wallet': HiWallet,
  'chart-bar': HiChartBar,
  'building-library': HiBuildingLibrary,
  'currency-dollar': HiCurrencyDollar,
  'user-circle': HiUserCircle,
  'presentation-chart-line': HiPresentationChartLine,
};

export const SidebarLink = ({ href, icon, label, collapsed }: SidebarLinkProps) => {
  const pathname = usePathname();
  const isActive = pathname === href;
  const Icon = iconMap[icon];

  return (
    <Link 
      href={href}
      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
        isActive 
          ? 'bg-gray-800 text-white' 
          : 'text-gray-400 hover:bg-gray-800 hover:text-white'
      }`}
    >
      {Icon && <Icon className="w-5 h-5 flex-shrink-0" />}
      {!collapsed && <span className="truncate">{label}</span>}
    </Link>
  );
};


