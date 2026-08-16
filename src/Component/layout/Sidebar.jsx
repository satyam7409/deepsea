import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowUpTrayIcon,
  Cog6ToothIcon,
  FolderIcon,
  HomeIcon,
  DocumentChartBarIcon,
  BeakerIcon,
} from '@heroicons/react/24/outline';

const Sidebar = () => {
  const { pathname } = useLocation();
  const menuItems = [
    { label: 'Dashboard', to: '/dashboard', icon: HomeIcon },
    // { label: 'Results', to: '/results', icon: DocumentChartBarIcon },
    // { label: 'My Analyses', to: '/analytics', icon: FolderIcon },
    // { label: 'Settings', to: '/settings', icon: Cog6ToothIcon },
  ];

  return (
    <aside className="w-64 flex-shrink-0 flex-col border-r border-slate-200 bg-white p-4 hidden md:flex">
      <div className="flex items-center mb-8 px-2">
        <BeakerIcon className="w-8 h-8 text-blue-600 mr-2" />
        <span className="font-bold text-xl tracking-tight text-slate-800">
          DeepSea eDNA
        </span>
      </div>
      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.label}
            to={item.to}
            className={`flex items-center w-full px-3 py-2.5 rounded-lg text-left font-medium transition-colors duration-200 ${
              pathname === item.to
                ? 'bg-blue-50 text-blue-600'
                : 'hover:bg-slate-100 text-slate-500 hover:text-slate-700'
            }`}
          >
            <item.icon className="w-5 h-5 mr-3" />
            {item.label}
          </Link>
        ))}
      </nav>
      {/* <div className="mt-auto">
        <Link
          to="/home"
          className="flex items-center justify-center w-full px-4 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition text-base shadow-md hover:shadow-lg"
        >
          <ArrowUpTrayIcon className="w-5 h-5 mr-3" />
          New Upload
        </Link>
      </div> */}
    </aside>
  );
};

export default Sidebar;
