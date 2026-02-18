"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle, FileSpreadsheet, Zap, Layers, ArrowRight, CheckCircle } from "lucide-react";

const features = [
  {
    icon: MessageCircle,
    title: "Auto Comment Tracking",
    description: "Automatically track comments during your Facebook Live sessions in real-time.",
    gradient: "from-[#1976D2] to-[#1565C0]",
    highlights: ["Real-time sync", "Smart filtering", "Keyword detection"],
  },
  {
    icon: FileSpreadsheet,
    title: "Excel Export",
    description: "Export orders in structured Excel format instantly with all customer details.",
    gradient: "from-[#FF9800] to-[#F57C00]",
    highlights: ["One-click export", "Custom templates", "Auto formatting"],
  },
  {
    icon: Zap,
    title: "Auto Reply",
    description: "Send automated responses to comments with customizable message templates.",
    gradient: "from-[#1976D2] to-[#1565C0]",
    highlights: ["Custom templates", "Bangla support", "Instant delivery"],
  },
  {
    icon: Layers,
    title: "Multi-Page Support",
    description: "Manage multiple Facebook pages from a single dashboard effortlessly.",
    gradient: "from-[#FF9800] to-[#F57C00]",
    highlights: ["Unlimited pages", "Easy switching", "Unified analytics"],
  },
];

export function FeaturesSection() {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-white to-[#F5F5F5] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#1976D2]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#FF9800]/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-[#1976D2]/10 px-4 py-2 rounded-full mb-6 animate-fade-in-down">
            <Zap className="w-4 h-4 text-[#1976D2]" />
            <span className="text-sm font-medium text-[#1976D2]">Powerful Features</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#424242] mb-6 animate-fade-in-up">
            Everything You Need to
            <span className="block bg-gradient-to-r from-[#1976D2] to-[#FF9800] bg-clip-text text-transparent">
              Automate Your Sales
            </span>
          </h2>
          <p className="text-lg text-[#757575] max-w-2xl mx-auto animate-fade-in-up delay-200">
            Powerful tools designed to save time and boost your Facebook Live sales performance
          </p>
        </div>
        
        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={feature.title} 
              className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-500 group hover-lift animate-fade-in-up"
              style={{ animationDelay: `${index * 100 + 300}ms` }}
            >
              <CardHeader className="pb-4">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-[#424242] text-xl font-bold group-hover:text-[#1976D2] transition-colors">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-[#757575] text-base mb-4 leading-relaxed">
                  {feature.description}
                </CardDescription>
                
                {/* Feature Highlights */}
                <div className="space-y-2">
                  {feature.highlights.map((highlight) => (
                    <div key={highlight} className="flex items-center gap-2 text-sm text-[#757575]">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
                
                {/* Learn More Link */}
                <div className="mt-6 pt-4 border-t border-[#e0e0e0]/50">
                  <a href="/features" className="inline-flex items-center gap-1 text-sm font-medium text-[#1976D2] group/link">
                    Learn more
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Bottom CTA */}
        <div className="mt-16 text-center animate-fade-in-up delay-700">
          <a 
            href="/features" 
            className="inline-flex items-center gap-2 text-[#1976D2] font-medium hover:text-[#1565C0] transition-colors group"
          >
            View all features
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}