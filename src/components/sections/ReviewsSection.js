import ReviewsCarousel from "@/components/interactive/ReviewsCarousel";

const reviews = [
  {
    name: "Gureswar",
    review:
      "The demo class was an excellent experience, offering clear explanations and interactive activities.",
    stars: 5,
    image:
      "https://lh3.googleusercontent.com/a-/ALV-UjX2oP09murqTyOIOmUqBbbDfr1tTHX5rP73xUyQmF7LdGMtRXdW=w90-h90-p-rp-mo-br100",
  },
  {
    name: "Soumya Sahoo",
    review:
      "Yes its a good platform for my child for improve in communication skill and public speaking. Many tutor is understanding nature.",
    stars: 5,
    image:
      "https://lh3.googleusercontent.com/a-/ALV-UjVE_rlmpjkHZRQjnklhxh6v6FeQgCnn-SHY646q_OGG0Q6xdu8D=w90-h90-p-rp-mo-br100",
  },
  {
    name: "Saswata Choudhuri",
    review:
      "I have improved my English spoken skills a lot and still improving. It has been a great experience in Clapingo. My experience with the teachers was just fantastic and awe-inspiring.",
    stars: 5,
    image:
      "https://lh3.googleusercontent.com/a-/ALV-UjUblRBLkOTdFd_6QFvgOUGyIXJzGi9j42dG3Q-jRoOWz6Solig=w90-h90-p-rp-mo-br100",
  },
  {
    name: "Rayyan Ayat",
    review:
      "Hey! It is great learning experience at Clapingo. Tutors are professionally trained. They have exemplary fluency. They ace in spoken English.",
    stars: 5,
    image:
      "https://lh3.googleusercontent.com/a-/ALV-UjW1gqrmIRbWIveBliezqxQs6bfUvW2wELCLdF6SoWE619dzfOw=w90-h90-p-rp-mo-br100",
  },
  {
    name: "Aman Gupta",
    review:
      "Good App!, on the demo session they focused more on pointing out any grammatical contradictions. Overall it was good, looking forward!",
    stars: 5,
    image:
      "https://lh3.googleusercontent.com/a-/ALV-UjW8ebQU2D8cv05wqTWbW_OKam4y6qnjPNuhEs0Urb6sjahS9zcT=w90-h90-p-rp-mo-br100",
  },
  {
    name: "Arunbalaji Selvaraj",
    review:
      "I greatly appreciated the teaching approach, which involved pinpointing our mistakes to facilitate improvement and encouraging us to ask questions that required immediate answers.",
    stars: 4,
    image:
      "https://lh3.googleusercontent.com/a-/ALV-UjXvk2TH4kQVIx4COr_u8pTotAIb0YoxYHa_mWwSD3K2Vcbao08qZA=w90-h90-p-rp-mo-ba4-br100",
  },
];

export default function ReviewsSection() {
  return (
    <section className="text-center px-4 sm:px-6 lg:px-32 py-8 sm:py-12 lg:py-16 relative overflow-hidden" style={{ backgroundColor: '#F9FAFB' }}>
      <div className="relative z-10">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal lg:mt-8 mt-4 mb-4" style={{ color: '#0F172A' }}>
          Look what our{" "}
          <span className="font-bold" style={{ color: '#0F172A' }}>Learners have to say</span>
        </h2>
        <div className="w-20 h-1 mt-6 sm:mt-8 lg:mt-10 mb-4 sm:mb-6 mx-auto rounded-full" style={{ backgroundColor: '#22C55E' }} />
        <ReviewsCarousel reviews={reviews} />
      </div>
    </section>
  );
}


