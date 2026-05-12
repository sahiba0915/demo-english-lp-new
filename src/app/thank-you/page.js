"use client";
import { useEffect } from "react";
import TopNav from "@/components/navbars/TopNav";
import Footer from "@/components/navbars/FooterNew";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { clearUTMData } from "@/utils/utmPersistence";
import { DEMO_BOOKING_BDA_ONLY_KEY } from "@/utils/freeDemoFlow";

export default function ThankYou() {
  // Determine if we're in dev environment (kept for parity, even if not used in UI)
  const IS_DEV_BASE = (process.env.NEXT_PUBLIC_BASE_URL || "").startsWith(
    "https://dev.clapingo.com"
  );
  const loginBaseUrl = IS_DEV_BASE
    ? "https://customer-web-git-staging-clapingo.vercel.app"
    : "https://clapingo.com";
  const loginUrl = `${loginBaseUrl}/login`;

  useEffect(() => {
    // Clear UTM data when user reaches thank-you page
    clearUTMData();

    // Clean up booking-related flags for next sessions (aligned with EnglishDemoMetaLP)
    if (typeof window !== "undefined") {
      localStorage.removeItem("isBDADemo");
      localStorage.removeItem("isBdaDemo");
      localStorage.removeItem("skipBdaFallback");
      localStorage.removeItem("checkoutFormData");
      localStorage.removeItem(DEMO_BOOKING_BDA_ONLY_KEY);
    }
  }, []);

  return (
    <>
      <TopNav />
      <div className="min-h-screen bg-[#f8f9fa] flex flex-col items-center justify-center px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <FontAwesomeIcon
              icon={faCheck}
              className="fa-solid fa-circle-check text-4xl bg-teal-600 rounded-full p-8 text-white"
            />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Thank You for Booking!
          </h1>
          <p className="text-lg text-gray-700 mb-8">
            We&lsquo;re excited to help you improve your English speaking
            skills.
          </p>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              What&lsquo;s Next?
            </h2>
            <ul className="text-left space-y-3 text-gray-700">
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-teal-600 mr-2 mt-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="ml-3">
                  You&apos;ll get the booking updates on your registered mobile
                  number.
                </span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-teal-600 mr-2 mt-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                Prepare for your session by thinking about your English learning
                goals
              </li>
            </ul>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
