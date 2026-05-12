"use client";
import React from "react";

const ProgressSteps = ({ currentStep, completedSteps = [] }) => {
  const steps = [
    { id: 1, label: "Fill Form" },
    { id: 2, label: "Payment" },
    { id: 3, label: "Booking" },
  ];

  const isCompleted = (stepId) => completedSteps.includes(stepId);
  const isCurrent = (stepId) => currentStep === stepId;

  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes pulse-blue {
            0%, 100% {
              box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7),
                          0 0 0 0 rgba(59, 130, 246, 0.4);
            }
            50% {
              box-shadow: 0 0 0 8px rgba(59, 130, 246, 0),
                          0 0 0 12px rgba(59, 130, 246, 0);
            }
          }
          .pulsing-blue {
            animation: pulse-blue 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
          }
        `
      }} />
      <div className="w-full max-w-2xl mx-auto mb-6">
        <div className="relative flex items-center justify-between">
          {/* Progress line */}
          <div className="absolute top-6 left-0 right-0 h-0.5 bg-gray-300 z-0">
            <div
              className="h-full bg-[#24A791] transition-all duration-500"
              style={{
                width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
              }}
            />
          </div>

          {/* Steps */}
          {steps.map((step, index) => {
            const completed = isCompleted(step.id);
            const current = isCurrent(step.id);

            return (
              <div key={step.id} className="relative z-10 flex flex-col items-center">
                {/* Step circle */}
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm transition-all duration-300 ${
                    completed
                      ? "bg-[#24A791]"
                      : current
                      ? "bg-blue-500 pulsing-blue"
                      : "bg-gray-300"
                  }`}
                >
                  {completed ? (
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ) : (
                    <span>{step.id}</span>
                  )}
                </div>
                {/* Step label */}
                <span
                  className={`mt-2 text-sm font-semibold ${
                    completed
                      ? "text-[#24A791]"
                      : current
                      ? "text-blue-500"
                      : "text-gray-400"
                  }`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default ProgressSteps;

