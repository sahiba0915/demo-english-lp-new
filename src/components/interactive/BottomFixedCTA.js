"use client";

import { useEffect, useState } from "react";
import { initializeUTM } from "@/utils/utmPersistence";
import { useFreeDemoFlow } from "@/context/FreeDemoFlowContext";
import { isFreeDemoFlowEnabled } from "@/utils/freeDemoFlow";

export default function BottomFixedCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const demoCtx = useFreeDemoFlow();

  useEffect(() => {
    requestAnimationFrame(() => {
      initializeUTM();
    });

    // Show CTA after user scrolls down 300px
    const handleScroll = () => {
      const scrollPosition = window.scrollY || window.pageYOffset;
      setIsVisible(scrollPosition > 300);
    };

    window.addEventListener("scroll", handleScroll);
    // Check initial scroll position
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleCtaClick = () => {
    requestAnimationFrame(() => {
      if (isFreeDemoFlowEnabled() && demoCtx?.openSignupModal) {
        demoCtx.openSignupModal();
        return;
      }
      const utms = JSON.parse(localStorage.getItem("utm_data") || "{}");
      const queryString = new URLSearchParams(utms).toString();
      window.location.href = `/checkout${queryString ? `?${queryString}` : ""}`;
    });
  };

  const freeDemo = isFreeDemoFlowEnabled();

  return (
    <div 
      className={`fixed bottom-0 left-0 right-0 z-50 bg-white shadow-2xl border-t transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
      style={{ borderColor: '#E2E8F0' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          {/* Left Side: Urgency Message */}
          <div className="flex items-center justify-center sm:justify-start flex-shrink-0">
            <span className="text-base sm:text-lg md:text-xl font-bold">
              <span className="text-red-600">Almost Full</span>{" "}
              <span className="text-pink-500">Only 7 Seats Left</span>
            </span>
          </div>

          {/* Right Side: CTA Button */}
          <button
            onClick={handleCtaClick}
            className="animate-float book-btn w-full sm:w-auto text-white font-bold py-3 sm:py-3.5 px-6 sm:px-8 rounded-lg text-base sm:text-lg md:text-xl transition-all duration-300 shadow-lg flex items-center justify-center gap-2 min-w-[240px] sm:min-w-[280px] hover:opacity-90"
            style={{ backgroundColor: '#22C55E' }}
            aria-label={freeDemo ? "Book your free English demo" : "Register for Clapingo trial at ₹49"}
          >
            {freeDemo ? "Book free demo" : "Register Now At Just ₹49/-"}
          </button>
        </div>
      </div>
    </div>
  );
}


