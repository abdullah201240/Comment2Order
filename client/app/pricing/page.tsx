import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const plans = [
  {
    name: "Basic",
    price: "350",
    period: "month",
    description: "Perfect for small sellers just starting out",
    features: [
      "1 Facebook Page",
      "1 Live Post at a time",
      "Excel Export",
      "Basic Comment Tracking",
      "Email Support",
    ],
    popular: false,
    cta: "Get Started",
  },
  {
    name: "Standard",
    price: "900",
    period: "month",
    description: "Best for growing businesses",
    features: [
      "Up to 3 Facebook Pages",
      "Multiple Live Posts",
      "Auto Reply Templates",
      "Excel Export",
      "Priority Email Support",
      "Basic Analytics",
    ],
    popular: true,
    cta: "Get Started",
  },
  {
    name: "Premium",
    price: "1,800",
    period: "month",
    description: "For serious sellers and agencies",
    features: [
      "Unlimited Facebook Pages",
      "Unlimited Live Posts",
      "Advanced Auto Reply",
      "Image Attachment Detection",
      "Advanced Excel Export",
      "Priority Support",
      "Custom Integrations",
    ],
    popular: false,
    cta: "Get Started",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F5]">
      <Header />
      
      <main className="flex-1 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-[#424242] mb-4">
              Simple, Transparent Pricing
            </h1>
            <p className="text-lg text-[#757575] max-w-2xl mx-auto">
              Choose the perfect plan for your business. All plans include a 7-day free trial.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <Card 
                key={plan.name}
                className={`relative bg-white border-0 shadow-lg transition-all duration-300 ${
                  plan.popular 
                    ? "ring-2 ring-[#FF9800] transform scale-105 z-10 shadow-xl" 
                    : "hover:shadow-xl"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FF9800] text-white text-sm font-medium px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl text-[#424242]">{plan.name}</CardTitle>
                  <CardDescription className="text-[#757575]">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-center pb-6">
                  <div className="mb-6">
                    <span className="text-5xl font-bold text-[#424242]">৳{plan.price}</span>
                    <span className="text-[#757575]">/{plan.period}</span>
                  </div>
                  <ul className="space-y-3 text-left">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-[#1976D2] shrink-0 mt-0.5" />
                        <span className="text-sm text-[#424242]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="pt-0">
                  <Link href="/auth/register" className="w-full">
                    <Button 
                      className={`w-full h-12 font-medium ${
                        plan.popular 
                          ? "bg-[#FF9800] hover:bg-[#F57C00] text-white" 
                          : "bg-[#1976D2] hover:bg-[#1565C0] text-white"
                      }`}
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="text-center mt-16">
            <p className="text-[#757575] mb-4">
              Need a custom plan for your organization?
            </p>
            <Button variant="outline" className="border-2 border-[#1976D2] text-[#1976D2] hover:bg-[#1976D2] hover:text-white h-11 px-6">
              Contact Sales
            </Button>
          </div>

          {/* FAQ Section */}
          <div className="mt-20 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-center text-[#424242] mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {[
                { q: "Can I cancel anytime?", a: "Yes, you can cancel your subscription at any time. No questions asked." },
                { q: "Is there a free trial?", a: "Yes, all plans come with a 7-day free trial. No credit card required." },
                { q: "What payment methods do you accept?", a: "We accept bKash, Nagad, and all major credit/debit cards." },
                { q: "Can I upgrade or downgrade my plan?", a: "Yes, you can change your plan at any time. The price difference will be adjusted." },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-lg p-6 shadow-md">
                  <h3 className="font-semibold text-[#424242] mb-2">{item.q}</h3>
                  <p className="text-[#757575]">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
