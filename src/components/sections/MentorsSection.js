"use client";

import Image from "next/image";
import HeroCTA from "@/components/interactive/HeroCTA";
import { useRef } from "react";
import dynamic from "next/dynamic";

const Slider = dynamic(() => import("react-slick"), { ssr: false });

const mentors = [
  {
    name: "Apoorva Upadhyaya",
    title: "English Trainer",
    image: "https://r2cdn.clapingo.com/Apoorva%20Upadhyaya.webp",
    description: "A TEFL-certified Business English Trainer passionate about helping learners build confidence, fluency, and effective communication through engaging, personalized sessions."
  },
  {
    name: "Veer Inder Singh",
    title: "Fluency Communicator",
    image: "https://r2cdn.clapingo.com/Veer%20Inder%20Singh.webp",
    description: "A proficient English speaker with a rich vocabulary and strong command of expression, committed to mastering and modeling the art of impactful communication."
  },
  {
    name: "Dr. Gayatri",
    title: "Professional Educator",
    image: "https://r2cdn.clapingo.com/Dr.Gayatri.webp",
    description: "An educationist with 24 years of experience and an NLP Master Practitioner dedicated to enhancing English communication skills."
  },
  {
    name: "Obeid Parker",
    title: "Language Enthusiast",
    image: "https://r2cdn.clapingo.com/Obeid%20Parker.webp",
    description: "An experienced English teacher and coach helping learners with accent, interview skills, and confident communication."
  }
];

const MentorCard = ({ mentor }) => (
  <div className="bg-white rounded-xl shadow-lg p-6 text-center border-2 border-gray-200 hover:border-gray-300 hover:shadow-xl transition-all duration-200 h-full flex flex-col">
    <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-gray-100">
      <Image
        src={mentor.image}
        alt={mentor.name}
        width={128}
        height={128}
        className="w-full h-full object-contain"
        loading="lazy"
      />
    </div>
    <h3 className="text-xl font-bold mb-2" style={{ color: '#0F172A' }}>
      {mentor.name}
    </h3>
    <p className="text-sm mb-3" style={{ color: '#46B97C' }}>{mentor.title}</p>
    <p className="text-sm flex-grow" style={{ color: '#64748B' }}>
      {mentor.description}
    </p>
  </div>
);

export default function MentorsSection() {
  const mentorsContainerRef = useRef(null);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
    <section className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-20 overflow-hidden" style={{ backgroundColor: '#FFFFFF' }}>
      <div
        className="absolute inset-0 bg-[radial-gradient(circle,#bcbcbc_1px,transparent_1px)] bg-[length:20px_20px] opacity-60"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: '#0F172A' }}>
            Meet Our Expert Mentors
          </h2>
          <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: '#64748B' }}>
            Learn from industry experts and communication specialists
          </p>
        </div>

        {/* Desktop Grid Layout */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-12">
          {mentors.map((mentor, index) => (
            <MentorCard key={index} mentor={mentor} />
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden w-full mb-12">
          <div className="relative overflow-visible min-h-[400px]" ref={mentorsContainerRef}>
            <Slider {...sliderSettings} className="mentors-slider">
              {mentors.map((mentor, index) => (
                <div key={index} className="px-2">
                  <MentorCard mentor={mentor} />
                </div>
              ))}
            </Slider>
          </div>
        </div>
        <div className="text-center mt-4">
          <HeroCTA />
        </div>
      </div>
    </section>
  );
}


