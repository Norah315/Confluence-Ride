import { useState } from "react";
import { Onboarding } from "./components/Onboarding";
import { MainApp } from "./components/MainApp";
import { Toaster } from "./components/ui/sonner";

export type RideType = "bike" | "keke" | "cab" | "shared" | "intercity" | "campus";

export interface BookingData {
  rideType: RideType;
  pickup: string;
  destination: string;
  suggestedFare?: number;
  negotiatedFare?: number;
}

export default function App() {
  const [hasOnboarded, setHasOnboarded] = useState(false);

  if (!hasOnboarded) {
    return <Onboarding onComplete={() => setHasOnboarded(true)} />;
  }

  return (
    <>
      <MainApp />
      <Toaster />
    </>
  );
}
