import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F5F5F5] via-white to-[#F5F5F5] p-4">
      <Card className="w-full max-w-md bg-white border-0 shadow-2xl">
        <CardHeader className="text-center pb-2">
          <div className="flex justify-center mb-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="relative w-16 h-16">
                <Image 
                  src="/logo.png" 
                  alt="Comment2Order Logo" 
                  width={64} 
                  height={64}
                  className="object-contain"
                />
              </div>
            </Link>
          </div>
          <CardTitle className="text-2xl font-bold text-[#424242]">Create Your Account</CardTitle>
          <CardDescription className="text-[#757575]">
            Start your 7-day free trial today
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          <form className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-[#424242]">
                Full Name
              </label>
              <Input 
                id="name" 
                type="text" 
                placeholder="John Doe" 
                className="border-[#e0e0e0] h-11"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-[#424242]">
                Email Address
              </label>
              <Input 
                id="email" 
                type="email" 
                placeholder="your@email.com" 
                className="border-[#e0e0e0] h-11"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-[#424242]">
                Password
              </label>
              <Input 
                id="password" 
                type="password" 
                placeholder="••••••••" 
                className="border-[#e0e0e0] h-11"
              />
              <p className="text-xs text-[#757575]">
                At least 8 characters with numbers and symbols
              </p>
            </div>
            <div className="space-y-2">
              <label htmlFor="confirm-password" className="text-sm font-medium text-[#424242]">
                Confirm Password
              </label>
              <Input 
                id="confirm-password" 
                type="password" 
                placeholder="••••••••" 
                className="border-[#e0e0e0] h-11"
              />
            </div>
            <div className="flex items-start space-x-2">
              <Checkbox id="terms" className="mt-1" />
              <label htmlFor="terms" className="text-sm text-[#757575] leading-relaxed">
                I agree to the{" "}
                <a href="#" className="text-[#1976D2] hover:underline">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="text-[#1976D2] hover:underline">
                  Privacy Policy
                </a>
              </label>
            </div>
            <Button 
              type="submit" 
              className="w-full bg-[#FF9800] hover:bg-[#F57C00] text-white h-11 font-medium"
            >
              Create Account
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#e0e0e0]" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-[#757575]">Or continue with</span>
            </div>
          </div>

          <Button 
            variant="outline" 
            className="w-full border-[#e0e0e0] text-[#424242] hover:bg-[#F5F5F5] h-11"
          >
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
              />
            </svg>
            Continue with Facebook
          </Button>
        </CardContent>
        <CardFooter className="justify-center pb-6">
          <p className="text-sm text-[#757575]">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-[#1976D2] hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
