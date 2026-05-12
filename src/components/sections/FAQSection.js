const faqs = [
  {
    question: "What is Clapingo?",
    answer: (
      <>
        <strong>Clapingo</strong> is a unique platform where you practice
        conversations live with various tutors across the country. This is a
        judgment-free space where people can freely speak with a diverse set
        of people from different backgrounds.
        <br />
        <br />
        <strong>Why Clapingo?</strong>
        <ul className="list-disc pl-5 mt-2">
          <li>One-on-one tutoring for personalized learning.</li>
          <li>Excellent tutors to help identify and improve weak areas.</li>
          <li>Regular conversation practice enhances speaking skills.</li>
          <li>Access to recorded sessions for self-analysis.</li>
          <li>Different topics for discussion in each session.</li>
        </ul>
      </>
    ),
  },
  {
    question: "How to book your Clapingo Sessions?",
    answer:
      "Once you've taken a subscription, you can reserve your Clapingo Sessions according to your availability and select a tutor of your choice. You can reserve your Clapingo sessions by clicking on the book button in the Upcoming Sessions tab.",
  },
  {
    question: "What does the Clapingo Subscription include?",
    answer: (
      <>
        With a <strong>Clapingo Communication subscription</strong>, you don&apos;t just learn English&mdash;you practice it daily.
        <br />
        <br />
        Get personalized 1:1 live video sessions with experts, actionable session notes, practical vocabulary, and focused reading and grammar exercises.
        <br />
        <br />
        On top of that, enjoy unlimited daily speaking practice and weekly expert-led masterclasses that sharpen real-world communication skills.
      </>
    ),
  },
  {
    question: "What is the cost of a Clapingo subscription?",
    answer:
      "Clapingo pricing is personalised to ensure you get the right level of guidance and practice. Schedule a quick conversation with an expert to receive a plan built around your communication goals.",
  },
  // {
  //   question: "Is Clapingo free?",
  //   answer:
  //     "Absolutely! You can sign up on Clapingo for free, with no payment needed to begin your learning journey.",
  // },
  {
    question: "What is included in the Subscription?",
    answer:
      "Along with One on One Video Sessions with our tutors, your Clapingo Subscription also includes access to Session Documents, the Clapingo Video Library and all other benefits made available on the Clapingo Platform.",
  },
  {
    question: "Can Clapingo improve my fluency?",
    answer:
      "Yes. Clapingo is built to improve fluency at every level. With expert trainers, consistent daily practice, and a convenient learning experience, learners see measurable improvement in confidence and communication skills.",
  },
];

export default function FAQSection() {
  return (
    <section className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-20 overflow-hidden" style={{ backgroundColor: '#F9FAFB' }}>
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4" style={{ color: '#0F172A' }}>
            Frequently Asked Questions
          </h2>
          <div className="w-20 h-1 mx-auto mt-4 rounded-full" style={{ backgroundColor: '#46B97C' }} />
        </div>

        <div className="space-y-3 sm:space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="bg-white rounded-lg overflow-hidden shadow-lg border-2 border-gray-200 hover:border-gray-300 hover:shadow-xl transition-all duration-200"
            >
              <summary className="cursor-pointer px-4 sm:px-6 py-3 sm:py-4 text-left text-base sm:text-lg font-semibold bg-white hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 transition-colors" style={{ color: '#0F172A', focusVisibleRingColor: '#0EA5E9' }}>
                {faq.question}
              </summary>
              <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-2 text-sm sm:text-base leading-relaxed bg-white" style={{ color: '#64748B' }}>
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}


