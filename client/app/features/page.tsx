import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const features = [
  {
    title: "Auto Comment Tracking",
    description: "Automatically capture and organize all comments from your Facebook Live sessions in real-time. Never miss a customer order again.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#1976D2]">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    title: "Excel Export",
    description: "Export all your orders to Excel with a single click. Get structured data including customer name, items, quantities, and contact information.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#FF9800]">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M16 13H8" />
        <path d="M16 17H8" />
        <path d="M10 9H8" />
      </svg>
    ),
  },
  {
    title: "Auto Reply Templates",
    description: "Save time with automated responses. Create custom reply templates for common orders and send them instantly with a single click.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#1976D2]">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
  {
    title: "Multi-Page Support",
    description: "Manage multiple Facebook pages from one dashboard. Perfect for sellers who run multiple stores or brands.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#FF9800]">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="21" x2="9" y2="9" />
      </svg>
    ),
  },
  {
    title: "Bangla Language Support",
    description: "Full support for Bangla language comments. Understand and process orders written in Bangla without any issues.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#1976D2]">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    title: "Image Attachment Detection",
    description: "Automatically detect and save payment screenshots sent by customers. Keep all payment proofs organized in one place.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#FF9800]">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    ),
  },
];

const benefits = [
  {
    title: "Saves Time",
    description: "Stop manually copying orders from comments. Our automated system does it all for you in seconds.",
  },
  {
    title: "Affordable",
    description: "Starting from just 350 BDT/month. Much cheaper than hiring someone to manage orders manually.",
  },
  {
    title: "Easy to Use",
    description: "No technical knowledge required. Simply connect your Facebook page and start tracking orders instantly.",
  },
  {
    title: "Reliable",
    description: "99.9% uptime. Your orders are safe with us and accessible from anywhere, anytime.",
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F5]">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold text-[#424242] mb-6">
              Powerful Features for Local Sellers
            </h1>
            <p className="text-lg text-[#757575] max-w-2xl mx-auto">
              Everything you need to automate your Facebook Live sales and grow your business.
            </p>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 bg-[#F5F5F5]">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature) => (
                <Card key={feature.title} className="bg-white border-0 shadow-md">
                  <CardHeader>
                    <div className="mb-4">{feature.icon}</div>
                    <CardTitle className="text-[#424242]">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-[#757575] text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-[#424242] mb-12">
              Why Local Sellers Love Comment2Order
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="text-center">
                  <h3 className="text-xl font-semibold text-[#424242] mb-2">{benefit.title}</h3>
                  <p className="text-[#757575]">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Placeholder */}
        <section className="py-20 bg-[#F5F5F5]">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-[#424242] mb-12">
              Trusted by Thousands of Sellers
            </h2>
            <div className="bg-white rounded-xl p-8 max-w-4xl mx-auto shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#1976D2] mb-2">5,000+</div>
                  <p className="text-[#757575]">Active Users</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#FF9800] mb-2">100,000+</div>
                  <p className="text-[#757575]">Orders Processed</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#1976D2] mb-2">50,000+</div>
                  <p className="text-[#757575]">Facebook Live Sessions</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-[#424242] mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-[#757575] mb-8 max-w-2xl mx-auto">
              Join thousands of sellers who are already using Comment2Order to grow their business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/register">
                <Button className="bg-[#FF9800] hover:bg-[#F57C00] text-white text-lg px-8 py-6">
                  Start Free Trial
                </Button>
              </Link>
              <Link href="/pricing">
                <Button variant="outline" className="border-[#1976D2] text-[#1976D2] hover:bg-[#1976D2] hover:text-white text-lg px-8 py-6">
                  View Pricing
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
