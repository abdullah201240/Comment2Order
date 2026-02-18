import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative w-10 h-10">
              <Image 
                src="/logo.png" 
                alt="Comment2Order Logo" 
                width={40} 
                height={40}
                className="object-contain"
              />
            </div>
            <span className="text-xl font-bold text-[#424242] hidden sm:block">Comment2Order</span>
          </Link>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/features" className="text-sm font-medium text-[#424242] hover:text-[#1976D2] transition-colors">
            Features
          </Link>
          <Link href="/pricing" className="text-sm font-medium text-[#424242] hover:text-[#1976D2] transition-colors">
            Pricing
          </Link>
          <Link href="/dashboard" className="text-sm font-medium text-[#424242] hover:text-[#1976D2] transition-colors">
            Dashboard
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/auth/login">
            <Button variant="ghost" className="text-[#424242] hover:text-[#1976D2] hover:bg-[#F5F5F5]">
              Login
            </Button>
          </Link>
          <Link href="/auth/register">
            <Button className="bg-[#FF9800] hover:bg-[#F57C00] text-white font-medium px-5">
              Start Free Trial
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
