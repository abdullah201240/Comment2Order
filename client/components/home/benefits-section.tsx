"use client";

import { CheckCircle, Clock, DollarSign, Globe, Image, Shield, Sparkles } from "lucide-react";

const benefits = [
  { 
    title: "Saves Time", 
    desc: "Stop manually copying orders. Our automated system does it all in seconds.", 
    icon: Clock,
    color: "text-[#1976D2]",
    bgColor: "bg-[#1976D2]/10"
  },
  { 
    title: "Affordable", 
    desc: "Starting from just 350 BDT/month. Much cheaper than hiring someone.", 
    icon: DollarSign,
    color: "text-[#FF9800]",
    bgColor: "bg-[#FF9800]/10"
  },
  { 
    title: "Easy to Use", 
    desc: "No technical knowledge required. Connect and start in minutes.", 
    icon: Globe,
    color: "text-[#1976D2]",
    bgColor: "bg-[#1976D2]/10"
  },
  { 
    title: "Bangla Support", 
    desc: "Full support for Bangla language comments and messages.", 
    icon: Sparkles,
    color: "text-[#FF9800]",
    bgColor: "bg-[#FF9800]/10"
  },
  { 
    title: "Image Detection", 
    desc: "Automatically detect payment screenshots from customers.", 
    icon: Image,
    color: "text-[#1976D2]",
    bgColor: "bg-[#1976D2]/10"
  },
  { 
    title: "Reliable", 
    desc: "99.9% uptime. Your orders are safe with us 24/7.", 
    icon: Shield,
    color: "text-[#FF9800]",
    bgColor: "bg-[#FF9800]/10"
  },
];

export function BenefitsSection() {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-[#F5F5F5] to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#1976D2]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-[#FF9800]/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#FF9800]/10 px-4 py-2 rounded-full mb-6 animate-fade-in-down">
            <Sparkles className="w-4 h-4 text-[#FF9800]" />
            <span className="text-sm font-medium text-[#FF9800]">Why Choose Us</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#424242] mb-6 animate-fade-in-up">
            Why Local Sellers
            <span className="block bg-gradient-to-r from-[#FF9800] to-[#1976D2] bg-clip-text text-transparent">
              Love Us
            </span>
          </h2>
          <p className="text-lg text-[#757575] max-w-2xl mx-auto animate-fade-in-up delay-200">
            Built specifically for Bangladeshi sellers to automate and grow their business
          </p>
        </div>
        
        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {benefits.map((item, index) => (
            <div 
              key={item.title} 
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-[#e0e0e0]/50 hover-lift animate-fade-in-up"
              style={{ animationDelay: `${index * 100 + 300}ms` }}
            >
              <div className={`w-14 h-14 rounded-xl ${item.bgColor} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className={`w-7 h-7 ${item.color}`} />
              </div>
              <h3 className="text-xl font-bold text-[#424242] mb-3 group-hover:text-[#1976D2] transition-colors">
                {item.title}
              </h3>
              <p className="text-[#757575] leading-relaxed">{item.desc}</p>
              
              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-2xl">
                <div className={`absolute -top-10 -right-10 w-20 h-20 ${item.bgColor} rotate-45 group-hover:scale-150 transition-transform duration-300`}></div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Bottom Stats */}
        <div className="mt-20 text-center animate-fade-in-up delay-800">
          <div className="inline-flex items-center gap-8 bg-white rounded-2xl shadow-lg px-8 py-6 border border-[#e0e0e0]/50">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-[#424242]">98%</div>
                <div className="text-sm text-[#757575]">Customer Satisfaction</div>
              </div>
            </div>
            <div className="w-px h-12 bg-[#e0e0e0]"></div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#1976D2]/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-[#1976D2]" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-[#424242]">10x</div>
                <div className="text-sm text-[#757575]">Faster Order Processing</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}