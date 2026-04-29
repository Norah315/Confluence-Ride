import { User, Settings, Shield, HelpCircle, Gift, Heart, LogOut, ChevronRight, Globe, Bell, CreditCard, Star } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Avatar } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Logo } from "./Logo";

const menuItems = [
  {
    section: "Account",
    items: [
      { icon: User, label: "Personal Information", color: "text-blue-600 bg-blue-50" },
      { icon: CreditCard, label: "Payment Methods", color: "text-green-600 bg-green-50" },
      { icon: Star, label: "My Ratings", badge: "4.9", color: "text-yellow-600 bg-yellow-50" },
    ],
  },
  {
    section: "Preferences",
    items: [
      { icon: Globe, label: "Language", value: "English", color: "text-purple-600 bg-purple-50" },
      { icon: Bell, label: "Notifications", color: "text-orange-600 bg-orange-50" },
      { icon: Settings, label: "App Settings", color: "text-gray-600 bg-gray-50" },
    ],
  },
  {
    section: "Safety & Support",
    items: [
      { icon: Shield, label: "Safety Center", color: "text-green-600 bg-green-50" },
      { icon: HelpCircle, label: "Help & Support", color: "text-blue-600 bg-blue-50" },
    ],
  },
  {
    section: "Rewards",
    items: [
      { icon: Gift, label: "Referral Program", badge: "Earn ₦500", color: "text-pink-600 bg-pink-50" },
      { icon: Heart, label: "Confluence Community", color: "text-red-600 bg-red-50" },
    ],
  },
];

export function ProfileSection() {
  return (
    <div className="size-full bg-gray-50 flex flex-col overflow-auto">
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-green-700 text-white p-6">
        <div className="flex items-center gap-4 mb-6">
          <Avatar className="w-20 h-20 bg-white text-blue-600 flex items-center justify-center text-2xl font-bold">
            <User className="w-10 h-10" />
          </Avatar>
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-1">Adamu Usman</h2>
            <p className="text-blue-100 text-sm mb-2">+234 801 234 5678</p>
            <Badge className="bg-white/20 text-white border-0">
              Gold Member
            </Badge>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <p className="text-2xl font-bold">24</p>
            <p className="text-xs text-blue-100">Trips</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <p className="text-2xl font-bold">4.9</p>
            <p className="text-xs text-blue-100">Rating</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <p className="text-2xl font-bold">5</p>
            <p className="text-xs text-blue-100">Referrals</p>
          </div>
        </div>
      </div>

      {/* Menu Sections */}
      <div className="flex-1 p-4 space-y-6">
        {menuItems.map((section) => (
          <div key={section.section}>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3 px-1">
              {section.section}
            </h3>
            <Card className="divide-y divide-gray-100">
              {section.items.map((item, index) => (
                <button
                  key={index}
                  className="w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors"
                >
                  <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-semibold text-gray-900">{item.label}</p>
                    {item.value && (
                      <p className="text-sm text-gray-500">{item.value}</p>
                    )}
                  </div>
                  {item.badge && (
                    <Badge variant="secondary" className="text-xs">
                      {item.badge}
                    </Badge>
                  )}
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              ))}
            </Card>
          </div>
        ))}

        {/* Logout */}
        <Card>
          <button className="w-full p-4 flex items-center gap-3 hover:bg-red-50 transition-colors text-red-600">
            <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
              <LogOut className="w-5 h-5" />
            </div>
            <p className="font-semibold flex-1 text-left">Log Out</p>
          </button>
        </Card>

        {/* App Info */}
        <div className="text-center py-6 space-y-3">
          <Logo size="sm" showTagline />
          <div>
            <p className="text-xs text-gray-500 mb-1">Version 1.0.0</p>
            <p className="text-xs text-gray-400">
              © 2026 Mega-Tech Solutions LTD
            </p>
            <p className="text-xs text-gray-400">All rights reserved</p>
          </div>
        </div>
      </div>
    </div>
  );
}
