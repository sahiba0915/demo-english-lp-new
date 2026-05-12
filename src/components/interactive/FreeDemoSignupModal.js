"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useFreeDemoFlow } from "@/context/FreeDemoFlowContext";
import {
  getStoredUTM,
  getUTMForAPI,
} from "@/utils/utmPersistence";
import {
  DEMO_BOOKING_BDA_ONLY_KEY,
  isFreeDemoFlowEnabled,
} from "@/utils/freeDemoFlow";

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const isValidPhone = (phone) => /^[6-9]\d{9}$/.test(phone);

export default function FreeDemoSignupModal() {
  const router = useRouter();
  const ctx = useFreeDemoFlow();
  const open = ctx?.signupModalOpen ?? false;
  const closeSignupModal = ctx?.closeSignupModal;

  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const isFormValid = isValidEmail(email) && isValidPhone(phone);

  if (!isFreeDemoFlowEnabled() || !ctx) {
    return null;
  }

  const buildSignupRoute = () => {
    if (typeof window === "undefined") return "";
    const utm = getStoredUTM();
    const base = `${window.location.origin}${window.location.pathname || "/"}`;
    if (Object.keys(utm).length > 0) {
      return `${base}?${new URLSearchParams(utm).toString()}`;
    }
    return base;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid || isLoading) return;

    setIsLoading(true);

    // Meta Pixel tracking — commented out for now
    // if (typeof window !== "undefined" && window.fbq) {
    //   window.fbq("track", "InitiateCheckout", {
    //     currency: "INR",
    //     value: 0,
    //     content_name: "English Demo Meta New (free demo)",
    //     content_type: "product",
    //     content_ids: ["demo_base"],
    //     num_items: 1,
    //   });
    // }

    localStorage.setItem(
      "checkoutFormData",
      JSON.stringify({
        email,
        phone,
      })
    );

    const signupPayload = {
      phoneNumber: phone,
      email,
      countryCode: "+91",
      country: "IN",
      timezone: "Asia/Kolkata",
      ...getUTMForAPI(),
      route: buildSignupRoute(),
    };

    let learnerID = "";
    let token = "";

    try {
      const signupRes = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/learner/workshop-signup`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(signupPayload),
        }
      );

      const signupData = await signupRes.json();
      if (!signupRes.ok) {
        throw new Error(signupData?.message || "Signup failed");
      }

      toast.success(signupData?.message || "Signed up successfully");

      learnerID = signupData?.data;
      token = signupData?.token;

      if (!learnerID) throw new Error("Learner ID not returned from signup");

      const isDemoPayed = signupData?.isDemoPayed || false;
      const isTrialBooked = signupData?.isTrialBooked || false;

      if (isDemoPayed && isTrialBooked) {
        toast.success(
          "Demo is already confirmed and a session is booked for you."
        );
        closeSignupModal?.();
        router.push("/thank-you");
        setIsLoading(false);
        return;
      }
      if (isDemoPayed && !isTrialBooked) {
        toast.success("Continuing to book your slot…");
        localStorage.setItem("learnerID", learnerID);
        localStorage.setItem("bonus_included", "no");
        if (token) {
          localStorage.setItem("TOKEN", token);
          localStorage.setItem("token", token);
        }
        localStorage.setItem("isBdaDemo", "true");
        localStorage.setItem(DEMO_BOOKING_BDA_ONLY_KEY, "true");
        closeSignupModal?.();
        setIsLoading(false);
        router.push(`/book-demo?paymentAmount=49`);
        return;
      }

      localStorage.setItem("learnerID", learnerID);
      localStorage.setItem("bonus_included", "no");
      if (token) {
        localStorage.setItem("TOKEN", token);
        localStorage.setItem("token", token);
      }
    } catch (err) {
      console.error("Free demo signup failed:", err);
      toast.error(err?.message || "Signup failed. Please try again.");
      setIsLoading(false);
      return;
    }

    if (!token) {
      toast.error("Unable to continue. Please try again.");
      setIsLoading(false);
      return;
    }

    try {
      const confirmRes = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/learner/confirmDemoPayment`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-access-token": token,
          },
          body: JSON.stringify({
            transactionId: "FREE_DEMO",
            learnerId: learnerID,
          }),
        }
      );

      if (!confirmRes.ok) {
        const errBody = await confirmRes.json().catch(() => ({}));
        throw new Error(errBody?.message || "Could not confirm demo");
      }
    } catch (err) {
      console.error("confirmDemoPayment failed:", err);
      toast.error(
        err?.message || "Confirmation failed. Please try again or contact support."
      );
      setIsLoading(false);
      return;
    }

    localStorage.setItem("isBdaDemo", "true");
    localStorage.setItem(DEMO_BOOKING_BDA_ONLY_KEY, "true");
    localStorage.removeItem("skipBdaFallback");

    // if (typeof window !== "undefined" && window.fbq) {
    //   window.fbq("track", "Purchase", {
    //     currency: "INR",
    //     value: 0,
    //     content_name: "English Demo Meta New (free demo)",
    //     content_type: "product",
    //     content_ids: ["demo_base"],
    //     num_items: 1,
    //   });
    // }

    closeSignupModal?.();
    setIsLoading(false);
    router.push(`/book-demo?paymentAmount=0`);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="free-demo-modal-title"
    >
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-[#0f172a] text-white p-4 rounded-t-xl flex justify-between items-center gap-2">
          <h2 id="free-demo-modal-title" className="text-lg font-semibold">
            Book your free demo
          </h2>
          <button
            type="button"
            onClick={() => !isLoading && closeSignupModal?.()}
            className="text-white/90 hover:text-white text-2xl leading-none px-1"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <p className="text-sm text-gray-600 text-center">
            Enter your details to reserve a free 1-on-1 English demo session.
          </p>

          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-3 border rounded-lg"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
            autoComplete="email"
          />
          {email && !isValidEmail(email) && (
            <p className="text-red-600 text-xs">Enter a valid email address.</p>
          )}

          <input
            type="tel"
            placeholder="Mobile Number (WhatsApp Number)"
            className="w-full p-3 border rounded-lg"
            value={phone}
            maxLength={10}
            onChange={(e) => {
              const onlyDigits = e.target.value.replace(/\D/g, "");
              setPhone(onlyDigits);
            }}
            disabled={isLoading}
            autoComplete="tel"
          />
          {phone && !isValidPhone(phone) && (
            <p className="text-red-600 text-xs">
              Enter a valid 10‑digit mobile number.
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading || !isFormValid}
            className={`w-full py-3 rounded-lg font-semibold text-white text-lg transition
              ${
                isLoading || !isFormValid
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-green-700 hover:bg-green-600"
              }`}
          >
            {isLoading ? "Processing…" : "Book free demo"}
          </button>
        </form>
      </div>
    </div>
  );
}
