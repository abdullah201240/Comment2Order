"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Play, Sparkles, MessageCircle, ShoppingCart, BarChart3 } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative py-20 lg:py-32 bg-gradient-to-br from-white via-[#F5F5F5] to-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#1976D2]/20 rounded-full blur-3xl animate-pulse-glow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FF9800]/20 rounded-full blur-3xl animate-pulse-glow delay-300"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-[#1976D2]/5 to-[#FF9800]/5 rounded-full blur-3xl animate-rotate-slow"></div>
        
        {/* Floating Particles */}
        <div className="absolute top-32 left-1/4 w-3 h-3 bg-[#1976D2] rounded-full animate-float opacity-60"></div>
        <div className="absolute top-48 right-1/4 w-2 h-2 bg-[#FF9800] rounded-full animate-float-delayed opacity-60"></div>
        <div className="absolute bottom-32 left-1/3 w-4 h-4 bg-[#1976D2]/40 rounded-full animate-float opacity-40"></div>
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-[#FF9800]/60 rounded-full animate-float-delayed opacity-50"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(25,118,210,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(25,118,210,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
      </div>
      
      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#1976D2]/10 to-[#FF9800]/10 px-5 py-2.5 rounded-full mb-8 animate-fade-in-down border border-[#1976D2]/20">
            <Sparkles className="w-4 h-4 text-[#FF9800]" />
            <span className="text-sm font-medium bg-gradient-to-r from-[#1976D2] to-[#FF9800] bg-clip-text text-transparent">
              Turn Comments Into Orders
            </span>
            <Zap className="w-4 h-4 text-[#1976D2]" />
          </div>
          
          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-[#424242] mb-8 leading-tight animate-fade-in-up">
            Turn Facebook Comments
            <span className="block mt-2 bg-gradient-to-r from-[#1976D2] via-[#1565C0] to-[#1976D2] bg-clip-text text-transparent animate-gradient">
              Into Orders Instantly
            </span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-lg md:text-xl text-[#757575] mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-200">
            Automate your Facebook Live orders, export to Excel, and reply to customers instantly. 
            Save time and grow your business with 
            <span className="font-semibold text-[#1976D2]"> Comment2Order</span>.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
            <Link href="/auth/register">
              <Button 
                className="w-full sm:w-auto bg-gradient-to-r from-[#FF9800] to-[#F57C00] hover:from-[#F57C00] hover:to-[#E65100] text-white text-lg px-10 py-7 h-auto shadow-xl hover:shadow-2xl transition-all duration-300 group relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              </Button>
            </Link>
            <Link href="/features">
              <Button 
                variant="outline" 
                className="w-full sm:w-auto border-2 border-[#1976D2]/30 text-[#1976D2] hover:bg-[#1976D2] hover:text-white hover:border-[#1976D2] text-lg px-10 py-7 h-auto transition-all duration-300 group"
              >
                <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                See How It Works
              </Button>
            </Link>
          </div>
          
          {/* Trust Badge */}
          <div className="mt-8 flex items-center justify-center gap-6 animate-fade-in-up delay-400">
            <div className="flex items-center gap-2 text-sm text-[#757575]">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              No credit card required
            </div>
            <div className="w-px h-4 bg-[#e0e0e0]"></div>
            <div className="flex items-center gap-2 text-sm text-[#757575]">
              <span className="text-[#FF9800]">7-day</span> free trial
            </div>
            <div className="w-px h-4 bg-[#e0e0e0]"></div>
            <div className="flex items-center gap-2 text-sm text-[#757575]">
              <span className="text-[#1976D2]">5,000+</span> active users
            </div>
          </div>
        </div>
        
        {/* Hero Dashboard Preview */}
        <div className="mt-20 max-w-6xl mx-auto animate-scale-in delay-500">
          <div className="relative">
            {/* Decorative Elements */}
            <div className="absolute -top-6 -left-6 w-12 h-12 bg-[#1976D2] rounded-xl flex items-center justify-center shadow-lg animate-bounce-subtle">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <div className="absolute -top-4 -right-4 w-10 h-10 bg-[#FF9800] rounded-lg flex items-center justify-center shadow-lg animate-bounce-subtle delay-200">
              <ShoppingCart className="w-5 h-5 text-white" />
            </div>
            <div className="absolute -bottom-4 right-1/4 w-10 h-10 bg-gradient-to-br from-[#1976D2] to-[#1565C0] rounded-lg flex items-center justify-center shadow-lg animate-bounce-subtle delay-400">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            
            {/* Main Dashboard Card */}
            <div className="bg-white rounded-3xl shadow-2xl p-3 lg:p-4 border border-[#e0e0e0]/50 hover-lift">
              <div className="bg-gradient-to-br from-[#F5F5F5] via-white to-[#F5F5F5] rounded-2xl min-h-[400px] lg:min-h-[500px] flex items-center justify-center relative overflow-hidden">
                {/* Dashboard Content */}
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <div className="relative w-full max-w-2xl">
                    {/* Dashboard Preview */}
                    <div className="bg-white rounded-2xl shadow-xl p-8 border border-[#e0e0e0]/30">
                      {/* Header */}
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                          <div className="relative w-10 h-10 bg-gradient-to-br from-[#1976D2] to-[#1565C0] rounded-xl flex items-center justify-center">
                            <Image src="/logo.png" alt="Logo" width={24} height={24} className="object-contain brightness-0 invert" />
                          </div>
                          <div>
                            <span className="font-bold text-[#424242] text-lg">Comment2Order</span>
                            <p className="text-xs text-[#757575]">Dashboard</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                          <span className="text-sm text-[#757575]">Live</span>
                        </div>
                      </div>
                      
                      {/* Stats Grid */}
                      <div className="grid grid-cols-4 gap-4 mb-6">
                        {[
                          { label: "Orders", value: "1,234", color: "bg-[#1976D2]/10 text-[#1976D2]" },
                          { label: "Revenue", value: "45K", color: "bg-[#FF9800]/10 text-[#FF9800]" },
                          { label: "Comments", value: "8,567", color: "bg-[#1976D2]/10 text-[#1976D2]" },
                          { label: "Customers", value: "892", color: "bg-[#FF9800]/10 text-[#FF9800]" },
                        ].map((stat, i) => (
                          <div key={i} className={`${stat.color} rounded-xl p-4 text-center`}>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <div className="text-xs opacity-70">{stat.label}</div>
                          </div>
                        ))}
                      </div>
                      
                      {/* Recent Orders */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium text-[#424242]">Recent Orders</span>
                          <span className="text-[#1976D2] text-xs">View all</span>
                        </div>
                        {[
                          { name: "Rahman Ahmed", item: "Product A", status: "Confirmed" },
                          { name: "Fatima Khatun", item: "Product B", status: "Pending" },
                          { name: "Karim Uddin", item: "Product C", status: "Shipped" },
                        ].map((order, i) => (
                          <div key={i} className="flex items-center justify-between p-3 bg-[#F5F5F5] rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-gradient-to-br from-[#1976D2] to-[#FF9800] rounded-full flex items-center justify-center text-white text-xs font-bold">
                                {order.name[0]}
                              </div>
                              <div>
                                <p className="text-sm font-medium text-[#424242]">{order.name}</p>
                                <p className="text-xs text-[#757575]">{order.item}</p>
                              </div>
                            </div>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              order.status === "Confirmed" ? "bg-green-100 text-green-700" :
                              order.status === "Pending" ? "bg-yellow-100 text-yellow-700" :
                              "bg-blue-100 text-blue-700"
                            }`}>
                              {order.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Shimmer Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer pointer-events-none"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}