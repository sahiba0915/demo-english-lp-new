"use client";

import { useEffect } from "react";
import { FaBriefcase, FaBuilding, FaGraduationCap, FaUsers } from "react-icons/fa";
import { initializeUTM } from "@/utils/utmPersistence";
import { useFreeDemoFlow } from "@/context/FreeDemoFlowContext";
import { isFreeDemoFlowEnabled } from "@/utils/freeDemoFlow";

export default function TargetAudienceSection() {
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

  const audiences = [
    {
      icon: FaBriefcase,
      title: "Working Professionals",
      description: "Who want to overcome shyness, fear of speaking in the public or meetings with clients.",
    },
    {
      icon: FaBuilding,
      title: "Business Owners",
      description: "Who work with international clients & customers and want to understand native speakers.",
    },
    {
      icon: FaGraduationCap,
      title: "Students",
      description: "Who want to learn English for career growth, to travel abroad for higher education, or crack competitive exam interviews.",
    },
    {
      icon: FaUsers,
      title: "Parents",
      description: "Who want to remove hesitation when speaking at PTA meetings or with their children in English due to education in non-English medium schools.",
    },
  ];

  return (
    <section className="relative py-12 sm:py-16 lg:py-20 overflow-hidden" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-12">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-8 sm:mb-10 text-center" style={{ color: '#0F172A' }}>
          Who Should Take The Clapingo Trial
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-6xl mx-auto mb-12">
          {audiences.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.title}
                className="bg-[#F9FAFB] rounded-xl p-5 sm:p-6 shadow-md hover:shadow-lg transition-all duration-200"
              >
                <div className="flex flex-col items-start">
                  <div className="mb-3" style={{ color: '#46B97C' }}>
                    <IconComponent className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold mb-2" style={{ color: '#0F172A' }}>
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed" style={{ color: '#64748B' }}>
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12">
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-6" style={{ color: '#0F172A' }}>
            Try CLAPINGO Risk-Free!
          </h3>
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
      </div>
    </section>
  );
}


