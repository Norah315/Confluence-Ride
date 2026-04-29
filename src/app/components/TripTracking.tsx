import { useState, useEffect } from "react";
import { Phone, MessageCircle, Shield, Share2, X, Star, MapPin, Clock, User, CheckCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Avatar } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { toast } from "sonner";
import type { BookingData } from "../App";

interface TripTrackingProps {
  bookingData: BookingData;
  onComplete: () => void;
}

type TripStatus = "finding" | "negotiating" | "accepted" | "arriving" | "ontrip" | "completed";

const mockDrivers = [
  { id: 1, name: "Musa Ibrahim", rating: 4.8, trips: 342, phone: "08012345678", zone: "Lokoja Central", fare: null as number | null },
  { id: 2, name: "Fatima Abdullahi", rating: 4.9, trips: 521, phone: "08098765432", zone: "Ganaja", fare: null as number | null },
  { id: 3, name: "Ojo Emmanuel", rating: 4.7, trips: 289, phone: "08034567890", zone: "Felele", fare: null as number | null },
];

export function TripTracking({ bookingData, onComplete }: TripTrackingProps) {
  const [status, setStatus] = useState<TripStatus>("finding");
  const [progress, setProgress] = useState(0);
  const [drivers, setDrivers] = useState(mockDrivers);
  const [selectedDriver, setSelectedDriver] = useState<typeof mockDrivers[0] | null>(null);
  const [showSafety, setShowSafety] = useState(false);
  const [sosActive, setSosActive] = useState(false);

  useEffect(() => {
    // Simulate finding drivers
    const timer = setTimeout(() => {
      setStatus("negotiating");
      // Simulate driver counter-offers
      setDrivers(prev => prev.map(d => ({
        ...d,
        fare: bookingData.negotiatedFare! + Math.floor(Math.random() * 100 - 50)
      })));
    }, 3000);

    return () => clearTimeout(timer);
  }, [bookingData.negotiatedFare]);

  useEffect(() => {
    // Progress animation
    if (status === "finding") {
      const interval = setInterval(() => {
        setProgress(prev => (prev >= 90 ? 90 : prev + 10));
      }, 300);
      return () => clearInterval(interval);
    }
  }, [status]);

  const handleAcceptDriver = (driver: typeof mockDrivers[0]) => {
    setSelectedDriver(driver);
    setStatus("accepted");
    toast.success(`${driver.name} accepted your ride!`);

    // Simulate driver arrival
    setTimeout(() => {
      setStatus("arriving");
      toast.info("Driver is on the way!");
    }, 2000);

    setTimeout(() => {
      setStatus("ontrip");
      toast.info("Trip started!");
    }, 8000);
  };

  const handleCompleteTrip = () => {
    setStatus("completed");
    toast.success("Trip completed successfully!");
    setTimeout(() => {
      onComplete();
    }, 3000);
  };

  const handleSOS = () => {
    setSosActive(true);
    toast.error("🚨 SOS Activated! Emergency contacts notified.");
  };

  const handleShareTrip = () => {
    toast.success("Trip link shared with trusted contacts!");
  };

  return (
    <div className="size-full overflow-auto bg-white">
      <div className="min-h-full flex flex-col">
        {/* Map Placeholder */}
        <div className="h-64 bg-gradient-to-br from-blue-100 to-green-100 relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-2 animate-bounce" />
              <p className="font-semibold text-gray-700">Live Map View</p>
              <p className="text-sm text-gray-600">
                {status === "finding" && "Searching for drivers..."}
                {status === "negotiating" && "Drivers nearby"}
                {status === "accepted" && "Driver confirmed"}
                {status === "arriving" && "Driver approaching"}
                {status === "ontrip" && "Trip in progress"}
                {status === "completed" && "Arrived at destination"}
              </p>
            </div>
          </div>

          {/* Safety Bar */}
          <div className="absolute top-4 left-4 right-4 flex gap-2">
            <Button
              variant={sosActive ? "destructive" : "secondary"}
              size="sm"
              className="flex-1"
              onClick={handleSOS}
            >
              <Shield className="w-4 h-4 mr-2" />
              {sosActive ? "SOS ACTIVE" : "SOS"}
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleShareTrip}
            >
              <Share2 className="w-4 h-4" />
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowSafety(true)}
            >
              Safety
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-4 space-y-4">
          {/* Route Info */}
          <Card className="p-4 bg-gray-50">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <p className="font-semibold">{bookingData.pickup}</p>
                </div>
                <div className="border-l-2 border-gray-300 ml-1.5 h-4" />
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <p className="font-semibold">{bookingData.destination}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-blue-600">₦{bookingData.negotiatedFare}</p>
                <Badge variant="secondary" className="mt-1">
                  {bookingData.rideType}
                </Badge>
              </div>
            </div>
          </Card>

          {/* Finding Drivers */}
          {status === "finding" && (
            <Card className="p-6">
              <h3 className="font-bold mb-4 text-center">Finding Drivers Nearby...</h3>
              <Progress value={progress} className="mb-4" />
              <p className="text-sm text-gray-600 text-center">
                Searching drivers in your area who can accept ₦{bookingData.negotiatedFare}
              </p>
            </Card>
          )}

          {/* Negotiating with Drivers */}
          {status === "negotiating" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold">Available Drivers</h3>
                <Badge>{drivers.length} nearby</Badge>
              </div>
              {drivers.map(driver => (
                <Card key={driver.id} className="p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-3">
                    <Avatar className="w-12 h-12 bg-blue-600 text-white flex items-center justify-center">
                      <User className="w-6 h-6" />
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-bold">{driver.name}</p>
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                          <span className="font-semibold">{driver.rating}</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        {driver.trips} trips • {driver.zone}
                      </p>
                      {driver.fare && (
                        <div className="flex items-center justify-between">
                          <div>
                            {driver.fare === bookingData.negotiatedFare ? (
                              <Badge className="bg-green-500">Accepted ₦{driver.fare}</Badge>
                            ) : driver.fare > bookingData.negotiatedFare! ? (
                              <Badge variant="secondary">Counter: ₦{driver.fare}</Badge>
                            ) : (
                              <Badge className="bg-blue-500">Offers ₦{driver.fare}</Badge>
                            )}
                          </div>
                          <Button
                            size="sm"
                            onClick={() => handleAcceptDriver(driver)}
                          >
                            Accept
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Driver Accepted */}
          {(status === "accepted" || status === "arriving" || status === "ontrip") && selectedDriver && (
            <div className="space-y-4">
              <Card className="p-6 border-2 border-green-500">
                <div className="flex items-center gap-2 mb-4 text-green-600">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-semibold">
                    {status === "accepted" && "Driver Confirmed"}
                    {status === "arriving" && "Driver Arriving"}
                    {status === "ontrip" && "Trip in Progress"}
                  </span>
                </div>
                <div className="flex items-start gap-4">
                  <Avatar className="w-16 h-16 bg-blue-600 text-white flex items-center justify-center">
                    <User className="w-8 h-8" />
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{selectedDriver.name}</h3>
                    <div className="flex items-center gap-3 text-sm text-gray-600 mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                        <span>{selectedDriver.rating}</span>
                      </div>
                      <span>•</span>
                      <span>{selectedDriver.trips} trips</span>
                    </div>
                    {status === "arriving" && (
                      <div className="flex items-center gap-2 text-blue-600 font-semibold">
                        <Clock className="w-4 h-4" />
                        <span>Arriving in 3 mins</span>
                      </div>
                    )}
                    {status === "ontrip" && (
                      <div className="flex items-center gap-2 text-green-600 font-semibold">
                        <Clock className="w-4 h-4" />
                        <span>8 mins to destination</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button className="flex-1" variant="outline">
                    <Phone className="w-4 h-4 mr-2" />
                    Call
                  </Button>
                  <Button className="flex-1" variant="outline">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Message
                  </Button>
                </div>
              </Card>

              {status === "ontrip" && (
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleCompleteTrip}
                >
                  Complete Trip
                </Button>
              )}
            </div>
          )}

          {/* Trip Completed */}
          {status === "completed" && selectedDriver && (
            <Card className="p-6 text-center">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="font-bold text-xl mb-2">Trip Completed!</h3>
              <p className="text-gray-600 mb-4">Thank you for riding with Confluence</p>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600 mb-2">Rate {selectedDriver.name}</p>
                  <div className="flex gap-2 justify-center">
                    {[1, 2, 3, 4, 5].map(rating => (
                      <Star
                        key={rating}
                        className="w-8 h-8 cursor-pointer text-gray-300 hover:text-yellow-500 hover:fill-yellow-500 transition-colors"
                      />
                    ))}
                  </div>
                </div>
                <Button className="w-full" onClick={onComplete}>
                  Done
                </Button>
              </div>
            </Card>
          )}
        </div>

        {/* Safety Dialog */}
        <Dialog open={showSafety} onOpenChange={setShowSafety}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Safety Features
              </DialogTitle>
              <DialogDescription>
                Your safety is our priority
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-3">
                <Button
                  variant={sosActive ? "destructive" : "outline"}
                  className="w-full justify-start"
                  onClick={handleSOS}
                >
                  <Shield className="w-5 h-5 mr-3" />
                  <div className="text-left">
                    <p className="font-semibold">Emergency SOS</p>
                    <p className="text-xs opacity-80">Alert emergency contacts</p>
                  </div>
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={handleShareTrip}
                >
                  <Share2 className="w-5 h-5 mr-3" />
                  <div className="text-left">
                    <p className="font-semibold">Share Trip</p>
                    <p className="text-xs opacity-80">Share live location</p>
                  </div>
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-start"
                >
                  <Phone className="w-5 h-5 mr-3" />
                  <div className="text-left">
                    <p className="font-semibold">Call Support</p>
                    <p className="text-xs opacity-80">24/7 safety hotline</p>
                  </div>
                </Button>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm font-semibold mb-1">Audio Monitoring Active</p>
                <p className="text-xs text-gray-600">
                  This trip is being monitored for your safety
                </p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
