import { Bike, Car, TramFront, Users, Map, GraduationCap, MapPin, Shield, Zap, Heart } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import type { RideType } from "../App";

interface HomeProps {
  onRideSelect: (rideType: RideType) => void;
}

const rideOptions = [
  { type: "bike" as RideType, icon: Bike, label: "Bike Ride", description: "Okada Partner", color: "bg-orange-500" },
  { type: "keke" as RideType, icon: TramFront, label: "Keke Ride", description: "Quick & affordable", color: "bg-yellow-500" },
  { type: "cab" as RideType, icon: Car, label: "Cab Ride", description: "Comfortable travel", color: "bg-blue-500" },
  { type: "shared" as RideType, icon: Users, label: "Shared Ride", description: "Save with others", color: "bg-green-500" },
  { type: "intercity" as RideType, icon: Map, label: "Intercity", description: "Lokoja • Abuja • Okene", color: "bg-purple-500" },
  { type: "campus" as RideType, icon: GraduationCap, label: "Campus Shuttle", description: "Student discounts", color: "bg-pink-500" },
];

const features = [
  { icon: Shield, title: "Safety First", description: "SOS button & live tracking" },
  { icon: MapPin, title: "Local Landmarks", description: "Book using known locations" },
  { icon: Zap, title: "Cash Friendly", description: "Pay with cash or wallet" },
];

export function Home({ onRideSelect }: HomeProps) {
  return (
    <div className="size-full overflow-auto">
      <div className="min-h-full flex flex-col">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-green-600 rounded-full flex items-center justify-center">
                  <TramFront className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="font-bold text-xl text-gray-900">Confluence Ride</h1>
                  <p className="text-xs text-gray-600">Move Kogi Better</p>
                </div>
              </div>
              <Button variant="outline" size="sm">Menu</Button>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-green-700 text-white py-12 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Heart className="w-4 h-4" />
              <span className="text-sm">Built for Kogi, by Kogi</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Your State. Your Ride.
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Safer, smarter, and more inclusive transportation across the Confluence State
            </p>

            {/* Quick Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
              {features.map((feature) => (
                <div key={feature.title} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                  <feature.icon className="w-8 h-8 mb-2 mx-auto" />
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  <p className="text-sm text-blue-100">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Where to? Section */}
        <section className="flex-1 py-8 px-4">
          <div className="container mx-auto max-w-4xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Where to?
            </h3>

            {/* Ride Options Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {rideOptions.map((option) => (
                <Card
                  key={option.type}
                  className="p-6 hover:shadow-lg transition-all cursor-pointer border-2 border-transparent hover:border-blue-500 group"
                  onClick={() => onRideSelect(option.type)}
                >
                  <div className={`${option.color} w-12 h-12 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <option.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-lg mb-1 text-gray-900">{option.label}</h4>
                  <p className="text-sm text-gray-600">{option.description}</p>
                </Card>
              ))}
            </div>

            {/* Popular Routes */}
            <Card className="p-6 bg-gradient-to-r from-blue-50 to-green-50">
              <h4 className="font-bold text-lg mb-4 text-gray-900">Popular Routes Today</h4>
              <div className="space-y-3">
                {[
                  { from: "GTBank Roundabout", to: "Nataco Junction", price: "₦300", riders: 45 },
                  { from: "Ganaja Junction", to: "Lokongoma", price: "₦250", riders: 32 },
                  { from: "Lokoja", to: "Abuja", price: "₦4,500", riders: 18 },
                ].map((route, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-white rounded-lg">
                    <div className="flex items-center gap-3 flex-1">
                      <MapPin className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-semibold text-sm text-gray-900">{route.from} → {route.to}</p>
                        <p className="text-xs text-gray-600">{route.riders} riders today</p>
                      </div>
                    </div>
                    <div className="font-bold text-blue-600">{route.price}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 py-6 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <p className="text-sm text-gray-600 mb-2">
              Serving Lokoja • Okene • Anyigba • Idah • Kabba
            </p>
            <p className="text-xs text-gray-500">
              Ride the Confluence • Available in English, Ebira, Igala, Yoruba
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
