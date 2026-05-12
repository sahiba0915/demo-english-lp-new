/** Toggle via NEXT_PUBLIC_FREE_DEMO_FLOW=true — landing uses popup signup + BDA-only booking. */
export const isFreeDemoFlowEnabled = () =>
  process.env.NEXT_PUBLIC_FREE_DEMO_FLOW === "true";

/** Set after free-demo signup; booking pages load only BDA slots and never call regular teacher demo APIs. */
export const DEMO_BOOKING_BDA_ONLY_KEY = "demoBookingBdaOnly";
