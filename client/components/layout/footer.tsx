import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/50 to-blue-100/30" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl" />
      
      {/* Main footer content */}
      <div className="relative backdrop-blur-xl bg-white/70 border-t border-white/50">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="relative w-12 h-12 p-2 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg shadow-blue-500/25">
                  <Image 
                    src="/logo.png" 
                    alt="Comment2Order Logo" 
                    width={32} 
                    height={32}
                    className="object-contain brightness-0 invert"
                  />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                  Comment2Order
                </span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                Turn Facebook Comments Into Orders Instantly. Automate your sales process with our powerful tool.
              </p>
              {/* Social Links */}
              <div className="flex gap-3">
                <a 
                  href="#" 
                  className="group relative p-3 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200/50 shadow-sm hover:shadow-lg hover:shadow-blue-500/10 hover:border-blue-300/50 transition-all duration-300"
                >
                  <svg className="w-5 h-5 text-gray-600 group-hover:text-blue-600 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a 
                  href="#" 
                  className="group relative p-3 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200/50 shadow-sm hover:shadow-lg hover:shadow-gray-500/10 hover:border-gray-300/50 transition-all duration-300"
                >
                  <svg className="w-5 h-5 text-gray-600 group-hover:text-gray-800 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
                <a 
                  href="#" 
                  className="group relative p-3 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200/50 shadow-sm hover:shadow-lg hover:shadow-sky-500/10 hover:border-sky-300/50 transition-all duration-300"
                >
                  <svg className="w-5 h-5 text-gray-600 group-hover:text-sky-500 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-6">
                Product
              </h3>
              <ul className="space-y-4">
                <li>
                  <Link 
                    href="/features" 
                    className="group flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-blue-500 transition-colors" />
                    <span className="text-sm">Features</span>
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/pricing" 
                    className="group flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-blue-500 transition-colors" />
                    <span className="text-sm">Pricing</span>
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/dashboard" 
                    className="group flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-blue-500 transition-colors" />
                    <span className="text-sm">Dashboard</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support Links */}
            <div>
              <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-6">
                Support
              </h3>
              <ul className="space-y-4">
                <li>
                  <Link 
                    href="/about" 
                    className="group flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-blue-500 transition-colors" />
                    <span className="text-sm">About Us</span>
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/about" 
                    className="group flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-blue-500 transition-colors" />
                    <span className="text-sm">FAQ</span>
                  </Link>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="group flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-blue-500 transition-colors" />
                    <span className="text-sm">Contact</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-6">
                Legal
              </h3>
              <ul className="space-y-4">
                <li>
                  <a 
                    href="#" 
                    className="group flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-blue-500 transition-colors" />
                    <span className="text-sm">Privacy Policy</span>
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="group flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-blue-500 transition-colors" />
                    <span className="text-sm">Terms of Service</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-blue-500/10 via-blue-400/5 to-orange-500/10 backdrop-blur-sm border border-white/50">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-1">Stay Updated</h4>
                <p className="text-sm text-gray-600">Get the latest updates and news directly to your inbox.</p>
              </div>
              <div className="flex gap-3 w-full md:w-auto">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 md:w-64 px-4 py-2.5 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200/50 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all"
                />
                <button className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm font-medium shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 hover:from-blue-600 hover:to-blue-700 transition-all duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-8 border-t border-gray-200/50">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-500">
                © {new Date().getFullYear()} Comment2Order. All rights reserved.
              </p>
              <div className="flex items-center gap-6">
                <a href="#" className="text-sm text-gray-500 hover:text-blue-600 transition-colors">
                  Privacy
                </a>
                <a href="#" className="text-sm text-gray-500 hover:text-blue-600 transition-colors">
                  Terms
                </a>
                <a href="#" className="text-sm text-gray-500 hover:text-blue-600 transition-colors">
                  Cookies
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
