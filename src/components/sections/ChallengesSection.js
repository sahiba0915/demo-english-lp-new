export default function ChallengesSection() {
  const challenges = [
    "Struggle to be heard in meetings.",
    "Nervous when presenting ideas.",
    "Lack of influence over decisions.",
    "Hesitant to speak up in important conversations.",
    "Feel stuck in your career.",
  ];

  const outcomes = [
    "Speak with confidence and get noticed.",
    "Deliver presentations confidently",
    "Your ideas are heard and valued.",
    "Lead discussions with authority.",
    "Getting promotions and leadership opportunities.",
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-20" style={{ backgroundColor: '#F9FAFB' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 leading-tight" style={{ color: '#0F172A' }}>
            Transform Your{" "}
            <span style={{ color: '#46B97C' }}>English Communication</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed" style={{ color: '#64748B' }}>
            See the difference between your current challenges and the outcomes
            after our live sessions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
          {/* Before Section */}
          <div className="bg-white rounded-xl p-6 sm:p-8 lg:p-10 shadow-lg border-2 border-gray-200">
            <div className="text-center mb-6 sm:mb-8">
              <h3 className="text-2xl sm:text-3xl font-bold" style={{ color: '#EF4444' }}>
                Before
              </h3>
            </div>

            <div className="space-y-3 sm:space-y-4">
              {challenges.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 sm:gap-4"
                >
                  <div className="w-6 h-6 sm:w-7 sm:h-7 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white font-bold text-sm sm:text-base">×</span>
                  </div>
                  <p className="text-sm sm:text-base font-medium leading-relaxed" style={{ color: '#0F172A' }}>
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* After Section */}
          <div className="bg-white rounded-xl p-6 sm:p-8 lg:p-10 shadow-lg border-2" style={{ borderColor: '#46B97C' }}>
            <div className="text-center mb-6 sm:mb-8">
              <h3 className="text-2xl sm:text-3xl font-bold" style={{ color: '#46B97C' }}>
                After
              </h3>
            </div>

            <div className="space-y-3 sm:space-y-4">
              {outcomes.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 sm:gap-4"
                >
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: '#46B97C' }}>
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-sm sm:text-base font-medium leading-relaxed" style={{ color: '#0F172A' }}>
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


