"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F5F5F5] via-white to-[#F5F5F5] p-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1976D2]/10 rounded-full blur-3xl animate-pulse-glow"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#FF9800]/10 rounded-full blur-3xl animate-pulse-glow delay-300"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-[#1976D2]/5 to-[#FF9800]/5 rounded-full blur-3xl animate-rotate-slow"></div>
        
        {/* Floating Particles */}
        <div className="absolute top-32 left-20 w-3 h-3 bg-[#1976D2] rounded-full animate-float opacity-40"></div>
        <div className="absolute top-48 right-32 w-2 h-2 bg-[#FF9800] rounded-full animate-float-delayed opacity-40"></div>
        <div className="absolute bottom-32 left-1/3 w-4 h-4 bg-[#1976D2]/30 rounded-full animate-float opacity-30"></div>
        <div className="absolute bottom-48 right-1/4 w-2 h-2 bg-[#FF9800]/50 rounded-full animate-float-delayed opacity-30"></div>
      </div>
      
      {/* Login Card */}
      <div className="w-full max-w-md relative z-10 animate-scale-in">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 group">
            <div className="relative w-14 h-14 bg-gradient-to-br from-[#1976D2] to-[#1565C0] rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <Image 
                src="/logo.png" 
                alt="Comment2Order" 
                width={32} 
                height={32}
                className="object-contain brightness-0 invert"
              />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-[#1976D2] to-[#424242] bg-clip-text text-transparent">
              Comment2Order
            </span>
          </Link>
        </div>
        
        {/* Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/50">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-[#424242]">
                Email
              </label>
              <Input 
                id="email" 
                type="email" 
                placeholder="your@email.com" 
                className="border-[#e0e0e0] h-12 rounded-xl bg-white/50 focus:bg-white focus:border-[#1976D2] focus:ring-[#1976D2]/20 transition-all"
              />
            </div>
            
            {/* Password */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-medium text-[#424242]">
                  Password
                </label>
                <Link 
                  href="/auth/forgot-password" 
                  className="text-xs text-[#1976D2] hover:text-[#1565C0] transition-colors"
                >
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <Input 
                  id="password" 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Enter password" 
                  className="border-[#e0e0e0] h-12 pr-12 rounded-xl bg-white/50 focus:bg-white focus:border-[#1976D2] focus:ring-[#1976D2]/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#757575] hover:text-[#1976D2] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
            
            {/* Submit */}
            <Button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#1976D2] to-[#1565C0] hover:from-[#1565C0] hover:to-[#1976D2] text-white h-12 font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {isLoading ? (
                  <>
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            </Button>
          </form>
          
          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#e0e0e0]/50" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-3 text-xs text-[#757575]">or</span>
            </div>
          </div>
          
          {/* Facebook */}
          <Button 
            type="button"
            variant="outline" 
            className="w-full border-[#1877F2] text-[#1877F2] hover:bg-[#1877F2] hover:text-white h-12 rounded-xl transition-all duration-300"
          >
            <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
              />
            </svg>
            Continue with Facebook
          </Button>
          
          {/* Sign Up */}
          <p className="text-center text-sm text-[#757575] mt-6">
            New here?{" "}
            <Link 
              href="/auth/register" 
              className="text-[#1976D2] hover:text-[#1565C0] font-medium transition-colors"
            >
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
