"use client";

import { useEffect } from "react";
import { initializeUTM } from "@/utils/utmPersistence";
import { useFreeDemoFlow } from "@/context/FreeDemoFlowContext";
import { isFreeDemoFlowEnabled } from "@/utils/freeDemoFlow";

export default function HeroCTA() {
  const demoCtx = useFreeDemoFlow();

  useEffect(() => {
    requestAnimationFrame(() => {
      initializeUTM();
    });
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
    <div>
      <button
        onClick={handleCtaClick}
        className="animate-float text-white font-bold py-4 sm:py-5 px-8 sm:px-10 rounded-xl text-xl sm:text-2xl lg:text-3xl transition-all duration-300 shadow-lg cursor-pointer hover:shadow-xl hover:opacity-95"
        style={{ 
          backgroundColor: '#46B97C',
          boxShadow: '0 4px 14px 0 rgba(70, 185, 124, 0.4)'
        }}
        aria-label={freeDemo ? "Book your free English demo" : "Register for Clapingo trial at ₹49"}
      >
        {freeDemo ? "Book free demo" : "Register Now at just ₹49/-"}
        <span className="block text-sm sm:text-base lg:text-lg font-normal mt-1 opacity-95">
          {freeDemo
            ? "Limited slots — reserve yours now"
            : "(Offer Valid Only For Limited People)"}
        </span>
      </button>
    </div>
  );
}

