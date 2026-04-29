import { Bell, Gift, Shield, MapPin, Star } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

const notifications = [
  {
    id: "1",
    type: "promo",
    icon: Gift,
    title: "50% Off Your Next Ride",
    desc: "Use code CONFLUENCE50 before it expires!",
    time: "2 hours ago",
    color: "bg-orange-50 text-orange-600",
    unread: true,
  },
  {
    id: "2",
    type: "safety",
    icon: Shield,
    title: "Safety Feature Update",
    desc: "New audio monitoring feature now available for all rides",
    time: "1 day ago",
    color: "bg-green-50 text-green-600",
    unread: true,
  },
  {
    id: "3",
    type: "trip",
    icon: MapPin,
    title: "Trip Completed",
    desc: "Your ride to Nataco Junction was completed successfully",
    time: "2 days ago",
    color: "bg-blue-50 text-blue-600",
    unread: false,
  },
  {
    id: "4",
    type: "rating",
    icon: Star,
    title: "Rate Your Driver",
    desc: "How was your ride with Musa Ibrahim?",
    time: "2 days ago",
    color: "bg-yellow-50 text-yellow-600",
    unread: false,
  },
  {
    id: "5",
    type: "promo",
    icon: Gift,
    title: "Referral Bonus Earned",
    desc: "You earned ₦200 from referring a friend!",
    time: "3 days ago",
    color: "bg-purple-50 text-purple-600",
    unread: false,
  },
];

export function AlertsSection() {
  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="size-full bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
            {unreadCount > 0 && (
              <Badge className="bg-red-600">{unreadCount}</Badge>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Badge variant="secondary" className="cursor-pointer">All</Badge>
          <Badge variant="outline" className="cursor-pointer">Promos</Badge>
          <Badge variant="outline" className="cursor-pointer">Trips</Badge>
        </div>
      </div>

      {/* Notifications List */}
      <div className="flex-1 overflow-auto p-4 space-y-3">
        {notifications.map((notif) => (
          <Card
            key={notif.id}
            className={`p-4 cursor-pointer hover:shadow-md transition-shadow ${
              notif.unread ? "border-l-4 border-l-blue-600" : ""
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-12 h-12 rounded-xl ${notif.color} flex items-center justify-center flex-shrink-0`}>
                <notif.icon className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-semibold text-gray-900">{notif.title}</h3>
                  {notif.unread && (
                    <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0 ml-2" />
                  )}
                </div>
                <p className="text-sm text-gray-600 mb-2">{notif.desc}</p>
                <p className="text-xs text-gray-500">{notif.time}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
