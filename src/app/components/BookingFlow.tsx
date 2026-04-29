import { useState } from "react";
import { ArrowLeft, MapPin, Navigation, Clock, DollarSign, TrendingUp, TrendingDown, Zap } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Slider } from "./ui/slider";
import { motion } from "motion/react";
import type { BookingData } from "../App";

interface BookingFlowProps {
  initialData: BookingData;
  onComplete: (data: BookingData) => void;
  onBack: () => void;
}

const kogiLandmarks = [
  { name: "GTBank Roundabout", area: "Lokoja" },
  { name: "Nataco Junction", area: "Lokoja" },
  { name: "Ganaja Junction", area: "Lokoja" },
  { name: "Lokongoma", area: "Lokoja" },
  { name: "Felele", area: "Lokoja" },
  { name: "Crusher Junction", area: "Okene" },
  { name: "Kogi State University", area: "Anyigba" },
  { name: "Federal Polytechnic Idah", area: "Idah" },
];

const getRideTypeLabel = (type: string) => {
  const labels: Record<string, string> = {
    bike: "Bike Ride (Okada)",
    keke: "Keke Napep",
    cab: "Cab",
    shared: "Shared Ride",
    intercity: "Intercity Trip",
    campus: "Campus Shuttle",
  };
  return labels[type] || type;
};

