"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Menu, Bell, Search, ChevronDown } from "lucide-react";

type TabType = "home" | "orders" | "autoreply" | "settings";

interface HeaderProps {
  activeTab: TabType;
  setSidebarOpen: (open: boolean) => void;
}

const tabTitles: Record<TabType, string> = {
  home: "Dashboard",
  orders: "Orders",
  autoreply: "Auto Reply",
  settings: "Settings",
};

export function Header({ activeTab, setSidebarOpen }: HeaderProps) {
  return (
    <>
      {/* Mobile Header */}
      <header className="lg:hidden flex items-center justify-between p-4 bg-white border-b border-[#e0e0e0] sticky top-0 z-30">
        <button 
          onClick={() => setSidebarOpen(true)}
          className="p-2 hover:bg-[#F5F5F5] rounded-xl transition-colors"
        >
          <Menu className="w-6 h-6 text-[#424242]" />
        </button>
        <div className="flex items-center gap-2">
          <div className="relative w-8 h-8 bg-gradient-to-br from-[#1976D2] to-[#1565C0] rounded-lg flex items-center justify-center">
            <Image 
              src="/logo.png" 
              alt="Comment2Order" 
              width={20} 
              height={20}
              className="object-contain brightness-0 invert"
            />
          </div>
          <span className="font-bold text-[#424242]">Comment2Order</span>
        </div>
        <button className="p-2 hover:bg-[#F5F5F5] rounded-xl transition-colors relative">
          <Bell className="w-5 h-5 text-[#424242]" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[#FF9800] rounded-full"></span>
        </button>
      </header>

      {/* Desktop Header */}
      <header className="hidden lg:flex items-center justify-between px-6 py-4 bg-white border-b border-[#e0e0e0] sticky top-0 z-30">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-[#424242]">{tabTitles[activeTab]}</h1>
          {activeTab === "home" && (
            <span className="text-sm text-[#757575] bg-[#F5F5F5] px-3 py-1 rounded-full">
              Welcome back!
            </span>
          )}
        </div>
        
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#757575]" />
            <input 
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 bg-[#F5F5F5] border-0 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1976D2]/20 w-64 transition-all"
            />
          </div>
          
          {/* Notifications */}
          <button className="relative p-2.5 hover:bg-[#F5F5F5] rounded-xl transition-colors">
            <Bell className="w-5 h-5 text-[#424242]" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#FF9800] rounded-full"></span>
          </button>
          
          {/* Connect Button */}
          <Button className="bg-gradient-to-r from-[#1976D2] to-[#1565C0] hover:from-[#1565C0] hover:to-[#1976D2] text-white shadow-md hover:shadow-lg transition-all">
            <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
              />
            </svg>
            Connect Page
          </Button>
          
          {/* User Menu */}
          <button className="flex items-center gap-2 p-2 hover:bg-[#F5F5F5] rounded-xl transition-colors">
            <div className="w-9 h-9 bg-gradient-to-br from-[#1976D2] to-[#FF9800] rounded-full flex items-center justify-center text-white font-bold text-sm">
              U
            </div>
            <ChevronDown className="w-4 h-4 text-[#757575]" />
          </button>
        </div>
      </header>
    </>
  );
}