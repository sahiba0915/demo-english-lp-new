"use client";
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import { initializeUTM, getUTMForAPI } from "@/utils/utmPersistence";
import { DEMO_BOOKING_BDA_ONLY_KEY } from "@/utils/freeDemoFlow";

const BookPage = () => {
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return today.toLocaleDateString("en-CA"); // YYYY-MM-DD
  });
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [bonusIncluded, setBonusIncluded] = useState(null);
  const [slotsLoading, setSlotsLoading] = useState(true);
  const [totalSlots, setTotalSlots] = useState(0);
  const [visibleSlotsCount, setVisibleSlotsCount] = useState(6);
  const [isBdaSession, setIsBdaSession] = useState(false);
  const [bdaCheckComplete, setBdaCheckComplete] = useState(false); // Track if BDA eligibility check is complete
  const beforeUnloadHandlerRef = useRef(null);
  const visibilityHandlerRef = useRef(null);
  const forcedSlotTypeRef = useRef(null); // Track forced slot type: 'normal' or 'bda' (for consistency after fallback)


  const [amount, setAmount] = useState(0);
  const [stepsCompleted, setStepsCompleted] = useState({
    formFillup: true, // User reached booking page, so form is filled
    payment: false, // Will be set to true if amount exists
    booking: false, // Will be set to true when booking succeeds
  });

  useEffect(() => {
    const setupAmount = () => {
      if (typeof window === "undefined") return;

      const params = new URLSearchParams(window.location.search);
      // look for ?amount= or ?paymentAmount=
      const amt = params.get("amount") || params.get("paymentAmount");
      const finalAmt = amt ? parseFloat(amt) : 0;
      setAmount(finalAmt);

      // Mark payment as completed if amount exists
      if (finalAmt > 0) {
        setStepsCompleted((prev) => ({ ...prev, payment: true }));
      }
      
      // NOTE: Purchase event is now fired from checkout page after backend confirmation
      // No longer firing Purchase event here to prevent over-reporting
      console.log("✅ Booking page loaded with payment amount:", finalAmt);
    };

    setupAmount();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem(DEMO_BOOKING_BDA_ONLY_KEY) === "true") {
      setStepsCompleted((prev) => ({ ...prev, payment: true }));
    }
  }, []);

  const formatTimeToIST = (timeStr, dateStr) => {
    if (!timeStr) return "";

    let utcDate = null;

    if (timeStr.includes("T")) {
      // Full ISO string coming from API (already in UTC)
      utcDate = new Date(timeStr);
    } else if (dateStr) {
      const [year, month, day] = dateStr.split("-");
      const [hour, minute = "0"] = timeStr.split(":");
      utcDate = new Date(Date.UTC(+year, +month - 1, +day, +hour, +minute));
    }

    if (!utcDate || Number.isNaN(utcDate.getTime())) return "";

    return utcDate.toLocaleTimeString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  useEffect(() => {
    // Initialize UTM data
    initializeUTM();
    
    // 1. Mark this session as active
    sessionStorage.setItem("justRefreshed", "true");

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        // If user is leaving AND it's not a refresh (sessionStorage was cleared)
        const refreshed = sessionStorage.getItem("justRefreshed");
        if (!refreshed) {
          // Clear localStorage keys on tab close/window close
          localStorage.removeItem("learnerID");
          localStorage.removeItem("TOKEN");
          localStorage.removeItem("bonus_included");
        }

        // Clear the sessionStorage flag on page hide
        sessionStorage.removeItem("justRefreshed");
      }
    };
    visibilityHandlerRef.current = handleVisibilityChange;

    // Warn user before leaving if booking is not completed
    const handleBeforeUnload = (e) => {
      if (!stepsCompleted.booking) {
        e.preventDefault();
        e.returnValue = "Do not leave this page before completing all the 3 steps";
        return e.returnValue;
      }
    };
    beforeUnloadHandlerRef.current = handleBeforeUnload;

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [stepsCompleted.booking]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedBonus = localStorage.getItem("bonus_included");
      setBonusIncluded(storedBonus);
    }
  }, []);

  // Normalize localStorage keys and backfill learnerID from USER
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const lowerToken = localStorage.getItem("token");
      if (lowerToken && !localStorage.getItem("TOKEN")) {
        localStorage.setItem("TOKEN", lowerToken);
      }
      if (lowerToken) {
        localStorage.removeItem("token");
      }

      const lowerUser = localStorage.getItem("user");
      if (lowerUser && !localStorage.getItem("USER")) {
        localStorage.setItem("USER", lowerUser);
      }
      if (lowerUser) {
        localStorage.removeItem("user");
      }

      if (!localStorage.getItem("learnerID")) {
        const userStr = localStorage.getItem("USER") || localStorage.getItem("user");
        if (userStr) {
          try {
            const u = JSON.parse(userStr);
            const possibleId = u?._id || u?.learnerId || u?.learner?._id;
            if (possibleId) {
              localStorage.setItem("learnerID", String(possibleId));
            }
          } catch (_) {}
        }
      }
    } catch (_) {}
  }, []);

  // Check if user has token on page load - if not, redirect to checkout
  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const token = localStorage.getItem("TOKEN") || localStorage.getItem("token");
    
    if (!token) {
      toast.error("Please complete payment first to book a session.");
      router.push("/checkout");
    }
  }, [router]);

  const SUBJECT = "English";
  const FOR_KIDS = false;
  const SESSION_TYPE = "Demo";
  const DURATION = 15;
  const TIMEZONE = "Asia/Calcutta";
  const BDA_DURATION = 30;
  const BDA_TIMEZONE = "Asia/Kolkata";
  const IS_DEV_BASE = (process.env.NEXT_PUBLIC_BASE_URL || "").startsWith("https://dev.clapingo.com");

  // Get BDA eligibility from localStorage (set during checkout)
  const getBdaEligibility = () => {
    if (typeof window === "undefined") return false;
    const storedValue = localStorage.getItem("isBdaDemo");
    return storedValue === "true";
  };

  // API configuration
  const sessionApis = {
    bookedPseudoSession: {
      url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/session/bookSlot`,
      method: "POST",
    },
  };
  const getToken = () =>
    (typeof window !== "undefined" && (localStorage.getItem("TOKEN") || localStorage.getItem("token"))) || "";
  const getRedirectUrl = () => {
    try {
      const base = process.env.NEXT_PUBLIC_BASE_URL || "";
      const token = localStorage.getItem("TOKEN") || "";
      const user = localStorage.getItem("USER") || "";
      const params = new URLSearchParams();
      if (token) params.set("token", token);
      if (user) params.set("user", user);
      const isDev = base.includes("dev.clapingo.com");
      const dest = isDev
        ? "https://customer-web-git-staging-clapingo.vercel.app/login"
        : "https://clapingo.com/login";
      return dest;
    } catch (_) {
      return "https://clapingo.com";
    }
  };

  // API request helper
  const apiReq = async (url, method, data) => {
    const token = getToken();
    const isBookSlot = url?.includes("/api/session/bookSlot");
    const payload = isBookSlot ? { ...data } : token ? { ...data, token } : { ...data };
    return await axios({
      url,
      method,
      data: payload,
      headers: {
        "Content-Type": "application/json",
        ...(isBookSlot && token ? { "x-access-token": token } : {}),
      },
    });
  };

  const safeRedirectThankYou = () => {
    try {
      window.onbeforeunload = null;
      if (beforeUnloadHandlerRef.current) {
        window.removeEventListener("beforeunload", beforeUnloadHandlerRef.current);
      }
      if (visibilityHandlerRef.current) {
        document.removeEventListener("visibilitychange", visibilityHandlerRef.current);
      }
      // Clear localStorage to prevent back navigation and re-booking
      localStorage.removeItem("learnerID");
      localStorage.removeItem("TOKEN");
      localStorage.removeItem("token");
      localStorage.removeItem("bonus_included");
      localStorage.removeItem("USER");
      localStorage.removeItem("user");
      localStorage.removeItem(DEMO_BOOKING_BDA_ONLY_KEY);
    } catch (_) {}
    router.push("/thank-you");
  };

  // BookedPseudoSession API function
  const BookedPseudoSession = async (data, onSuccess, onError) => {
    try {
      const { url, method } = sessionApis.bookedPseudoSession;
      const res = await apiReq(url, method, data);

      if (res.status === 200) {
        onSuccess(res.data);
      } else {
        onError(res.data?.message || "Failed to book session");
      }

      return res;
    } catch (error) {
      if (error.name === "AbortError") {
        onError("API time out !");
        return;
      }
      const serverMessage = error?.response?.data?.message;
      const fallbackMessage = error?.message || `Error:${error.name}`;
      onError(serverMessage || fallbackMessage);
      return serverMessage || fallbackMessage;
    }
  };

  // Initialize BDA eligibility from localStorage (set during checkout)
  useEffect(() => {
    const initializeBdaCheck = () => {
      const bdaOnly =
        typeof window !== "undefined" &&
        localStorage.getItem(DEMO_BOOKING_BDA_ONLY_KEY) === "true";
      if (bdaOnly) {
        setIsBdaSession(true);
        forcedSlotTypeRef.current = "bda";
        setBdaCheckComplete(true);
        return;
      }
      const isBda = getBdaEligibility();
      setIsBdaSession(isBda);
      setBdaCheckComplete(true); // Mark BDA check as complete
    };
    initializeBdaCheck();
  }, []);

  useEffect(() => {
    const bdaOnly =
      typeof window !== "undefined" &&
      localStorage.getItem(DEMO_BOOKING_BDA_ONLY_KEY) === "true";
    if (!bdaOnly) {
      forcedSlotTypeRef.current = null;
    } else {
      forcedSlotTypeRef.current = "bda";
    }
    
    const fetchRegularSlots = async () => {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/teacher/getAvailableSlots`,
        {
          duration: DURATION,
          forkids: FOR_KIDS,
          sessionDate: selectedDate,
          sessionType: SESSION_TYPE,
          subject: SUBJECT,
          showPseudoSlots: true,
        }
      );

      const rawSlots = res.data.teacherSlots || [];
      const totalSlotsForDay = res?.data?.totalSlotsForDay ?? 0;
      setTotalSlots(totalSlotsForDay);
      const formatToAmPm = (timeStr) => {
        const [hour, minute] = timeStr.split(":");
        const date = new Date();
        date.setHours(+hour);
        date.setMinutes(+minute);
        return date.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        });
      };

      const formattedSlots = rawSlots
        .filter((slot) => {
          const now = new Date(); // local time (IST)
          const selectedDateObj = new Date(`${selectedDate}T00:00:00`);

          // Show every slot if the date is not today
          if (selectedDateObj.toDateString() !== now.toDateString()) return true;

          // Always show pseudo slots regardless of time
          if (slot.psudoSlot) {
            return true;
          }

          const slotUtcMs = Date.parse(`${selectedDate}T${slot.startTime}:00Z`);
          const nowUtcMs = Date.now();

          // Keep a 2‑min buffer
          return slotUtcMs > nowUtcMs + 2 * 60_000;
        })
        .map((slot) => ({
          startTime: slot.startTime,
          endTime: slot.endTime,
          label: `${formatToAmPm(slot.startTime)} - ${formatToAmPm(slot.endTime)}`,
          psudoSlot: slot.psudoSlot || false,
        }));

      setSlots(formattedSlots);
      // Check if there are real available slots (not just pseudo slots)
      // Consider slots available if totalSlotsForDay > 0 OR if there are slots with availableSlots > 0
      const hasRealSlots = totalSlotsForDay > 0 || rawSlots.some(slot => (slot.availableSlots ?? 0) > 0);
      return hasRealSlots;
    };

    const fetchBdaSlots = async (token) => {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/teacher/getAvailableSlotsForBDA`,
        {
          sessionDate: selectedDate,
          subject: SUBJECT,
          duration: BDA_DURATION,
        },
        {
          headers: {
            "Content-Type": "application/json",
            "x-access-token": token || "",
          },
        }
      );

      const responseData = res.data || {};
      const teacherSlots = Array.isArray(responseData.teacherSlots)
        ? responseData.teacherSlots
        : [];
      const fallbackWorkshops = Array.isArray(responseData.data)
        ? responseData.data
        : [];

      if (teacherSlots.length > 0) {
        const availableTeacherSlots = teacherSlots.filter(
          (slot) => (slot.availableSlots ?? 0) > 0
        );

        const formattedTeacherSlots = availableTeacherSlots.map((slot, idx) => {
          const startTimeUTC = slot.startTimeUTC || slot.startTime;
          const endTimeUTC = slot.endTimeUTC || slot.endTime;
          const slotId = slot.id || slot._id || `${startTimeUTC}-${idx}`;
          const teacherIds =
            (Array.isArray(slot.teacherIds) && slot.teacherIds.length > 0
              ? slot.teacherIds
              : slot.teacherId
              ? [slot.teacherId]
              : [])
            || [];
          const teacherIdsFromTeachers =
            Array.isArray(slot.teachers) && slot.teachers.length > 0
              ? slot.teachers
                  .map((t) => t?.teacherId)
                  .filter(Boolean)
              : [];
          const combinedTeacherIds =
            teacherIds.length > 0
              ? teacherIds
              : teacherIdsFromTeachers;

          return {
            id: slotId,
            startTime: startTimeUTC,
            endTime: endTimeUTC,
            workshopDate: slot.workshopDate || startTimeUTC || selectedDate,
            startTimeIST: slot.startTimeIST,
            endTimeIST: slot.endTimeIST,
            availableSlots: slot.availableSlots,
            teacherIds: combinedTeacherIds,
            label:
              slot.startTimeIST && slot.endTimeIST
                ? `${formatTimeToIST(slot.startTimeIST)} - ${formatTimeToIST(slot.endTimeIST)}`
                : `${formatTimeToIST(startTimeUTC, selectedDate)} - ${formatTimeToIST(
                    endTimeUTC,
                    selectedDate
                  )}`,
          };
        });

        setSlots(formattedTeacherSlots);
        setTotalSlots(responseData.totalSlotsForDay ?? formattedTeacherSlots.length);
        return formattedTeacherSlots.length > 0;
      } else {
        const formattedFallbackSlots = fallbackWorkshops.map((workshop) => ({
          id: workshop._id,
          startTime: workshop.startTime,
          endTime: workshop.endTime,
          teacherIds:
            Array.isArray(workshop.teacherIds) && workshop.teacherIds.length > 0
              ? workshop.teacherIds
              : workshop.teacherId
              ? [workshop.teacherId]
              : [],
          title: workshop.title,
          type: workshop.type,
          label: `${formatTimeToIST(workshop.startTime, selectedDate)} - ${formatTimeToIST(
            workshop.endTime,
            selectedDate
          )}`,
          workshopDate: workshop.workshopDate,
          workshopDuration: `${BDA_DURATION}min`,
        }));

        setSlots(formattedFallbackSlots);
        setTotalSlots(formattedFallbackSlots.length);
        return formattedFallbackSlots.length > 0;
      }
    };

    const fetchSlots = async () => {
      // Wait for BDA eligibility check to complete before fetching slots
      if (!bdaCheckComplete) {
        return;
      }
      
      let loadingToastId;
      const token = getToken();
      
      // Don't call slot APIs if no token exists
      if (!token) {
        setSlotsLoading(false);
        setSlots([]);
        setTotalSlots(0);
        return;
      }

      const bdaOnlyDemo =
        typeof window !== "undefined" &&
        localStorage.getItem(DEMO_BOOKING_BDA_ONLY_KEY) === "true";

      if (bdaOnlyDemo) {
        let bdaToastId;
        try {
          setSlotsLoading(true);
          bdaToastId = toast.loading("Loading slots...");
          const hasSlots = await fetchBdaSlots(token);
          if (bdaToastId) toast.dismiss(bdaToastId);
          toast.success(hasSlots ? "Slots updated" : "No slots available");
        } catch (error) {
          try { if (bdaToastId) toast.dismiss(bdaToastId); } catch {}
          toast.error(error?.response?.data?.message || "Failed to load slots");
        } finally {
          setSlotsLoading(false);
        }
        return;
      }
      
      try {
        setSlotsLoading(true);
        loadingToastId = toast.loading("Loading slots...");

        // If we've previously fallen back, use only the slot type we fell back to (for consistency)
        if (forcedSlotTypeRef.current === 'normal') {
          const hasSlots = await fetchRegularSlots();
          if (loadingToastId) toast.dismiss(loadingToastId);
          toast.success(hasSlots ? "Slots updated" : "No slots available");
          setSlotsLoading(false);
          return;
        } else if (forcedSlotTypeRef.current === 'bda') {
          const hasSlots = token ? await fetchBdaSlots(token) : false;
          if (loadingToastId) toast.dismiss(loadingToastId);
          toast.success(hasSlots ? "Slots updated" : "No slots available");
          setSlotsLoading(false);
          return;
        }

        // Use the isBdaSession state that was already set from localStorage
        const eligibleForBda = isBdaSession;
        let hasSlots = false;

        if (eligibleForBda) {
          hasSlots = await fetchBdaSlots(token);
          if (!hasSlots) {
            // Fallback to normal slots and mark it so we only use normal slots going forward
            forcedSlotTypeRef.current = 'normal';
            setIsBdaSession(false); // Update state to indicate we're using normal slots
            hasSlots = await fetchRegularSlots();
          }
        } else {
          hasSlots = await fetchRegularSlots();
          // Only fallback to BDA slots if skipBdaFallback is not set
          const skipBdaFallback = typeof window !== "undefined" && localStorage.getItem("skipBdaFallback") === "true";
          if (!hasSlots && token && !skipBdaFallback) {
            // Fallback to BDA slots and mark it so we only use BDA slots going forward
            forcedSlotTypeRef.current = 'bda';
            setIsBdaSession(true); // Update state to indicate we're using BDA slots
            hasSlots = await fetchBdaSlots(token);
          }
        }

        if (loadingToastId) toast.dismiss(loadingToastId);
        toast.success(hasSlots ? "Slots updated" : "No slots available");
      } catch (error) {
        try { if (loadingToastId) toast.dismiss(loadingToastId); } catch {}
        toast.error(error?.response?.data?.message || "Failed to load slots");
      } finally {
        setSlotsLoading(false);
      }
    };

    fetchSlots();
  }, [selectedDate, bdaCheckComplete]);

  const buildUTCDateTime = (timeStr, dateStr) => {
    if (!timeStr) return "";

    if (timeStr.includes("T")) {
      const parsed = new Date(timeStr);
      if (!Number.isNaN(parsed.getTime())) {
        return parsed.toISOString();
      }
    }

    const baseDate = dateStr || selectedDate;
    if (!baseDate) return "";

    const normalizedBaseDate = baseDate.includes("T")
      ? new Date(baseDate).toISOString().slice(0, 10)
      : baseDate;

    const [year, month, day] = normalizedBaseDate.split("-");
    const [hour, minute = "0", second = "0"] = timeStr.split(":");

    const utcDate = new Date(
      Date.UTC(
        parseInt(year, 10),
        parseInt(month, 10) - 1,
        parseInt(day, 10),
        parseInt(hour, 10),
        parseInt(minute, 10),
        parseInt(second, 10)
      )
    );

    if (Number.isNaN(utcDate.getTime())) return "";
    return utcDate.toISOString();
  };

  const formatUTCISOToHHMM = (isoString) => {
    if (!isoString) return "";
    try {
      const date = new Date(isoString);
      if (!Number.isNaN(date.getTime())) {
        return date.toISOString().substring(11, 16);
      }
    } catch (_) {}

    if (isoString.includes("T")) {
      return isoString.substring(11, 16);
    }
    return isoString;
  };

  const handleBook = async () => {
    if (!selectedSlot) {
      toast.error("Please select a time slot.");
      return;
    }

    let token = localStorage.getItem("TOKEN") || localStorage.getItem("token");
    let learnerId = localStorage.getItem("learnerID");
    if (!learnerId) {
      // Try to derive from USER
      const userStr = localStorage.getItem("USER") || localStorage.getItem("user");
      if (userStr) {
        try {
          const u = JSON.parse(userStr);
          learnerId = u?._id || u?.learnerId || u?.learner?._id || null;
        } catch (_) {}
      }
    }

    // If token is missing, try to reconstruct it (and learnerId) from stored checkout form data
    if (!token) {
      setLoading(true);
      try {
        const formDataStr = localStorage.getItem("checkoutFormData");
        if (formDataStr) {
          const formDataObj = JSON.parse(formDataStr);
          if (formDataObj.email && formDataObj.phone) {
            const signupRes = await axios.post(
              `${process.env.NEXT_PUBLIC_BASE_URL}/api/learner/workshop-signup`,
              {
                phoneNumber: formDataObj.phone,
                email: formDataObj.email,
                countryCode: "+91",
                country: "IN",
                timezone: "Asia/Kolkata",
                ...getUTMForAPI(),
                route: window.location.pathname,
              },
              {
                headers: {
                  "Content-Type": "application/json",
                },
              }
            );
            const signupData = signupRes.data;
            const newLearnerId = signupData?.data;
            if (newLearnerId) {
              learnerId = newLearnerId;
              localStorage.setItem("learnerID", newLearnerId);
            }
            if (signupData?.token) {
              localStorage.setItem("TOKEN", signupData.token);
              localStorage.setItem("token", signupData.token);
            }
          }
        }
      } catch (error) {
        // ignore here; fallback handled below
      } finally {
        setLoading(false);
      }
      token = localStorage.getItem("TOKEN") || localStorage.getItem("token");
    }

    if (!token) {
      toast.error("Your payment session has expired. Please complete payment again to continue booking.");
      return;
    }

    if (!learnerId) {
      setLoading(true);
      try {
        // Try to get learnerId from workshop-signup API using stored form data
        const formDataStr = localStorage.getItem("checkoutFormData");
        if (formDataStr) {
          const formDataObj = JSON.parse(formDataStr);
          if (formDataObj.email && formDataObj.phone) {
            const signupRes = await axios.post(
              `${process.env.NEXT_PUBLIC_BASE_URL}/api/learner/workshop-signup`,
              {
                phoneNumber: formDataObj.phone,
                email: formDataObj.email,
                countryCode: "+91",
                country: "IN",
                timezone: "Asia/Kolkata",
                ...getUTMForAPI(),
                route: window.location.pathname,
              },
              {
                headers: {
                  "Content-Type": "application/json",
                },
              }
            );
            const signupData = signupRes.data;
            learnerId = signupData?.data;
            if (learnerId) {
              localStorage.setItem("learnerID", learnerId);
              // Also update token if provided
              if (signupData?.token) {
                localStorage.setItem("TOKEN", signupData.token);
                localStorage.setItem("token", signupData.token);
              }
            }
          }
        }
      } catch (error) {
        // Error fetching learnerId from API
      } finally {
        setLoading(false);
      }
      
      if (!learnerId) {
        toast.error("Unable to identify learner. Please complete payment again.");
        return;
      }
    }

    // Set loading state before getLearnerById check
    setLoading(true);

    // Block booking if learner already has a trial/BDA trial
    try {
      const learnerRes = await axios.post(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/learner/getLearnerById`,
        { learnerId, timezone: TIMEZONE },
        {
          headers: {
            "Content-Type": "application/json",
            "x-access-token": token || "",
          },
        }
      );
      const learnerData = learnerRes?.data?.data || {};
      const alreadyBooked =
        learnerData?.isTrialBooked === true || learnerData?.isBdaTrialBooked === true;
      if (alreadyBooked) {
        setLoading(false);
        toast.error("A session has already been booked for you.");
        return;
      }
    } catch (err) {
      // If status check fails, continue to allow booking rather than blocking UX
    }

    const { startTime, endTime, psudoSlot, psudoslot, teacherIds = [], teacherId: singleTeacherId } = selectedSlot;
    // Handle both psudoSlot and psudoslot (case variations)
    const isPseudoSlot = psudoSlot || psudoslot || false;

    const bdaOnlyBooking =
      typeof window !== "undefined" &&
      localStorage.getItem(DEMO_BOOKING_BDA_ONLY_KEY) === "true";

    let bookingToastId;
    try {
      bookingToastId = toast.loading("Booking your session...");

      // BDA booking flow
      // Check if this is a BDA slot by checking slot properties or forced slot type
      const isBdaSlot = isBdaSession || 
                        forcedSlotTypeRef.current === 'bda' || 
                        (selectedSlot.id && (selectedSlot.workshopDate || selectedSlot.teacherIds?.length > 0));
      if (isBdaSlot) {
        const convertUTCToIST = (utcTimeStr) => {
          if (!utcTimeStr) return "";

          let utcDate;
          if (utcTimeStr.includes("T")) {
            utcDate = new Date(utcTimeStr);
          } else {
            const [hour, minute = "0", second = "0"] = utcTimeStr.split(":");
            utcDate = new Date(
              Date.UTC(1970, 0, 1, parseInt(hour), parseInt(minute), parseInt(second))
            );
          }

          if (Number.isNaN(utcDate.getTime())) return "";

          const istDate = new Date(utcDate.getTime() + 5.5 * 60 * 60 * 1000);
          return istDate.toISOString().substring(11, 16);
        };

        const istStartTime = selectedSlot.startTimeIST || convertUTCToIST(startTime);
        const istEndTime = selectedSlot.endTimeIST || convertUTCToIST(endTime);

        const startTimeUTCForPayload = buildUTCDateTime(
          startTime,
          selectedSlot.workshopDate || selectedDate
        );
        const endTimeUTCForPayload = buildUTCDateTime(
          endTime,
          selectedSlot.workshopDate || selectedDate
        );

        if (!startTimeUTCForPayload || !endTimeUTCForPayload) {
          toast.error("Unable to determine slot timing. Please select another slot.");
          setLoading(false);
          return;
        }

        const startTimeHHMMUTC = formatUTCISOToHHMM(startTimeUTCForPayload);
        const endTimeHHMMUTC = formatUTCISOToHHMM(endTimeUTCForPayload);

        if (!startTimeHHMMUTC || !endTimeHHMMUTC) {
          toast.error("Unable to format slot timing. Please try again.");
          setLoading(false);
          return;
        }

        const candidateTeacherIds =
          Array.isArray(teacherIds) && teacherIds.length > 0
            ? teacherIds
            : singleTeacherId
            ? [singleTeacherId]
            : [];

        // If no teacher IDs, fall through to regular booking flow (pseudo or regular)
        if (candidateTeacherIds.length === 0) {
          if (bdaOnlyBooking) {
            try { if (bookingToastId) toast.dismiss(bookingToastId); } catch {}
            toast.error(
              "This slot cannot be booked right now. Please pick another time."
            );
            setLoading(false);
            return;
          }
          // Fall through to pseudo slot flow or regular flow below
        } else {
          // For BDA, randomly select a teacher from available teachers
          const randomIndex = Math.floor(Math.random() * candidateTeacherIds.length);
          const teacherIdForBooking = candidateTeacherIds[randomIndex];

          try {
            const bookingRes = await axios.post(
              `${process.env.NEXT_PUBLIC_BASE_URL}/api/session/createBooksessionForBDA`,
              {
                startTime: startTimeHHMMUTC,
                endTime: endTimeHHMMUTC,
                subject: SUBJECT,
                learner: learnerId,
                sessionDuration: BDA_DURATION,
                sessionDate: selectedDate,
                timezone: BDA_TIMEZONE,
                source: "WEB",
                teacher_: teacherIdForBooking,
              },
              {
                headers: {
                  "Content-Type": "application/json",
                  "x-access-token": token,
                },
              }
            );

            const bookingData = bookingRes?.data || {};
            const bookingSucceeded =
              bookingData.success === true ||
              bookingRes.status === 201 ||
              bookingData.statusCode === 201 ||
              Boolean(bookingData.sessionId || bookingData.session);

            if (bookingSucceeded) {
              setStepsCompleted((prev) => ({ ...prev, booking: true }));
              toast.success(bookingData.message || "Session booked successfully!");
              safeRedirectThankYou();
            } else {
              toast.error(bookingData.message || "Failed to book slot");
              setLoading(false);
            }
          } catch (err) {
            const serverMessage = err?.response?.data?.message || err?.response?.message;
            try { if (bookingToastId) toast.dismiss(bookingToastId); } catch {}
            toast.error(serverMessage || "Failed to book slot");
            setLoading(false);
          }
          return;
        }
      }

      // Pseudo slot flow
      if (isPseudoSlot) {
        const zeroPadding = (time) => (time.length === 4 ? `0${time}` : time);
        const getDevice = () => (/Mobile|Android|iPhone|iPad/.test(navigator.userAgent) ? "M-WEB" : "WEB");

        const pseudoData = {
          startTime: zeroPadding(startTime),
          endTime: zeroPadding(endTime),
          sessionDate: selectedDate,
          ...(learnerId ? { learnerId } : {}),
          bookingRoute: window.location.pathname,
          source: getDevice(),
        };

        await BookedPseudoSession(
          pseudoData,
          (response) => {
            setStepsCompleted((prev) => ({ ...prev, booking: true }));
            toast.success(response?.message || "Pseudo session booked successfully!");
            safeRedirectThankYou();
          },
          (error) => {
            toast.error(error || "Failed to book pseudo session.");
            safeRedirectThankYou();
          }
        );
        return;
      }

      // Regular slot booking flow
      // Step 1: Get Random Teacher
      let teacherId;
      try {
        const teacherRes = await axios.post(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/teacher/getRandomTeacherForDemo`,
          {
            sessionTime: startTime,
            sessionEndTime: endTime,
            sessionDate: selectedDate,
            subject: SUBJECT,
            forKids: FOR_KIDS,
          },
          {
            headers: {
              "x-access-token": token,
            },
          }
        );

        teacherId = teacherRes?.data?.teacher?.teacherData?._id;
        if (!teacherId) {
          toast.error("No available teacher found.");
          setLoading(false);
          return;
        }
      } catch (err) {
        const errorMessage = err?.response?.data?.message || "Failed to assign a teacher.";
        toast.error(errorMessage);
        setLoading(false);
        return;
      }

      // Step 2: Create Session
      try {
        const sessionRes = await axios.post(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/session/v1/createnew`,
          {
            ...(learnerId ? { learner: learnerId } : {}),
            teacher_: teacherId,
            startTime,
            endTime,
            sessionDate: selectedDate,
            sessionDuration: "15min",
            type: SESSION_TYPE,
            subject: SUBJECT,
            timezone: TIMEZONE,
            forKids: FOR_KIDS,
            isAdmin: false,
            isChatBooking: false,
            isWebsite: true,
            sdkType: "Zoom",
            source: "M-WEB",
          },
          {
            headers: {
              "x-access-token": getToken() || "",
              "Content-Type": "application/json",
            },
          }
        );

        setStepsCompleted((prev) => ({ ...prev, booking: true }));
        toast.success("Session booked successfully!");
        safeRedirectThankYou();
      } catch (err) {
        const errorMessage = err?.response?.data?.message || "Session creation failed.";
        toast.error(errorMessage);
        setLoading(false);
        return;
      }
    } catch (error) {
      toast.error(error.message || "An unexpected error occurred.");
      setLoading(false);
    } finally {
      try { if (bookingToastId) toast.dismiss(bookingToastId); } catch {}
      setLoading(false);
    }
  };

  const formattedDate = (date) => {
    const d = new Date(date);
    return d.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
  };

  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  const formatDate = (date) => {
    return date.toLocaleDateString("en-CA"); // gives YYYY-MM-DD
  };

  const availableDates = [formatDate(today), formatDate(tomorrow)];

  return (
    <>
      <Toaster position="top-center" />
      <div className="min-h-screen bg-gray-50 flex justify-center items-center p-6">
        <div className="w-full max-w-xl bg-white p-6 rounded-2xl shadow-md">
          <div className="flex items-left flex-row justify-left mb-6">
            <img src="/static/logoNew.webp" className="cursor-pointer" />
            <div className="text-2xl font-semibold">Book You Demo</div>
          </div>

          {/* Step Indicator */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              {[
                { label: "Fill Form", key: "formFillup" },
                { label: "Payment", key: "payment" },
                { label: "Booking", key: "booking" },
              ].map((step, index) => {
                const isCompleted = stepsCompleted[step.key];
                // Current step is the first incomplete step
                const isCurrent = !isCompleted && (
                  (index === 0 && !stepsCompleted.formFillup) ||
                  (index === 1 && stepsCompleted.formFillup && !stepsCompleted.payment) ||
                  (index === 2 && stepsCompleted.payment && !stepsCompleted.booking)
                );
                
                return (
                  <div key={step.key} className="flex items-center flex-1">
                    <div className="flex flex-col items-center flex-1 relative z-10">
                      <div className="relative">
                        {isCurrent && (
                          <div className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-75" />
                        )}
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold text-lg relative z-10 ${
                            isCompleted
                              ? "bg-teal-500 text-white shadow-lg"
                              : isCurrent
                              ? "bg-blue-600 text-white shadow-lg shadow-blue-200 border-2 border-blue-300"
                              : "bg-gray-200 text-gray-600 border-2 border-gray-300"
                          }`}
                        >
                          {isCompleted ? "✓" : index + 1}
                        </div>
                      </div>
                      <div
                        className={`text-sm mt-2 text-center font-medium ${
                          isCompleted ? "text-teal-500" : isCurrent ? "text-blue-600" : "text-gray-600"
                        }`}
                      >
                        {step.label}
                      </div>
                    </div>
                    {index < 2 && (
                      <div className="flex-1 h-0.5 mx-2 relative -z-0">
                        <div className="absolute top-0 left-0 w-full h-full bg-gray-300" />
                        <div
                          className={`h-full relative z-10 ${
                            isCompleted ? "bg-teal-500" : "bg-gray-300"
                          }`}
                          style={{
                            width: isCompleted ? "100%" : "0%",
                            transition: "width 0.3s ease",
                          }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Warning Message */}
          {!stepsCompleted.booking && (
            <div className="mb-6 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800 font-semibold">
                ⚠️ Do not leave this page before completing all the 3 steps
              </p>
            </div>
          )}

          <div className="flex gap-4 mb-6">
            {availableDates.map((date) => (
              <button
                key={date}
                onClick={() => {
                  setSelectedDate(date);
                  setSelectedSlot(null);
                }}
                className={`px-4 py-2 rounded-lg border cursor-pointer ${
                  selectedDate === date
                    ? "bg-[#24A791] text-white border-[#24A791] font-bold"
                    : "bg-white border-gray-300"
                }`}
              >
                {formattedDate(date)}
              </button>
            ))}
          </div>

          <h2 className="text-md font-semibold mb-2">Available Time Slots</h2>
          <div className="grid grid-cols-3 gap-3 mb-6">
            {slotsLoading ? (
              [...Array(6)].map((_, idx) => (
                <div
                  key={idx}
                  className="h-10 bg-gray-200 animate-pulse rounded-lg"
                />
              ))
            ) : totalSlots > 0 ? (
              slots.length > 0 ? (
                slots.slice(0, visibleSlotsCount).map((slot) => (
                  <button
                    key={slot.startTime}
                    onClick={() => setSelectedSlot(slot)}
                    className={`px-3 py-2 rounded-lg border text-sm cursor-pointer ${
                      selectedSlot === slot
                        ? IS_DEV_BASE && slot.psudoSlot
                          ? "bg-red-500 text-white border-red-500 font-bold"
                          : "bg-[#24A791] text-white border-[#24A791] font-bold"
                        : IS_DEV_BASE && slot.psudoSlot
                        ? "bg-red-100 border-red-300 text-red-700"
                        : "bg-white border-gray-300"
                    }`}
                  >
                    {`${formatTimeToIST(
                      slot.startTime,
                      selectedDate
                    )} - ${formatTimeToIST(slot.endTime, selectedDate)}`}
                  </button>
                ))
              ) : (
                <p className="text-sm text-gray-500 col-span-3">
                  No slots available for this date.
                </p>
              )
            ) : (
              <p className="text-sm text-gray-500 col-span-3">
                All slots booked please select another date.
              </p>
            )}
          </div>

          {visibleSlotsCount < slots.length && (
            <div className="col-span-3 flex justify-center">
              <button
                onClick={() => setVisibleSlotsCount((prev) => prev + 6)}
                className="mb-6 mt-2 text-sm bg-[#24A791] hover:bg-teal-200 cursor-pointer px-4 py-2 rounded-sm text-white font-bold"
              >
                Load More
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={handleBook}
            disabled={!selectedSlot || loading}
            className={`w-full py-3 rounded-xl text-white font-semibold transition ${
              loading || !selectedSlot
                ? "bg-gray-200 text-white cursor-not-allowed"
                : "bg-[#24A791] hover:bg-[#24A791]"
            }`}
          >
            {loading ? "Booking..." : "Book Session"}
          </button>
        </div>
      </div>
    </>
  );
};

export default BookPage;