export function BookingFlow({ initialData, onComplete, onBack }: BookingFlowProps) {
  const [pickup, setPickup] = useState(initialData.pickup);
  const [destination, setDestination] = useState(initialData.destination);
  const [showPickupLandmarks, setShowPickupLandmarks] = useState(false);
  const [showDestLandmarks, setShowDestLandmarks] = useState(false);
  const [step, setStep] = useState<"location" | "fare">("location");
  const [riderFare, setRiderFare] = useState("");
  const [sliderValue, setSliderValue] = useState([450]);

  // AI-suggested fair market price based on distance
  const suggestedFare = pickup && destination ? 450 : 0;
  const lowFare = Math.floor(suggestedFare * 0.8);
  const highFare = Math.floor(suggestedFare * 1.2);

  const getFareColor = (fare: number) => {
    if (fare < suggestedFare * 0.9) return "text-green-600";
    if (fare > suggestedFare * 1.1) return "text-orange-600";
    return "text-blue-600";
  };

  const handleLandmarkSelect = (landmark: string, field: "pickup" | "destination") => {
    if (field === "pickup") {
      setPickup(landmark);
      setShowPickupLandmarks(false);
    } else {
      setDestination(landmark);
      setShowDestLandmarks(false);
    }
  };

  const handleContinueToFare = () => {
    if (pickup && destination) {
      setStep("fare");
    }
  };

  const handleConfirmBooking = () => {
    onComplete({
      ...initialData,
      pickup,
      destination,
      suggestedFare,
      negotiatedFare: riderFare ? parseInt(riderFare) : suggestedFare,
    });
  };

  return (
    <div className="size-full overflow-auto">
      <div className="min-h-full flex flex-col bg-white">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h2 className="font-bold text-lg">{getRideTypeLabel(initialData.rideType)}</h2>
              <p className="text-sm text-gray-600">
                {step === "location" ? "Set pickup & destination" : "Suggest your fare"}
              </p>
            </div>
          </div>
        </header>

        <div className="flex-1 p-4">
          <div className="max-w-2xl mx-auto">
            {step === "location" && (
              <div className="space-y-6">
                {/* Pickup Location */}
                <Card className="p-6">
                  <Label className="text-sm font-semibold mb-2 block">Pickup Location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-5 h-5 text-green-600" />
                    <Input
                      placeholder="Enter pickup or select landmark..."
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
                      onFocus={() => setShowPickupLandmarks(true)}
                      className="pl-10"
                    />
                  </div>

                  {showPickupLandmarks && (
                    <div className="mt-3 space-y-2 max-h-48 overflow-auto">
                      <p className="text-xs text-gray-600 font-semibold">Popular Landmarks</p>
                      {kogiLandmarks.map((landmark) => (
                        <div
                          key={landmark.name}
                          className="p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-blue-50 transition-colors"
                          onClick={() => handleLandmarkSelect(landmark.name, "pickup")}
                        >
                          <p className="font-semibold text-sm">{landmark.name}</p>
                          <p className="text-xs text-gray-600">{landmark.area}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-3 w-full"
                    onClick={() => setPickup("Current Location")}
                  >
                    <Navigation className="w-4 h-4 mr-2" />
                    Use Current Location
                  </Button>
                </Card>

                {/* Destination */}
                <Card className="p-6">
                  <Label className="text-sm font-semibold mb-2 block">Destination</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-5 h-5 text-red-600" />
                    <Input
                      placeholder="Where are you going?"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      onFocus={() => setShowDestLandmarks(true)}
                      className="pl-10"
                    />
                  </div>

                  {showDestLandmarks && (
                    <div className="mt-3 space-y-2 max-h-48 overflow-auto">
                      <p className="text-xs text-gray-600 font-semibold">Popular Landmarks</p>
                      {kogiLandmarks.map((landmark) => (
                        <div
                          key={landmark.name}
                          className="p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-blue-50 transition-colors"
                          onClick={() => handleLandmarkSelect(landmark.name, "destination")}
                        >
                          <p className="font-semibold text-sm">{landmark.name}</p>
                          <p className="text-xs text-gray-600">{landmark.area}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>

                {/* Route Summary */}
                {pickup && destination && (
                  <Card className="p-4 bg-gradient-to-r from-blue-50 to-green-50">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Estimated Time</p>
                        <p className="font-bold flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          12-15 mins
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Distance</p>
                        <p className="font-bold">8.2 km</p>
                      </div>
                    </div>
                  </Card>
                )}

                <Button
                  className="w-full"
                  size="lg"
                  disabled={!pickup || !destination}
                  onClick={handleContinueToFare}
                >
                  Continue to Fare
                </Button>
              </div>
            )}

            {step === "fare" && (
              <div className="space-y-6">
                {/* Route Summary */}
                <Card className="p-4 bg-gray-50">
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full" />
                        <p className="font-semibold">{pickup}</p>
                      </div>
                      <div className="border-l-2 border-gray-300 ml-1.5 h-4" />
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full" />
                        <p className="font-semibold">{destination}</p>
                      </div>
                    </div>
                    <Badge variant="secondary">8.2 km</Badge>
                  </div>
                </Card>

                {/* AI Suggested Fare */}
                <Card className="p-6 border-2 border-blue-500">
                  <div className="flex items-center gap-2 mb-4">
                    <DollarSign className="w-5 h-5 text-blue-600" />
                    <h3 className="font-bold">AI Fair Market Price</h3>
                  </div>
                  <div className="text-center mb-4">
                    <p className="text-4xl font-bold text-blue-600">₦{suggestedFare}</p>
                    <p className="text-sm text-gray-600 mt-1">Based on distance, demand & traffic</p>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-green-600">
                      <TrendingDown className="w-4 h-4" />
                      <span>Low: ₦{lowFare}</span>
                    </div>
                    <div className="flex items-center gap-1 text-orange-600">
                      <TrendingUp className="w-4 h-4" />
                      <span>High: ₦{highFare}</span>
                    </div>
                  </div>
                </Card>

                {/* Smart Fare Slider */}
                <Card className="p-6 bg-gradient-to-br from-blue-50 to-green-50 border-2 border-blue-200">
                  <div className="flex items-center gap-2 mb-4">
                    <Zap className="w-5 h-5 text-blue-600" />
                    <h3 className="font-bold">Smart Bargain</h3>
                    <Badge variant="secondary" className="ml-auto">Interactive</Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-6">
                    Slide to set your fare. Drivers can accept or counter-offer
                  </p>

                  {/* Fare Display */}
                  <motion.div
                    className="text-center mb-6"
                    key={sliderValue[0]}
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                  >
                    <p className={`text-5xl font-bold ${getFareColor(sliderValue[0])}`}>
                      ₦{sliderValue[0]}
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                      {sliderValue[0] < suggestedFare * 0.9 && "Great deal!"}
                      {sliderValue[0] >= suggestedFare * 0.9 && sliderValue[0] <= suggestedFare * 1.1 && "Fair price"}
                      {sliderValue[0] > suggestedFare * 1.1 && "Premium offer"}
                    </p>
                  </motion.div>

                  {/* Interactive Slider */}
                  <div className="mb-6">
                    <Slider
                      value={sliderValue}
                      onValueChange={(value) => {
                        setSliderValue(value);
                        setRiderFare(value[0].toString());
                      }}
                      min={lowFare}
                      max={highFare}
                      step={10}
                      className="mb-3"
                    />
                    <div className="flex items-center justify-between text-xs text-gray-600">
                      <div className="flex items-center gap-1">
                        <TrendingDown className="w-3 h-3 text-green-600" />
                        <span>₦{lowFare}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Zap className="w-3 h-3 text-blue-600" />
                        <span>₦{suggestedFare}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-3 h-3 text-orange-600" />
                        <span>₦{highFare}</span>
                      </div>
                    </div>
                  </div>

                  {/* Quick Select Buttons */}
                  <div className="flex gap-2">
                    <Button
                      variant={sliderValue[0] === lowFare ? "default" : "outline"}
                      size="sm"
                      className="flex-1"
                      onClick={() => {
                        setSliderValue([lowFare]);
                        setRiderFare(lowFare.toString());
                      }}
                    >
                      Low
                    </Button>
                    <Button
                      variant={sliderValue[0] === suggestedFare ? "default" : "outline"}
                      size="sm"
                      className="flex-1"
                      onClick={() => {
                        setSliderValue([suggestedFare]);
                        setRiderFare(suggestedFare.toString());
                      }}
                    >
                      Fair
                    </Button>
                    <Button
                      variant={sliderValue[0] === highFare ? "default" : "outline"}
                      size="sm"
                      className="flex-1"
                      onClick={() => {
                        setSliderValue([highFare]);
                        setRiderFare(highFare.toString());
                      }}
                    >
                      High
                    </Button>
                  </div>
                </Card>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <Button
                    className="w-full"
                    size="lg"
                    onClick={handleConfirmBooking}
                    disabled={!riderFare}
                  >
                    Find Drivers - ₦{riderFare || suggestedFare}
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => setStep("location")}
                  >
                    Back to Location
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
