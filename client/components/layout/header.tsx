'use client';
import { useState, useEffect, useRef } from "react";
import { cn } from "@/utils/cn";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Dashboard", href: "#dashboard" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState<string | null>(null);
  const [ripple, setRipple] = useState<{ x: number; y: number; id: number } | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleRipple = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setRipple({ x: e.clientX - rect.left, y: e.clientY - rect.top, id: Date.now() });
    setTimeout(() => setRipple(null), 600);
  };

  return (
    <>
      {/* Animated background gradient bar */}
      <div className="fixed top-0 left-0 w-full h-0.5 z-[60]" style={{
        background: "linear-gradient(90deg, #1976D2, #FF9800, #E91E63, #1976D2)",
        backgroundSize: "300% 100%",
        animation: "gradientSlide 4s linear infinite",
      }} />

      <header
        className={cn(
          "fixed top-0.5 left-0 right-0 z-50 transition-all duration-500 ease-out",
          scrolled
            ? "bg-white/80 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] border-b border-white/40"
            : "bg-white/40 backdrop-blur-md border-b border-white/20"
        )}
      >
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* Logo */}
          <a href="/" className="flex items-center gap-3 group select-none">
            <div className="relative w-10 h-10 flex-shrink-0">
              {/* Animated logo ring */}
              <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#1976D2] to-[#FF9800] opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-110 transition-all duration-500 blur-md" />
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#1976D2] to-[#42A5F5] flex items-center justify-center shadow-lg group-hover:shadow-[#1976D2]/40 group-hover:scale-105 transition-all duration-300 overflow-hidden">
                {/* Shimmer effect */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <svg className="w-6 h-6 text-white relative z-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  <path d="M8 9h8M8 13h5" />
                </svg>
              </div>
            </div>
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-[1.1rem] font-extrabold tracking-tight text-[#212121] group-hover:text-[#1976D2] transition-colors duration-300">
                Comment<span className="text-[#FF9800]">2</span>Order
              </span>
              <span className="text-[10px] font-medium text-gray-400 tracking-widest uppercase group-hover:tracking-[0.2em] transition-all duration-300">
                Social Commerce
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onMouseEnter={() => setActiveLink(link.label)}
                onMouseLeave={() => setActiveLink(null)}
                className="relative px-4 py-2 text-sm font-semibold text-[#424242] hover:text-[#1976D2] transition-colors duration-200 group"
              >
                {/* Pill highlight */}
                <span className={cn(
                  "absolute inset-0 rounded-full bg-[#1976D2]/8 scale-75 opacity-0 transition-all duration-300",
                  activeLink === link.label && "scale-100 opacity-100"
                )} />
                <span className="relative">{link.label}</span>
                {/* Animated underline */}
                <span className={cn(
                  "absolute bottom-0.5 left-4 right-4 h-0.5 rounded-full bg-gradient-to-r from-[#1976D2] to-[#FF9800] origin-left transition-transform duration-300",
                  activeLink === link.label ? "scale-x-100" : "scale-x-0"
                )} />
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-2">
            {/* Login Button */}
            <a href="#login">
              <button className="relative px-5 py-2 text-sm font-semibold text-[#424242] rounded-full border border-gray-200 hover:border-[#1976D2] hover:text-[#1976D2] hover:bg-[#1976D2]/5 transition-all duration-300 group overflow-hidden">
                <span className="absolute inset-0 bg-gradient-to-r from-[#1976D2]/0 via-[#1976D2]/5 to-[#1976D2]/0 opacity-0 group-hover:opacity-100 translate-x-[-100%] group-hover:translate-x-[100%] transition-all duration-700" />
                <span className="relative flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:rotate-12 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Login
                </span>
              </button>
            </a>

            {/* Start Free Trial - Animated CTA */}
            <a href="#register">
              <button
                onClick={handleRipple}
                className="relative px-5 py-2 text-sm font-bold text-white rounded-full overflow-hidden shadow-lg hover:shadow-[#FF9800]/40 hover:scale-105 active:scale-95 transition-all duration-300"
                style={{ background: "linear-gradient(135deg, #FF9800 0%, #F57C00 100%)" }}
              >
                {/* Animated shine sweep */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700 pointer-events-none" />
                {/* Pulse ring */}
                <span className="absolute inset-0 rounded-full border-2 border-[#FF9800]/50 scale-100 animate-ping opacity-0 hover:opacity-100" />
                {/* Ripple */}
                {ripple && (
                  <span
                    key={ripple.id}
                    className="absolute rounded-full bg-white/30 animate-ripple pointer-events-none"
                    style={{ left: ripple.x - 30, top: ripple.y - 30, width: 60, height: 60 }}
                  />
                )}
                <span className="relative flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Start Free Trial
                </span>
              </button>
            </a>
          </div>

          {/* Mobile Hamburger */}
          <div ref={menuRef} className="md:hidden flex items-center">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
              aria-label="Toggle menu"
            >
              <span className={cn("block w-5 h-0.5 bg-[#424242] rounded-full transition-all duration-300 origin-center", menuOpen && "rotate-45 translate-y-2")} />
              <span className={cn("block w-5 h-0.5 bg-[#424242] rounded-full transition-all duration-300", menuOpen && "opacity-0 scale-x-0")} />
              <span className={cn("block w-5 h-0.5 bg-[#424242] rounded-full transition-all duration-300 origin-center", menuOpen && "-rotate-45 -translate-y-2")} />
            </button>

            {/* Mobile Dropdown */}
            <div className={cn(
              "absolute top-[68px] left-3 right-3 rounded-2xl shadow-2xl border border-white/60 overflow-hidden transition-all duration-400 origin-top",
              menuOpen
                ? "opacity-100 scale-y-100 translate-y-0 pointer-events-auto"
                : "opacity-0 scale-y-90 -translate-y-4 pointer-events-none"
            )}
              style={{ background: "rgba(255,255,255,0.92)", backdropFilter: "blur(24px)" }}
            >
              <div className="flex flex-col p-3 gap-1">
                {NAV_LINKS.map((link, i) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-[#424242] hover:text-[#1976D2] hover:bg-[#1976D2]/8 transition-all duration-200"
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-br from-[#1976D2] to-[#FF9800]" />
                    {link.label}
                  </a>
                ))}
                <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent my-1" />
                <a href="#login" onClick={() => setMenuOpen(false)}>
                  <button className="w-full px-4 py-2.5 text-sm font-semibold text-[#424242] rounded-xl border border-gray-200 hover:border-[#1976D2] hover:text-[#1976D2] hover:bg-[#1976D2]/5 transition-all duration-200">
                    Login
                  </button>
                </a>
                <a href="#register" onClick={() => setMenuOpen(false)}>
                  <button className="w-full px-4 py-2.5 text-sm font-bold text-white rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
                    style={{ background: "linear-gradient(135deg, #FF9800, #F57C00)" }}>
                    Start Free Trial ⚡
                  </button>
                </a>
              </div>
            </div>
          </div>

        </div>
      </header>

      <style>{`
        @keyframes gradientSlide {
          0% { background-position: 0% 50%; }
          100% { background-position: 300% 50%; }
        }
        @keyframes ripple {
          0% { transform: scale(0); opacity: 1; }
          100% { transform: scale(6); opacity: 0; }
        }
        .animate-ripple {
          animation: ripple 0.6s ease-out forwards;
        }
      `}</style>
    </>
  );
}
