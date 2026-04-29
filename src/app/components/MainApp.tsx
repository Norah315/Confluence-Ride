import { useState } from "react";
import { Home, MapIcon, Wallet, Bell, User } from "lucide-react";
import { HomeDashboard } from "./HomeDashboard";
import { TripsHistory } from "./TripsHistory";
import { WalletSection } from "./WalletSection";
import { AlertsSection } from "./AlertsSection";
import { ProfileSection } from "./ProfileSection";
import { BookingFlow } from "./BookingFlow";
import { TripTracking } from "./TripTracking";
import type { BookingData, RideType } from "../App";

type MainTab = "home" | "trips" | "wallet" | "alerts" | "profile";
type AppScreen = "main" | "booking" | "tracking";

export function MainApp() {
  const [currentTab, setCurrentTab] = useState<MainTab>("home");
  const [currentScreen, setCurrentScreen] = useState<AppScreen>("main");
  const [bookingData, setBookingData] = useState<BookingData | null>(null);

  const handleStartBooking = (rideType?: RideType, pickup?: string, destination?: string) => {
    setBookingData({
      rideType: rideType || "keke",
      pickup: pickup || "",
      destination: destination || "",
    });
    setCurrentScreen("booking");
  };

  const handleBookingComplete = (data: BookingData) => {
    setBookingData(data);
    setCurrentScreen("tracking");
  };

  const handleBackToMain = () => {
    setCurrentScreen("main");
    setBookingData(null);
  };

  const handleTripComplete = () => {
    setCurrentScreen("main");
    setCurrentTab("trips");
    setBookingData(null);
  };

  // Render current screen
  if (currentScreen === "booking" && bookingData) {
    return (
      <BookingFlow
        initialData={bookingData}
        onComplete={handleBookingComplete}
        onBack={handleBackToMain}
      />
    );
  }

  if (currentScreen === "tracking" && bookingData) {
    return (
      <TripTracking
        bookingData={bookingData}
        onComplete={handleTripComplete}
      />
    );
  }

  // Main app with tabs
  return (
    <div className="size-full bg-gray-50 flex flex-col">
      {/* Tab Content */}
      <div className="flex-1 overflow-hidden">
        {currentTab === "home" && (
          <HomeDashboard onStartBooking={handleStartBooking} />
        )}
        {currentTab === "trips" && <TripsHistory />}
        {currentTab === "wallet" && <WalletSection />}
        {currentTab === "alerts" && <AlertsSection />}
        {currentTab === "profile" && <ProfileSection />}
      </div>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-gray-200 safe-bottom">
        <div className="flex items-center justify-around px-4 py-3">
          {[
            { id: "home" as MainTab, icon: Home, label: "Home" },
            { id: "trips" as MainTab, icon: MapIcon, label: "Trips" },
            { id: "wallet" as MainTab, icon: Wallet, label: "Wallet" },
            { id: "alerts" as MainTab, icon: Bell, label: "Alerts" },
            { id: "profile" as MainTab, icon: User, label: "Profile" },
          ].map((tab) => {
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id)}
                className={`flex flex-col items-center gap-1 transition-colors ${
                  isActive ? "text-blue-600" : "text-gray-500"
                }`}
              >
                <tab.icon
                  className={`w-6 h-6 ${isActive ? "fill-blue-600/10" : ""}`}
                  strokeWidth={isActive ? 2.5 : 2}
                />
                <span className={`text-xs ${isActive ? "font-semibold" : ""}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Copyright Footer (subtle, appears on certain screens) */}
      {(currentTab === "profile" || currentTab === "wallet") && (
        <div className="bg-white border-t border-gray-100 py-2 text-center">
          <p className="text-[10px] text-gray-400">
            © 2026 Mega-Tech Solutions LTD
          </p>
        </div>
      )}
    </div>
  );
}
