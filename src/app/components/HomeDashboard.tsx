import { useState } from "react";
import { Search, MapPin, Home, Briefcase, GraduationCap, Star, TramFront, Bike, Car, Users, Map as MapIcon, Gift, ChevronRight } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Logo } from "./Logo";
import { motion } from "motion/react";
import type { RideType } from "../App";

interface HomeDashboardProps {
  onStartBooking: (rideType?: RideType, pickup?: string, destination?: string) => void;
}

const rideOptions = [
  { type: "cab" as RideType, icon: Car, label: "Cab", color: "bg-blue-600", time: "8 min" },
  { type: "keke" as RideType, icon: TramFront, label: "Keke", color: "bg-yellow-600", time: "5 min" },
  { type: "bike" as RideType, icon: Bike, label: "Bike", color: "bg-orange-600", time: "3 min" },
  { type: "shared" as RideType, icon: Users, label: "Shared", color: "bg-green-600", time: "10 min" },
  { type: "intercity" as RideType, icon: MapIcon, label: "Intercity", color: "bg-purple-600", time: "45 min" },
];

const savedPlaces = [
  { icon: Home, label: "Home", address: "Ganaja Junction, Lokoja", color: "text-blue-600 bg-blue-50" },
  { icon: Briefcase, label: "Work", address: "GTBank Roundabout", color: "text-green-600 bg-green-50" },
  { icon: GraduationCap, label: "Campus", address: "Kogi State University", color: "text-purple-600 bg-purple-50" },
];

