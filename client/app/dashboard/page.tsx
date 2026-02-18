"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Home, 
  ShoppingCart, 
  MessageSquare, 
  Settings, 
  Menu,
  X,
  Download,
  Search,
  Filter,
  TrendingUp,
  DollarSign,
  Package,
  Users
} from "lucide-react";

// Mock data for orders
const mockOrders = [
  { id: 1, name: "Rahim Ahmed", comment: "Want 2 pieces", item: "T-Shirt", quantity: 2, status: "Pending", date: "2024-01-15" },
  { id: 2, name: "Karim Islam", comment: "Size M please", item: "Panjabi", quantity: 1, status: "Confirmed", date: "2024-01-15" },
  { id: 3, name: "Fatema Begum", comment: "Same as before", item: "Saree", quantity: 1, status: "Shipped", date: "2024-01-14" },
  { id: 4, name: "John Doe", comment: "Blue color", item: "Shirt", quantity: 3, status: "Delivered", date: "2024-01-14" },
  { id: 5, name: "Sarah Smith", comment: "Gift wrap please", item: "Kurta", quantity: 2, status: "Pending", date: "2024-01-13" },
  { id: 6, name: "Ali Khan", comment: " COD", item: "Pant", quantity: 1, status: "Confirmed", date: "2024-01-13" },
  { id: 7, name: "Maryam", comment: "Pink color", item: "Frock", quantity: 1, status: "Shipped", date: "2024-01-12" },
  { id: 8, name: "Tom Harris", comment: "Size L", item: "Jacket", quantity: 1, status: "Delivered", date: "2024-01-12" },
];

