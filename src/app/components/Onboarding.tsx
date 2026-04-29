import { useState } from "react";
import { Shield, Zap, Heart, MapPin, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { Logo } from "./Logo";
import { motion } from "motion/react";

interface OnboardingProps {
  onComplete: () => void;
}

const slides = [
  {
    icon: MapPin,
    title: "Built for Kogi, by Kogi",
    description: "Experience mobility designed specifically for the Confluence State. Book rides using landmarks you know.",
    color: "from-blue-600 to-blue-700",
    illustration: (
      <div className="relative w-full h-64 flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-green-500/20 rounded-full blur-3xl" />
        <MapPin className="w-32 h-32 text-blue-600 relative z-10" strokeWidth={1.5} />
        <div className="absolute top-1/4 left-1/4 w-16 h-16 bg-green-500 rounded-full animate-pulse opacity-50" />
        <div className="absolute bottom-1/4 right-1/4 w-12 h-12 bg-blue-500 rounded-full animate-pulse opacity-50" />
      </div>
    ),
  },
  {
    icon: Shield,
    title: "Your Safety, Our Priority",
    description: "SOS button, live tracking, audio monitoring, and verified drivers. Ride with confidence every time.",
    color: "from-green-600 to-green-700",
    illustration: (
      <div className="relative w-full h-64 flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-full blur-3xl" />
        <Shield className="w-32 h-32 text-green-600 relative z-10" strokeWidth={1.5} />
        <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-green-400 rounded-full animate-ping opacity-30" />
      </div>
    ),
  },
  {
    icon: Zap,
    title: "Smart, Fast & Affordable",
    description: "Negotiate fares, pay with cash or wallet, and choose from bikes, kekes, cabs, or shared rides.",
    color: "from-blue-600 to-green-600",
    illustration: (
      <div className="relative w-full h-64 flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-green-500/20 rounded-full blur-3xl" />
        <Zap className="w-32 h-32 text-yellow-500 relative z-10 fill-yellow-500" strokeWidth={1.5} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border-4 border-yellow-400/30 rounded-full animate-pulse" />
      </div>
    ),
  },
  {
    icon: Heart,
    title: "Move Kogi Better",
    description: "From Lokoja to Abuja, Ganaja to Campus. Your state, your ride. Let's ride the Confluence together.",
    color: "from-blue-700 to-green-700",
    illustration: (
      <div className="relative w-full h-64 flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-pink-500/20 rounded-full blur-3xl" />
        <Heart className="w-32 h-32 text-red-500 relative z-10 fill-red-500 animate-pulse" strokeWidth={1.5} />
      </div>
    ),
  },
];

export function Onboarding({ onComplete }: OnboardingProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const slide = slides[currentSlide];

  return (
    <div className="size-full bg-white flex flex-col">
      {/* Logo Header */}
      <div className="p-6 border-b border-gray-100">
        <Logo size="md" showTagline />
      </div>

      {/* Slides */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 py-12">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md flex flex-col items-center text-center"
        >
          {/* Illustration */}
          <div className="mb-8">
            {slide.illustration}
          </div>

          {/* Content */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {slide.title}
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              {slide.description}
            </p>
          </div>

          {/* Progress Dots */}
          <div className="flex gap-2 mb-8">
            {slides.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all ${
                  index === currentSlide
                    ? "w-8 bg-gradient-to-r " + slide.color
                    : "w-2 bg-gray-300"
                }`}
              />
            ))}
          </div>

          {/* Action Button */}
          <Button
            size="lg"
            className={`w-full max-w-sm bg-gradient-to-r ${slide.color} text-white hover:opacity-90 transition-opacity`}
            onClick={handleNext}
          >
            {currentSlide < slides.length - 1 ? "Next" : "Get Started"}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>

          {/* Skip Button */}
          {currentSlide < slides.length - 1 && (
            <Button
              variant="ghost"
              className="mt-4"
              onClick={onComplete}
            >
              Skip
            </Button>
          )}
        </motion.div>
      </div>

      {/* Footer */}
      <div className="p-6 text-center border-t border-gray-100">
        <p className="text-xs text-gray-500">
          © 2026 Mega-Tech Solutions LTD. All rights reserved.
        </p>
      </div>
    </div>
  );
}
