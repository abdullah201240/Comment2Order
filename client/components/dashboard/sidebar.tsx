"use client";

import Link from "next/link";
import Image from "next/image";
import { 
  Home, 
  ShoppingCart, 
  MessageSquare, 
  Settings, 
  X,
  LogOut,
  HelpCircle,
  Bell
} from "lucide-react";

type TabType = "home" | "orders" | "autoreply" | "settings";

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const menuItems = [
  { id: "home" as TabType, icon: Home, label: "Home" },
  { id: "orders" as TabType, icon: ShoppingCart, label: "Orders" },
  { id: "autoreply" as TabType, icon: MessageSquare, label: "Auto Reply" },
  { id: "settings" as TabType, icon: Settings, label: "Settings" },
];

const bottomMenuItems = [
  { id: "notifications" as const, icon: Bell, label: "Notifications" },
  { id: "help" as const, icon: HelpCircle, label: "Help & Support" },
];

export function Sidebar({ activeTab, setActiveTab, sidebarOpen, setSidebarOpen }: SidebarProps) {
  return (
    <aside className={`
      fixed top-0 left-0 bottom-0 z-50 w-72 bg-white border-r border-[#e0e0e0] transform transition-transform duration-300 ease-in-out flex flex-col
      ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
    `}>
      {/* Logo Header - Fixed */}
      <div className="flex-shrink-0 flex items-center justify-between p-5 border-b border-[#e0e0e0]">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 bg-gradient-to-br from-[#1976D2] to-[#1565C0] rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <Image 
              src="/logo.png" 
              alt="Comment2Order" 
              width={24} 
              height={24}
              className="object-contain brightness-0 invert"
            />
          </div>
          <div className="hidden lg:block">
            <span className="font-bold text-[#424242] text-lg">Comment2Order</span>
            <p className="text-xs text-[#757575]">Dashboard</p>
          </div>
        </Link>
        <button 
          onClick={() => setSidebarOpen(false)} 
          className="lg:hidden p-2 hover:bg-[#F5F5F5] rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-[#424242]" />
        </button>
      </div>
      
      {/* Navigation - Scrollable */}
      <div className="flex-1 overflow-y-auto py-4">
        <div className="px-4 space-y-1">
          <p className="text-xs font-medium text-[#757575] uppercase tracking-wider px-3 mb-3">Menu</p>
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200 group ${
                activeTab === item.id 
                  ? "bg-gradient-to-r from-[#1976D2] to-[#1565C0] text-white shadow-md" 
                  : "text-[#424242] hover:bg-[#F5F5F5] hover:text-[#1976D2]"
              }`}
            >
              <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-white' : 'text-[#757575] group-hover:text-[#1976D2]'}`} />
              <span className="font-medium">{item.label}</span>
              {activeTab === item.id && (
                <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full"></div>
              )}
            </button>
          ))}
        </div>
        
        {/* Bottom Section */}
        <div className="px-4 mt-6 pt-6 border-t border-[#e0e0e0]/50">
          {bottomMenuItems.map((item) => (
            <button
              key={item.id}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-[#424242] hover:bg-[#F5F5F5] hover:text-[#1976D2] transition-all duration-200 group"
            >
              <item.icon className="w-5 h-5 text-[#757575] group-hover:text-[#1976D2]" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
      
      {/* User Section - Fixed at bottom */}
      <div className="flex-shrink-0 p-4 border-t border-[#e0e0e0] bg-white">
        <div className="flex items-center gap-3 p-3 bg-[#F5F5F5] rounded-xl">
          <div className="w-10 h-10 bg-gradient-to-br from-[#1976D2] to-[#FF9800] rounded-full flex items-center justify-center text-white font-bold">
            U
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-[#424242] truncate">User Name</p>
            <p className="text-xs text-[#757575] truncate">user@email.com</p>
          </div>
          <button className="p-2 hover:bg-white rounded-lg transition-colors group">
            <LogOut className="w-4 h-4 text-[#757575] group-hover:text-[#FF9800]" />
          </button>
        </div>
      </div>
    </aside>
  );
}