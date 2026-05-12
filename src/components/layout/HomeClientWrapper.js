"use client";

import { FreeDemoFlowProvider } from "@/context/FreeDemoFlowContext";
import FreeDemoSignupModal from "@/components/interactive/FreeDemoSignupModal";
import { isFreeDemoFlowEnabled } from "@/utils/freeDemoFlow";

export default function HomeClientWrapper({ children }) {
  if (!isFreeDemoFlowEnabled()) {
    return children;
  }

  return (
    <FreeDemoFlowProvider>
      {children}
      <FreeDemoSignupModal />
    </FreeDemoFlowProvider>
  );
}