type TabType = "home" | "orders" | "autoreply" | "settings";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<TabType>("home");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleExport = () => {
    console.log("Exporting to Excel...");
    alert("Excel export functionality - Placeholder");
  };

  return (
    <div className="min-h-screen flex bg-[#F5F5F5]">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-72 bg-white border-r transform transition-transform duration-200 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex items-center justify-between p-4 border-b">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative w-10 h-10">
              <Image src="/logo.png" alt="Logo" width={40} height={40} className="object-contain" />
            </div>
            <span className="font-bold text-[#424242] hidden lg:block">Comment2Order</span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
            <X className="w-5 h-5 text-[#424242]" />
          </button>
        </div>
        
        <ScrollArea className="h-[calc(100vh-65px)]">
          <div className="p-4 space-y-2">
            <button
              onClick={() => setActiveTab("home")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
                activeTab === "home" 
                  ? "bg-[#1976D2] text-white" 
                  : "text-[#424242] hover:bg-[#F5F5F5]"
              }`}
            >
              <Home className="w-5 h-5" />
              <span>Home</span>
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
                activeTab === "orders" 
                  ? "bg-[#1976D2] text-white" 
                  : "text-[#424242] hover:bg-[#F5F5F5]"
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Orders</span>
            </button>
            <button
              onClick={() => setActiveTab("autoreply")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
                activeTab === "autoreply" 
                  ? "bg-[#1976D2] text-white" 
                  : "text-[#424242] hover:bg-[#F5F5F5]"
              }`}
            >
              <MessageSquare className="w-5 h-5" />
              <span>Auto Reply</span>
            </button>
            <button
              onClick={() => setActiveTab("settings")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
                activeTab === "settings" 
                  ? "bg-[#1976D2] text-white" 
                  : "text-[#424242] hover:bg-[#F5F5F5]"
              }`}
            >
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </button>
          </div>
        </ScrollArea>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center justify-between p-4 bg-white border-b">
          <button onClick={() => setSidebarOpen(true)}>
            <Menu className="w-6 h-6 text-[#424242]" />
          </button>
          <div className="relative w-8 h-8">
            <Image src="/logo.png" alt="Logo" width={32} height={32} className="object-contain" />
          </div>
          <div className="w-6" />
        </header>

        {/* Desktop Header */}
        <header className="hidden lg:flex items-center justify-between p-4 bg-white border-b">
          <h1 className="text-xl font-semibold text-[#424242] capitalize">{activeTab}</h1>
          <div className="flex items-center gap-4">
            <Button variant="outline" className="border-[#1976D2] text-[#1976D2] hover:bg-[#1976D2] hover:text-white">
              Connect Facebook Page
            </Button>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6">
          {/* Home Tab */}
          {activeTab === "home" && (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="bg-white border-0 shadow-md">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-[#757575]">Total Orders</p>
                        <p className="text-2xl font-bold text-[#424242]">156</p>
                        <p className="text-xs text-green-600 flex items-center mt-1">
                          <TrendingUp className="w-3 h-3 mr-1" /> +12% this week
                        </p>
                      </div>
                      <div className="w-14 h-14 rounded-xl bg-[#1976D2]/10 flex items-center justify-center">
                        <ShoppingCart className="w-7 h-7 text-[#1976D2]" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-0 shadow-md">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-[#757575]">Pending</p>
                        <p className="text-2xl font-bold text-[#FF9800]">23</p>
                        <p className="text-xs text-[#757575] mt-1">Needs attention</p>
                      </div>
                      <div className="w-14 h-14 rounded-xl bg-[#FF9800]/10 flex items-center justify-center">
                        <Package className="w-7 h-7 text-[#FF9800]" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-0 shadow-md">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-[#757575]">This Week</p>
                        <p className="text-2xl font-bold text-[#424242]">45</p>
                        <p className="text-xs text-green-600 flex items-center mt-1">
                          <TrendingUp className="w-3 h-3 mr-1" /> +8% vs last week
                        </p>
                      </div>
                      <div className="w-14 h-14 rounded-xl bg-[#1976D2]/10 flex items-center justify-center">
                        <Users className="w-7 h-7 text-[#1976D2]" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-0 shadow-md">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-[#757575]">Revenue</p>
                        <p className="text-2xl font-bold text-[#424242]">৳45,000</p>
                        <p className="text-xs text-green-600 flex items-center mt-1">
                          <TrendingUp className="w-3 h-3 mr-1" /> +15% this month
                        </p>
                      </div>
                      <div className="w-14 h-14 rounded-xl bg-[#FF9800]/10 flex items-center justify-center">
                        <DollarSign className="w-7 h-7 text-[#FF9800]" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Chart Placeholder */}
              <Card className="bg-white border-0 shadow-md">
                <CardHeader>
                  <CardTitle className="text-[#424242]">Orders Overview</CardTitle>
                  <CardDescription className="text-[#757575]">Orders per day this week</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[200px] flex items-end justify-between gap-2 px-4">
                    {[40, 65, 45, 80, 55, 70, 90].map((height, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-2">
                        <div 
                          className="w-full bg-gradient-to-t from-[#1976D2] to-[#1976D2]/50 rounded-t transition-all hover:from-[#1565C0] hover:to-[#1565C0]/50" 
                          style={{ height: `${height}%` }}
                        />
                        <span className="text-xs text-[#757575]">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Orders */}
              <Card className="bg-white border-0 shadow-md">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-[#424242]">Recent Orders</CardTitle>
                      <CardDescription className="text-[#757575]">Latest orders from your customers</CardDescription>
                    </div>
                    <Button variant="ghost" className="text-[#1976D2]" onClick={() => setActiveTab("orders")}>
                      View All
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="text-[#424242]">Name</TableHead>
                          <TableHead className="text-[#424242]">Item</TableHead>
                          <TableHead className="text-[#424242]">Qty</TableHead>
                          <TableHead className="text-[#424242]">Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {mockOrders.slice(0, 5).map((order) => (
                          <TableRow key={order.id}>
                            <TableCell className="font-medium text-[#424242]">{order.name}</TableCell>
                            <TableCell className="text-[#757575]">{order.item}</TableCell>
                            <TableCell className="text-[#424242]">{order.quantity}</TableCell>
                            <TableCell>
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                order.status === "Pending" ? "bg-[#FF9800]/10 text-[#FF9800]" :
                                order.status === "Confirmed" ? "bg-[#1976D2]/10 text-[#1976D2]" :
                                order.status === "Shipped" ? "bg-purple-100 text-purple-800" :
                                "bg-green-100 text-green-800"
                              }`}>
                                {order.status}
                              </span>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === "orders" && (
            <div className="space-y-6">
              <Card className="bg-white border-0 shadow-md">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <CardTitle className="text-[#424242]">All Orders</CardTitle>
                      <CardDescription className="text-[#757575]">Manage your orders from Facebook Live</CardDescription>
                    </div>
                    <Button 
                      onClick={handleExport}
                      className="bg-[#FF9800] hover:bg-[#F57C00] text-white"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Export to Excel
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Filters */}
                  <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#757575]" />
                      <Input 
                        placeholder="Search orders..." 
                        className="pl-10 border-[#e0e0e0]"
                      />
                    </div>
                    <Select>
                      <SelectTrigger className="w-full sm:w-[180px] border-[#e0e0e0]">
                        <SelectValue placeholder="All Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="confirmed">Confirmed</SelectItem>
                        <SelectItem value="shipped">Shipped</SelectItem>
                        <SelectItem value="delivered">Delivered</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" className="border-[#1976D2] text-[#1976D2]">
                      <Filter className="w-4 h-4 mr-2" />
                      More Filters
                    </Button>
                  </div>

                  {/* Table */}
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="text-[#424242]">Name</TableHead>
                          <TableHead className="text-[#424242]">Comment</TableHead>
                          <TableHead className="text-[#424242]">Item</TableHead>
                          <TableHead className="text-[#424242]">Qty</TableHead>
                          <TableHead className="text-[#424242]">Status</TableHead>
                          <TableHead className="text-[#424242]">Date</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {mockOrders.map((order) => (
                          <TableRow key={order.id}>
                            <TableCell className="font-medium text-[#424242]">{order.name}</TableCell>
                            <TableCell className="text-[#757575]">{order.comment}</TableCell>
                            <TableCell className="text-[#424242]">{order.item}</TableCell>
                            <TableCell className="text-[#424242]">{order.quantity}</TableCell>
                            <TableCell>
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                order.status === "Pending" ? "bg-[#FF9800]/10 text-[#FF9800]" :
                                order.status === "Confirmed" ? "bg-[#1976D2]/10 text-[#1976D2]" :
                                order.status === "Shipped" ? "bg-purple-100 text-purple-800" :
                                "bg-green-100 text-green-800"
                              }`}>
                                {order.status}
                              </span>
                            </TableCell>
                            <TableCell className="text-[#757575]">{order.date}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Auto Reply Tab */}
          {activeTab === "autoreply" && (
            <div className="space-y-6">
              <Card className="bg-white border-0 shadow-md">
                <CardHeader>
                  <CardTitle className="text-[#424242]">Auto Reply Configuration</CardTitle>
                  <CardDescription className="text-[#757575]">Set up automated responses for comments</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-[#F5F5F5] rounded-lg">
                    <div>
                      <p className="font-medium text-[#424242]">Enable Auto Reply</p>
                      <p className="text-sm text-[#757575]">Automatically reply to comments</p>
                    </div>
                    <Checkbox id="autoreply-enabled" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#424242]">Reply Template</label>
                    <Textarea 
                      placeholder="Thank you for your order! We will contact you soon."
                      className="min-h-[120px] border-[#e0e0e0]"
                    />
                    <p className="text-xs text-[#757575]">
                      Use {"{name}"} for customer name, {"{item}"} for item name, {"{quantity}"} for quantity
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#424242]">Reply Delay (seconds)</label>
                    <Input 
                      type="number" 
                      placeholder="5" 
                      className="w-full sm:w-[200px] border-[#e0e0e0]"
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-[#F5F5F5] rounded-lg">
                    <div>
                      <p className="font-medium text-[#424242]">Send Order Confirmation</p>
                      <p className="text-sm text-[#757575]">Send a confirmation message after order</p>
                    </div>
                    <Checkbox id="order-confirm" defaultChecked />
                  </div>

                  <Button className="bg-[#1976D2] hover:bg-[#1565C0] text-white">
                    Save Settings
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <div className="space-y-6">
              <Card className="bg-white border-0 shadow-md">
                <CardHeader>
                  <CardTitle className="text-[#424242]">Settings</CardTitle>
                  <CardDescription className="text-[#757575]">Manage your account settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#424242]">Store Name</label>
                    <Input 
                      placeholder="Your Store Name" 
                      className="border-[#e0e0e0]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#424242]">Currency</label>
                    <Select defaultValue="bdt">
                      <SelectTrigger className="border-[#e0e0e0]">
                        <SelectValue placeholder="Select currency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bdt">BDT (৳)</SelectItem>
                        <SelectItem value="usd">USD ($)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#424242]">Timezone</label>
                    <Select defaultValue="dhaka">
                      <SelectTrigger className="border-[#e0e0e0]">
                        <SelectValue placeholder="Select timezone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dhaka">Asia/Dhaka (GMT+6)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="bg-[#1976D2] hover:bg-[#1565C0] text-white">
                    Save Settings
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
