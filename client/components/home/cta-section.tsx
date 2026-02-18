"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, CheckCircle, Zap } from "lucide-react";

const benefits = [
  "No credit card required",
  "7-day free trial",
  "Cancel anytime",
  "Full feature access",
];

export function CTASection() {
  return (
    <section className="relative py-24 lg:py-32 bg-gradient-to-br from-white via-[#F5F5F5] to-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1976D2]/10 rounded-full blur-3xl animate-pulse-glow"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#FF9800]/10 rounded-full blur-3xl animate-pulse-glow delay-300"></div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-4 h-4 bg-[#1976D2] rounded-full animate-float opacity-40"></div>
        <div className="absolute bottom-20 right-10 w-3 h-3 bg-[#FF9800] rounded-full animate-float-delayed opacity-40"></div>
        <div className="absolute top-1/2 right-20 w-2 h-2 bg-[#1976D2] rounded-full animate-float opacity-30"></div>
      </div>
      
      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto">
          {/* Main CTA Card */}
          <div className="relative bg-white rounded-3xl shadow-2xl p-10 lg:p-16 border border-[#e0e0e0]/50 overflow-hidden animate-scale-in">
            {/* Decorative Gradient */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#1976D2] via-[#FF9800] to-[#1976D2]"></div>
            
            {/* Content */}
            <div className="text-center relative z-10">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FF9800]/10 to-[#1976D2]/10 px-5 py-2.5 rounded-full mb-8 animate-fade-in-down">
                <Zap className="w-4 h-4 text-[#FF9800]" />
                <span className="text-sm font-medium bg-gradient-to-r from-[#FF9800] to-[#1976D2] bg-clip-text text-transparent">
                  Start Your Journey
                </span>
                <Sparkles className="w-4 h-4 text-[#1976D2]" />
              </div>
              
              {/* Heading */}
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#424242] mb-6 animate-fade-in-up">
                Ready to Automate
                <span className="block bg-gradient-to-r from-[#1976D2] to-[#FF9800] bg-clip-text text-transparent">
                  Your Orders?
                </span>
              </h2>
              
              {/* Description */}
              <p className="text-lg text-[#757575] mb-8 max-w-xl mx-auto leading-relaxed animate-fade-in-up delay-200">
                Join thousands of sellers who are already using Comment2Order to streamline their Facebook Live sales and grow their business.
              </p>
              
              {/* Benefits List */}
              <div className="flex flex-wrap justify-center gap-4 mb-10 animate-fade-in-up delay-300">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2 bg-[#F5F5F5] px-4 py-2 rounded-full">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-[#424242]">{benefit}</span>
                  </div>
                ))}
              </div>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-400">
                <Link href="/auth/register">
                  <Button 
                    className="w-full sm:w-auto bg-gradient-to-r from-[#FF9800] to-[#F57C00] hover:from-[#F57C00] hover:to-[#E65100] text-white text-lg px-12 py-7 h-auto shadow-xl hover:shadow-2xl transition-all duration-300 group relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center">
                      Get Started for Free
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button 
                    variant="outline" 
                    className="w-full sm:w-auto border-2 border-[#1976D2]/30 text-[#1976D2] hover:bg-[#1976D2] hover:text-white hover:border-[#1976D2] text-lg px-10 py-7 h-auto transition-all duration-300"
                  >
                    View Pricing
                  </Button>
                </Link>
              </div>
              
              {/* Trust Indicators */}
              <div className="mt-10 pt-8 border-t border-[#e0e0e0]/50 animate-fade-in-up delay-500">
                <div className="flex flex-wrap justify-center items-center gap-8">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {[1, 2, 3, 4].map((i) => (
                        <div 
                          key={i} 
                          className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1976D2] to-[#FF9800] border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                        >
                          {String.fromCharCode(64 + i)}
                        </div>
                      ))}
                    </div>
                    <span className="text-sm text-[#757575]">
                      <span className="font-bold text-[#424242]">5,000+</span> sellers joined
                    </span>
                  </div>
                  <div className="w-px h-6 bg-[#e0e0e0] hidden sm:block"></div>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <svg key={i} className="w-5 h-5 text-[#FF9800]" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm text-[#757575]">
                      <span className="font-bold text-[#424242]">4.9/5</span> rating
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Shimmer Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer pointer-events-none"></div>
          </div>
        </div>
      </div>
    </section>
  );
}