"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import Footer from "@/components/navbars/FooterNew";
import {
  initializeUTM,
  getStoredUTM,
  getUTMForAPI,
} from "@/utils/utmPersistence";

// Checkout page logic and API flow aligned with EnglishDemoMetaLP,
// but with prices set to ₹49 / ₹230 and without Facebook Pixel tracking.

export default function RazorpayFrontendCheckout() {
  const router = useRouter();

  // Local state
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    bonusSelected: false,
  });
  const [utmData, setUtmData] = useState({});
  const [loadingMessage, setLoadingMessage] = useState("");
  const [stepsCompleted, setStepsCompleted] = useState({
    payment: false,
  });

  // Pricing (amounts in paise for calculations, sent as STRING to backend APIs)
  // Base trial: ₹49, OTO (with toolkit): ₹230
  const baseAmount = 4900; // ₹49 in paise
  const bonusAmount = 18100; // +₹181 in paise
  const subtotal = baseAmount + (formData.bonusSelected ? bonusAmount : 0);
  const totalAmount = formData.bonusSelected ? 23000 : 4900; // ₹230 or ₹49 in paise
  const discount = 0; // purely visual; keep simple

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isValidPhone = (phone) => /^[6-9]\d{9}$/.test(phone);
  const isFormValid =
    isValidEmail(formData.email) && isValidPhone(formData.phone);

  // Initialize UTM on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const utm = initializeUTM();
      setUtmData(utm);
    }
  }, []);

  // Check payment/slot status on page load and redirect if needed
  useEffect(() => {
    const checkStatusAndRedirect = async () => {
      if (typeof window === "undefined") return;

      try {
        const token =
          localStorage.getItem("TOKEN") || localStorage.getItem("token");
        if (token) {
          // Token exists, user has already paid; booking pages handle rest.
          return;
        }

        const storedFormData = localStorage.getItem("checkoutFormData");
        if (!storedFormData) return;

        const formDataObj = JSON.parse(storedFormData);
        if (!formDataObj.email || !formDataObj.phone) return;

        const signupPayload = {
          phoneNumber: formDataObj.phone,
          email: formDataObj.email,
          countryCode: "+91",
          country: "IN",
          timezone: "Asia/Kolkata",
          ...getUTMForAPI(),
          route:
            Object.keys(getStoredUTM()).length > 0
              ? `https://demo.clapingo.com/checkout?${new URLSearchParams(
                  getStoredUTM(),
                ).toString()}`
              : "https://demo.clapingo.com/checkout",
        };

        const signupRes = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/learner/workshop-signup`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(signupPayload),
          },
        );

        const signupData = await signupRes.json();
        const isDemoPayed = signupData?.isDemoPayed || false;
        const isTrialBooked = signupData?.isTrialBooked || false;

        if (isDemoPayed && isTrialBooked) {
          router.push("/thank-you");
          return;
        } else if (isDemoPayed && !isTrialBooked) {
          if (signupData?.token) {
            localStorage.setItem("TOKEN", signupData.token);
            localStorage.setItem("token", signupData.token);
          }
          if (signupData?.data) {
            localStorage.setItem("learnerID", signupData.data);
          }

          const bonusIncluded = localStorage.getItem("bonus_included");
          const paymentAmount = bonusIncluded === "yes" ? 230 : 49;

          if (paymentAmount === 230) {
            router.push(`/book-demo-oto?paymentAmount=${paymentAmount}`);
          } else {
            router.push(`/book-demo?paymentAmount=${paymentAmount}`);
          }
          return;
        }
      } catch (error) {
        console.error(
          "Error checking payment/slot status on page load:",
          error,
        );
      }
    };

    checkStatusAndRedirect();
  }, [router]);

  // Warn user before leaving if payment is not completed
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (!stepsCompleted.payment) {
        e.preventDefault();
        e.returnValue = "Do not leave this page before completing payment";
        return e.returnValue;
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [stepsCompleted.payment]);

  const loadRazorpayScript = () =>
    new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const handlePayment = async () => {
    setIsLoading(true);

    // Meta Pixel InitiateCheckout — commented out for now
    // if (typeof window !== "undefined" && window.fbq) {
    //   window.fbq("track", "InitiateCheckout", {
    //     currency: "INR",
    //     value: totalAmount / 100,
    //     content_name: formData.bonusSelected
    //       ? "English Demo Meta New + Toolkit"
    //       : "English Demo Meta New",
    //     content_type: "product",
    //     content_ids: [formData.bonusSelected ? "demo_with_toolkit" : "demo_base"],
    //     num_items: formData.bonusSelected ? 2 : 1,
    //   });
    // }

    // Store form data in localStorage for booking/thank-you pages
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "checkoutFormData",
        JSON.stringify({
          email: formData.email,
          phone: formData.phone,
        }),
      );
    }

    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded || !window.Razorpay) {
      alert("Failed to load Razorpay. Please refresh and try again.");
      setIsLoading(false);
      return;
    }

    // 1. Call workshop-signup API
    const signupPayload = {
      phoneNumber: formData.phone,
      email: formData.email,
      countryCode: "+91",
      country: "IN",
      timezone: "Asia/Kolkata",
      ...getUTMForAPI(),
      route:
        Object.keys(getStoredUTM()).length > 0
          ? `https://demo.clapingo.com/checkout?${new URLSearchParams(
              getStoredUTM(),
            ).toString()}`
          : "https://demo.clapingo.com/checkout",
    };

    let learnerID = "";
    let token = "";

    try {
      const signupRes = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/learner/workshop-signup`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(signupPayload),
        },
      );

      const signupData = await signupRes.json();
      toast.success(signupData?.message);

      learnerID = signupData?.data;
      token = signupData?.token;

      if (!learnerID) throw new Error("Learner ID not returned from signup");

      const isDemoPayed = signupData?.isDemoPayed || false;
      const isTrialBooked = signupData?.isTrialBooked || false;

      if (isDemoPayed && isTrialBooked) {
        toast.success(
          "Demo payment is already done and session is already booked",
        );
        router.push("/thank-you");
        setIsLoading(false);
        return;
      } else if (isDemoPayed && !isTrialBooked) {
        toast.success("Demo payment already done");
        const paymentAmount = totalAmount / 100;

        if (paymentAmount === 230) {
          router.push(`/book-demo-oto?amount=${paymentAmount}`);
        } else {
          router.push(`/book-demo?amount=${paymentAmount}`);
        }
        setIsLoading(false);
        return;
      }

      // Persist learner + bonus choice
      localStorage.setItem("learnerID", learnerID);
      localStorage.setItem(
        "bonus_included",
        formData.bonusSelected ? "yes" : "no",
      );
      localStorage.setItem("token", token);
    } catch (error) {
      console.error("❌ Signup API failed:", error);
      alert("Signup failed. Please try again.");
      setIsLoading(false);
      return;
    }

    // 2. Check BDA eligibility
    let isBdaDemo = false;
    if (!token) {
      console.error("No token available for BDA check");
      alert("Unable to verify eligibility. Please try again.");
      setIsLoading(false);
      return;
    }

    try {
      const bdaRes = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/learner/checkForBDA`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "x-access-token": token,
          },
        },
      );

      if (!bdaRes.ok) {
        console.warn("BDA check API returned non-OK status:", bdaRes.status);
        isBdaDemo = false;
      } else {
        const bdaData = await bdaRes.json();
        isBdaDemo = Boolean(bdaData?.data?.isBdaDemo);
      }
    } catch (error) {
      console.error("Error checking BDA eligibility:", error);
      isBdaDemo = false;
    }

    // Store BDA flag for booking pages
    localStorage.setItem("isBdaDemo", String(isBdaDemo));

    // 3. Call Razorpay Order API and proceed to payment
    const orderRes = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/razorpay/capture`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        body: JSON.stringify({
          payment_capture: 1,
          amount: String(totalAmount / 100), // String format for backend API
          currency: "INR",
          txndesc: formData.bonusSelected
            ? "English Demo Meta New + Toolkit"
            : "English Demo Meta New",
          notes: {
            bonus_included: formData.bonusSelected ? "yes" : "no",
            Email: formData.email,
            Number: formData.phone,
            course_name: "English Demo",
            platform: "Meta Ads",
            learnerID,
            amount: String(totalAmount / 100), // String format for API
            paymentDetails: "Demo from web",
            source: "Web",
            subject: "English",
            type: "Demo",
            isBdaDemo: isBdaDemo,
            isUTM: getUTMForAPI().isUTM,
            route:
              Object.keys(getStoredUTM()).length > 0
                ? `https://demo.clapingo.com/checkout?${new URLSearchParams(
                    getStoredUTM(),
                  ).toString()}`
                : "https://demo.clapingo.com/checkout",
          },
          source: "English Demo Meta New",
        }),
      },
    );

    const data = await orderRes.json();
    if (!data?.id) {
      alert("Order creation failed.");
      setIsLoading(false);
      return;
    }

    const rzp = new window.Razorpay({
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: totalAmount, // Razorpay expects amount in paise
      currency: "INR",
      name: "English Demo",
      description: formData.bonusSelected
        ? "English Demo Meta New+ Toolkit"
        : "English Demo Meta New",
      order_id: data.id,
      handler: async function (response) {
        console.log("✅ Payment success, Razorpay response:", response);
        setLoadingMessage("Payment done, redirecting to slot booking...");
        setIsLoading(true);

        // Confirm demo payment only after successful payment
        try {
          const res = await fetch(
            `${process.env.NEXT_PUBLIC_BASE_URL}/api/learner/confirmDemoPayment`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "x-access-token": token,
              },
              body: JSON.stringify({
                transactionId: response?.razorpay_payment_id || "",
                learnerId: learnerID,
              }),
            },
          );

          if (!res.ok) throw new Error("Payment confirmation failed");

          const confirmData = await res.json();
          console.log("✅ Demo payment confirmed:", confirmData);

          // Meta Pixel Purchase — commented out for now
          // if (typeof window !== "undefined" && window.fbq) {
          //   window.fbq("track", "Purchase", {
          //     currency: "INR",
          //     value: totalAmount / 100,
          //     content_name: formData.bonusSelected
          //       ? "English Demo Meta New + Toolkit"
          //       : "English Demo Meta New",
          //     content_type: "product",
          //     content_ids: [formData.bonusSelected ? "demo_with_toolkit" : "demo_base"],
          //     num_items: formData.bonusSelected ? 2 : 1,
          //   });
          // }
        } catch (e) {
          console.warn("confirmDemoPayment call failed", e);
          alert(
            "Payment succeeded but confirmation failed. Please contact support.",
          );
          return;
        }

        // Mark payment as completed
        setStepsCompleted((prev) => ({ ...prev, payment: true }));

        // Ensure token and learnerID are stored
        const storedToken =
          localStorage.getItem("token") || localStorage.getItem("TOKEN");
        if (!storedToken && token) {
          localStorage.setItem("token", token);
          localStorage.setItem("TOKEN", token);
        }

        const storedLearnerID = localStorage.getItem("learnerID");
        if (!storedLearnerID && learnerID) {
          localStorage.setItem("learnerID", learnerID);
        }

        // Prevent BDA fallback in booking pages
        localStorage.setItem("skipBdaFallback", "true");

        const paymentAmount = totalAmount / 100;

        // Short delay before redirect so background calls finish
        await new Promise((r) => setTimeout(r, 350));
        if (paymentAmount === 230) {
          window.location.href = `/book-demo-oto?paymentAmount=${paymentAmount}`;
        } else {
          window.location.href = `/book-demo?paymentAmount=${paymentAmount}`;
        }
      },
      prefill: {
        email: formData.email,
        contact: formData.phone,
      },
      notes: {
        bonus_included: formData.bonusSelected ? "yes" : "no",
        Email: formData.email,
        Number: formData.phone,
        course_name: "English Demo",
        platform: "Meta Ads",
        learnerID,
        amount: String(totalAmount / 100), // String format for API
        isUTM: getUTMForAPI().isUTM,
        route:
          Object.keys(getStoredUTM()).length > 0
            ? `https://demo.clapingo.com/checkout?${new URLSearchParams(
                getStoredUTM(),
              ).toString()}`
            : "https://demo.clapingo.com/checkout",
      },
      theme: {
        color: "#0f172a",
      },
    });

    rzp.open();
    setIsLoading(false);
  };

  return (
    <>
      <Toaster position="top-center" />

      {/* Banner */}
      <div className="fixed top-0 left-0 w-full z-50 bg-black text-center text-xl sm:text-3xl text-yellow-400 font-bold py-4 sm:py-6">
        CONGRATS! YOU ARE JUST ONE STEP AWAY FROM STARTING YOUR ENGLISH LEARNING
        JOURNEY
      </div>

      {/* Form wrapper */}
      <div className="max-w-md mx-auto mt-6 sm:pt-20 pt-32 px-4 pb-6">
        {/* Single-page form with payment */}
        <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
          {/* Header */}
          <div className="bg-[#0f172a] text-white p-4 rounded-xl text-center">
            <div className="flex items-center justify-center">
              <img src="/static/logoNew.webp" className="w-24 h-24" />
            </div>
            <div className="text-2xl font-semibold">English Demo</div>
          </div>

          {/* Tagline */}
          <p className="text-center text-gray-700 font-semibold text-lg">
            Anyone from any field can join our platform.
            <br />
            <span className="text-2xl font-bold">
              Simply Pay <span className="line-through text-red-500">₹929</span>{" "}
              <span className="text-red-600">₹49</span> and Get Started
            </span>
          </p>

          {/* Inputs */}
          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-3 border rounded-lg"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
          {formData.email && !isValidEmail(formData.email) && (
            <p className="text-red-600 text-xs">Enter a valid email address.</p>
          )}

          <input
            type="tel"
            placeholder="Mobile Number (WhatsApp Number)"
            className="w-full p-3 border rounded-lg"
            value={formData.phone}
            maxLength={10}
            onChange={(e) => {
              const onlyDigits = e.target.value.replace(/\D/g, "");
              setFormData({ ...formData, phone: onlyDigits });
            }}
          />
          {formData.phone && !isValidPhone(formData.phone) && (
            <p className="text-red-600 text-xs">
              Enter a valid 10‑digit mobile number.
            </p>
          )}

          {/* Order Summary */}
          <div className="bg-gray-50 p-4 rounded-lg space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-semibold">English Demo</span>
              <span>₹{(baseAmount / 100).toFixed(0)}</span>
            </div>
            {formData.bonusSelected && (
              <div className="flex justify-between text-sm">
                <span className="font-semibold">84% OF CUSTOMERS CHOICE</span>
                <span>₹{(bonusAmount / 100).toFixed(0)}</span>
              </div>
            )}
            <hr className="border-gray-300 my-2" />
            <div className="flex justify-between text-sm font-semibold">
              <span>Subtotal</span>
              <span>₹{(subtotal / 100).toFixed(0)}</span>
            </div>
            <div className="flex justify-between text-sm text-green-600">
              <span className="font-semibold">Discount</span>
              <span>-₹{(discount / 100).toFixed(0)}</span>
            </div>
            <hr className="border-gray-300 my-2" />
            <div className="flex justify-between font-bold text-lg">
              <span>Total Payable</span>
              <span>₹{(totalAmount / 100).toFixed(0)}</span>
            </div>
          </div>

          {/* Upsell / bonus list */}
          <div className="text-sm space-y-2 p-4 rounded-lg border-2 bg-yellow-100 border-yellow-400">
            <p className="text-lg font-bold animate-pulse">
              📢 Do not miss out on this deal 👇👇
            </p>
            <ul className="list-disc list-inside text-gray-700 font-semibold">
              <li>💸 100+ secret interview questions (₹1,999)</li>
              <li>⚡ 1000+ Excel, PPT, Word templates (₹2,999)</li>
              <li>🚀 LinkedIn Personal Brand Builder Handbook (₹2,499)</li>
              <li>📊 100+ implementable productivity hacks (₹999)</li>
              <li>
                📑 The Ultimate Interview Prep Handbook + ATS Resume Guide
              </li>
            </ul>
          </div>

          {/* Bonus checkbox */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.bonusSelected}
              onChange={(e) =>
                setFormData({ ...formData, bonusSelected: e.target.checked })
              }
              className="w-5 h-5"
            />
            <span className="animate-pulse font-bold">
              👉 Yes, I will take it at 98% off
            </span>
          </label>

          {/* Security & Privacy Assurances */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
              {/* Data Safety - PCI DSS */}
              <div className="text-center">
                <div className="bg-white p-3 rounded-lg mb-2 border border-teal-200">
                  <div className="text-sm font-bold text-teal-700 mb-1">
                    PCI
                  </div>
                  <div className="text-[10px] text-white bg-teal-600 px-2 py-1 rounded inline-block">
                    DSS COMPLIANT
                  </div>
                </div>
                <p className="text-xs text-gray-700 font-medium">
                  Your Data is Safe With Us
                </p>
              </div>

              {/* Privacy Protection */}
              <div className="text-center">
                <div className="bg-gray-800 p-3 rounded-lg mb-2 flex items-center justify-center h-12">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <p className="text-xs text-gray-700 font-medium">
                  We Protect Your Privacy
                </p>
              </div>

              {/* Satisfaction Guarantee */}
              <div className="text-center">
                <div className="bg-gray-800 p-3 rounded-lg mb-2 flex items-center justify-center h-12">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <p className="text-xs text-gray-700 font-medium">
                  100% Satisfaction Guaranteed
                </p>
              </div>

              {/* Secure Transaction - SSL */}
              <div className="text-center">
                <div className="bg-green-600 p-2 rounded-lg mb-2 relative h-12 flex flex-col items-center justify-center">
                  <div className="text-[9px] text-white font-bold leading-tight">
                    SSL SECURE
                  </div>
                  <div className="text-[9px] text-white leading-tight">
                    CONNECTION
                  </div>
                </div>
                <p className="text-xs text-red-600 font-bold">
                  100% Secure Transaction.
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-600 text-center mt-3">
              Your credit card information is never stored in any way. We
              respect your privacy.
            </p>
          </div>

          {/* Pay button */}
          <button
            onClick={handlePayment}
            disabled={isLoading || !isFormValid}
            className={`w-full py-3 rounded-lg font-semibold text-white transition text-lg
              ${
                isLoading || !isFormValid
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-green-700 hover:bg-green-600"
              }`}
          >
            {isLoading
              ? "Processing…"
              : `Pay ₹${(totalAmount / 100).toFixed(0)}`}
          </button>

          <p className="text-xs text-center text-gray-500">
            Powered by <strong>Razorpay</strong>
          </p>
        </div>
      </div>

      {/* Loading Overlay */}
      {isLoading && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "2rem 3rem",
              borderRadius: "8px",
              boxShadow: "0 2px 16px rgba(0,0,0,0.2)",
              textAlign: "center",
              fontSize: "1.2rem",
              fontWeight: "bold",
            }}
          >
            {loadingMessage || "Processing..."}
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer />
    </>
  );
}
