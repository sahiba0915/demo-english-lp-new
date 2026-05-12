"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

const FreeDemoFlowContext = createContext(null);

export function FreeDemoFlowProvider({ children }) {
  const [signupModalOpen, setSignupModalOpen] = useState(false);

  const openSignupModal = useCallback(() => setSignupModalOpen(true), []);
  const closeSignupModal = useCallback(() => setSignupModalOpen(false), []);

  const value = useMemo(
    () => ({
      signupModalOpen,
      openSignupModal,
      closeSignupModal,
    }),
    [signupModalOpen, openSignupModal, closeSignupModal]
  );

  return (
    <FreeDemoFlowContext.Provider value={value}>
      {children}
    </FreeDemoFlowContext.Provider>
  );
}

export function useFreeDemoFlow() {
  return useContext(FreeDemoFlowContext);
}
