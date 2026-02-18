import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ArrowRight, CheckCircle, Zap, FileSpreadsheet, MessageCircle, Layers } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F5]">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-28 bg-gradient-to-br from-white via-[#F5F5F5] to-white overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-20 left-10 w-72 h-72 bg-[#1976D2]/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FF9800]/10 rounded-full blur-3xl"></div>
          </div>
          
          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-[#1976D2]/10 px-4 py-2 rounded-full mb-6">
                <Zap className="w-4 h-4 text-[#1976D2]" />
                <span className="text-sm font-medium text-[#1976D2]">Turn Comments Into Orders</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#424242] mb-6 leading-tight">
                Turn Facebook Comments
                <span className="block text-[#1976D2]">Into Orders Instantly</span>
              </h1>
              <p className="text-lg md:text-xl text-[#757575] mb-8 max-w-2xl mx-auto leading-relaxed">
                Automate your Facebook Live orders, export to Excel, and reply to customers instantly. 
                Save time and grow your business with Comment2Order.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/auth/register">
                  <Button className="w-full sm:w-auto bg-[#FF9800] hover:bg-[#F57C00] text-white text-lg px-8 py-6 h-auto shadow-lg hover:shadow-xl transition-all">
                    <span>Start Free Trial</span>
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/features">
                  <Button variant="outline" className="w-full sm:w-auto border-2 border-[#1976D2] text-[#1976D2] hover:bg-[#1976D2] hover:text-white text-lg px-8 py-6 h-auto transition-all">
                    Learn More
                  </Button>
                </Link>
              </div>
              
              <p className="mt-4 text-sm text-[#757575]">
                ✨ No credit card required • 7-day free trial
              </p>
            </div>
            
            {/* Hero Image Placeholder */}
            <div className="mt-16 max-w-5xl mx-auto">
              <div className="bg-white rounded-2xl shadow-2xl p-2 lg:p-4">
                <div className="bg-gradient-to-br from-[#F5F5F5] to-white rounded-xl min-h-[350px] lg:min-h-[400px] flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-full max-w-lg">
                      {/* Dashboard Preview */}
                      <div className="bg-white rounded-lg shadow-lg p-6 m-4">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <div className="relative w-8 h-8">
                              <Image src="/logo.png" alt="Logo" width={32} height={32} className="object-contain" />
                            </div>
                            <span className="font-semibold text-[#424242]">Dashboard</span>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="h-3 bg-[#F5F5F5] rounded w-3/4"></div>
                          <div className="h-3 bg-[#F5F5F5] rounded w-1/2"></div>
                          <div className="grid grid-cols-4 gap-2 mt-4">
                            <div className="h-16 bg-[#1976D2]/10 rounded-lg"></div>
                            <div className="h-16 bg-[#FF9800]/10 rounded-lg"></div>
                            <div className="h-16 bg-[#1976D2]/10 rounded-lg"></div>
                            <div className="h-16 bg-[#FF9800]/10 rounded-lg"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-[#424242] mb-4">
                Powerful Features
              </h2>
              <p className="text-lg text-[#757575] max-w-2xl mx-auto">
                Everything you need to automate your Facebook Live sales and grow your business
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {/* Feature 1 */}
              <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <CardHeader className="pb-2">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#1976D2] to-[#1565C0] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <MessageCircle className="w-7 h-7 text-white" />
                  </div>
                  <CardTitle className="text-[#424242] text-lg">Auto Comment Tracking</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-[#757575] text-base">
                    Automatically track comments during your Facebook Live sessions in real-time.
                  </CardDescription>
                </CardContent>
              </Card>

              {/* Feature 2 */}
              <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <CardHeader className="pb-2">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#FF9800] to-[#F57C00] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <FileSpreadsheet className="w-7 h-7 text-white" />
                  </div>
                  <CardTitle className="text-[#424242] text-lg">Excel Export</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-[#757575] text-base">
                    Export orders in structured Excel format instantly with all customer details.
                  </CardDescription>
                </CardContent>
              </Card>

              {/* Feature 3 */}
              <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <CardHeader className="pb-2">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#1976D2] to-[#1565C0] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Zap className="w-7 h-7 text-white" />
                  </div>
                  <CardTitle className="text-[#424242] text-lg">Auto Reply</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-[#757575] text-base">
                    Send automated responses to comments with customizable message templates.
                  </CardDescription>
                </CardContent>
              </Card>

              {/* Feature 4 */}
              <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <CardHeader className="pb-2">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#FF9800] to-[#F57C00] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Layers className="w-7 h-7 text-white" />
                  </div>
                  <CardTitle className="text-[#424242] text-lg">Multi-Page Support</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-[#757575] text-base">
                    Manage multiple Facebook pages from a single dashboard effortlessly.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-[#1976D2]">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">5,000+</div>
                <div className="text-[#1976D2]/80">Active Users</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">100,000+</div>
                <div className="text-[#1976D2]/80">Orders Processed</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">50,000+</div>
                <div className="text-[#1976D2]/80">Live Sessions</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">99.9%</div>
                <div className="text-[#1976D2]/80">Uptime</div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 lg:py-28 bg-[#F5F5F5]">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-[#424242] mb-4">
                Why Local Sellers Love Us
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                { title: "Saves Time", desc: "Stop manually copying orders. Our automated system does it all in seconds." },
                { title: "Affordable", desc: "Starting from just 350 BDT/month. Much cheaper than hiring someone." },
                { title: "Easy to Use", desc: "No technical knowledge required. Connect and start in minutes." },
                { title: "Bangla Support", desc: "Full support for Bangla language comments." },
                { title: "Image Detection", desc: "Automatically detect payment screenshots from customers." },
                { title: "Reliable", desc: "99.9% uptime. Your orders are safe with us 24/7." }
              ].map((item) => (
                <div key={item.title} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                  <CheckCircle className="w-8 h-8 text-[#1976D2] mb-4" />
                  <h3 className="text-lg font-semibold text-[#424242] mb-2">{item.title}</h3>
                  <p className="text-[#757575]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#424242] mb-6">
              Ready to Automate Your Orders?
            </h2>
            <p className="text-lg text-[#757575] mb-8 max-w-2xl mx-auto">
              Join thousands of sellers who are already using Comment2Order to streamline their Facebook Live sales.
            </p>
            <Link href="/auth/register">
              <Button className="bg-[#FF9800] hover:bg-[#F57C00] text-white text-lg px-10 py-7 h-auto shadow-lg hover:shadow-xl transition-all">
                <span>Get Started for Free</span>
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <p className="mt-4 text-sm text-[#757575]">
              No credit card required • Cancel anytime
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