export function HomeDashboard({ onStartBooking }: HomeDashboardProps) {
  const [showSearch, setShowSearch] = useState(false);

  return (
    <div className="size-full bg-white relative overflow-hidden">
      {/* Map Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-green-50">
        {/* Simulated Map with Roads and Landmarks */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 400 600">
            {/* Roads */}
            <path d="M 0 200 Q 100 180, 200 200 T 400 200" stroke="#1e3a8a" strokeWidth="3" fill="none" />
            <path d="M 200 0 Q 180 200, 200 400 T 200 600" stroke="#1e3a8a" strokeWidth="3" fill="none" />
            <path d="M 0 400 Q 200 380, 400 400" stroke="#1e3a8a" strokeWidth="2" fill="none" />
            {/* Landmarks */}
            <circle cx="200" cy="200" r="8" fill="#16a34a" opacity="0.8" />
            <circle cx="150" cy="300" r="6" fill="#3b82f6" opacity="0.8" />
            <circle cx="250" cy="350" r="6" fill="#3b82f6" opacity="0.8" />
            <circle cx="180" cy="150" r="6" fill="#3b82f6" opacity="0.8" />
          </svg>
        </div>

        {/* Location Markers */}
        <motion.div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <MapPin className="w-10 h-10 text-blue-600 fill-blue-600 drop-shadow-lg" />
        </motion.div>

        <motion.div
          className="absolute top-1/2 left-1/3"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        >
          <div className="w-3 h-3 bg-green-500 rounded-full shadow-lg" />
        </motion.div>

        <motion.div
          className="absolute top-2/3 right-1/3"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        >
          <div className="w-3 h-3 bg-blue-500 rounded-full shadow-lg" />
        </motion.div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 size-full flex flex-col">
        {/* Header */}
        <div className="bg-white/95 backdrop-blur-sm border-b border-gray-100 p-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <Logo size="sm" />
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-green-50 text-green-700 border-green-200">
                <MapPin className="w-3 h-3 mr-1" />
                Lokoja
              </Badge>
            </div>
          </div>

          {/* Search Bar */}
          <button
            onClick={() => setShowSearch(true)}
            className="w-full bg-white border-2 border-gray-200 rounded-2xl p-4 flex items-center gap-3 hover:border-blue-300 transition-colors shadow-sm"
          >
            <Search className="w-5 h-5 text-gray-400" />
            <span className="text-gray-600 font-medium">Where are you going?</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-auto px-4 py-6 space-y-6">
          {/* Saved Places */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3 px-1">Quick Access</h3>
            <div className="grid grid-cols-3 gap-3">
              {savedPlaces.map((place) => (
                <Card
                  key={place.label}
                  className="p-3 cursor-pointer hover:shadow-md transition-shadow border-2 border-transparent hover:border-blue-200"
                  onClick={() => onStartBooking(undefined, undefined, place.address)}
                >
                  <div className={`w-10 h-10 rounded-xl ${place.color} flex items-center justify-center mb-2`}>
                    <place.icon className="w-5 h-5" />
                  </div>
                  <p className="font-semibold text-xs text-gray-900">{place.label}</p>
                  <p className="text-[10px] text-gray-500 truncate">{place.address}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Ride Options */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3 px-1">Choose Your Ride</h3>
            <div className="grid grid-cols-2 gap-3">
              {rideOptions.map((ride) => (
                <Card
                  key={ride.type}
                  className="p-4 cursor-pointer hover:shadow-lg transition-all border-2 border-transparent hover:border-blue-300 group"
                  onClick={() => onStartBooking(ride.type)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-12 h-12 rounded-2xl ${ride.color} flex items-center justify-center group-hover:scale-110 transition-transform shadow-md`}>
                      <ride.icon className="w-6 h-6 text-white" strokeWidth={2} />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {ride.time}
                    </Badge>
                  </div>
                  <h4 className="font-bold text-gray-900">{ride.label}</h4>
                  <p className="text-xs text-gray-500">Available now</p>
                </Card>
              ))}

              {/* Campus Shuttle Special Card */}
              <Card
                className="p-4 cursor-pointer hover:shadow-lg transition-all border-2 border-purple-300 bg-gradient-to-br from-purple-50 to-pink-50 group"
                onClick={() => onStartBooking("campus")}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
                    <GraduationCap className="w-6 h-6 text-white" strokeWidth={2} />
                  </div>
                  <Badge className="bg-pink-600 text-xs">
                    Student
                  </Badge>
                </div>
                <h4 className="font-bold text-gray-900">Campus Shuttle</h4>
                <p className="text-xs text-gray-600">Special discounts</p>
              </Card>
            </div>
          </div>

          {/* Promotional Banner */}
          <Card className="bg-gradient-to-r from-blue-600 to-green-600 text-white p-5 border-0 shadow-lg">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Gift className="w-5 h-5" />
                  <Badge className="bg-white/20 text-white border-0">New User</Badge>
                </div>
                <h4 className="font-bold text-lg mb-1">Get 50% Off First Ride</h4>
                <p className="text-sm text-blue-50 mb-3">
                  Use code: CONFLUENCE50
                </p>
                <Button size="sm" variant="secondary" className="bg-white text-blue-600 hover:bg-blue-50">
                  Claim Offer
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
              <div className="relative w-20 h-20">
                <div className="absolute inset-0 bg-white/20 rounded-full animate-ping" />
                <Gift className="w-20 h-20 text-white/30" strokeWidth={1} />
              </div>
            </div>
          </Card>

          {/* Recent Activity */}
          <div>
            <div className="flex items-center justify-between mb-3 px-1">
              <h3 className="text-sm font-semibold text-gray-700">Recent Trips</h3>
              <Button variant="ghost" size="sm" className="text-blue-600">
                View All
              </Button>
            </div>
            <div className="space-y-2">
              {[
                { from: "Ganaja Junction", to: "Nataco Junction", date: "Today, 2:30 PM", fare: "₦350" },
                { from: "GTBank Roundabout", to: "Lokongoma", date: "Yesterday, 5:45 PM", fare: "₦500" },
              ].map((trip, i) => (
                <Card key={i} className="p-3 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full" />
                        <p className="text-sm font-semibold text-gray-900">{trip.from}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full" />
                        <p className="text-sm font-semibold text-gray-900">{trip.to}</p>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{trip.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-blue-600">{trip.fare}</p>
                      <div className="flex items-center gap-1 mt-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Search Modal - would appear when search is clicked */}
      {showSearch && (
        <div className="absolute inset-0 bg-white z-50 p-4">
          <div className="mb-4">
            <Input
              autoFocus
              placeholder="Search landmarks, addresses..."
              onBlur={() => setTimeout(() => setShowSearch(false), 200)}
            />
          </div>
          <div className="space-y-2">
            {["Nataco Junction", "Ganaja Junction", "GTBank Roundabout", "Lokongoma", "Crusher Junction"].map((landmark) => (
              <div
                key={landmark}
                className="p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-blue-50"
                onClick={() => {
                  onStartBooking(undefined, undefined, landmark);
                  setShowSearch(false);
                }}
              >
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <p className="font-medium">{landmark}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
