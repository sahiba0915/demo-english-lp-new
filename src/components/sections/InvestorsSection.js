"use client";

import Image from "next/image";
import HeroCTA from "@/components/interactive/HeroCTA";
import { useRef } from "react";
import dynamic from "next/dynamic";

const Slider = dynamic(() => import("react-slick"), { ssr: false });

const investors = [
  {
    name: "Biswa Kalyan Rath",
    title: "Standup Comedian & Content Creator",
    image: "https://r2cdn.clapingo.com/investors1.webp",
    quote: "Clapingo is revolutionizing English learning in India. Their personalized approach helps professionals communicate confidently and advance their careers."
  },
  {
    name: "Appurv Gupta",
    title: "Standup Comedian & Entrepreneur",
    image: "https://r2cdn.clapingo.com/investors2.webp",
    quote: "Excellent platform for improving English communication skills. The 1-on-1 sessions make a real difference in building confidence."
  },
  {
    name: "Sandeep Aggarwal",
    title: "Founder, CEO Droom & ShopClues",
    image: "https://r2cdn.clapingo.com/investors3.webp",
    quote: "Clapingo provides exceptional value for professionals looking to enhance their English speaking abilities. Highly recommended!"
  }
];

const InvestorCard = ({ investor }) => (
  <div
    className="rounded-2xl p-6 sm:p-8 shadow-xl flex flex-col h-full"
    style={{ backgroundColor: '#2A6F4A' }}
  >
    {/* Profile Picture */}
    <div className="flex justify-center mb-6">
      <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-white shadow-lg relative">
        <Image
          src={investor.image}
          alt={investor.name}
          width={144}
          height={144}
          className="w-full h-full object-cover"
          style={{ objectPosition: 'center 20%' }}
          loading="lazy"
          sizes="(max-width: 640px) 128px, 144px"
        />
      </div>
    </div>

    {/* Testimonial Quote */}
    <p className="text-white text-center text-sm sm:text-base lg:text-lg mb-6 leading-relaxed font-medium flex-grow">
      &quot;{investor.quote}&quot;
    </p>

    {/* Attribution */}
    <div className="text-center">
      <h3 className="text-white text-lg sm:text-xl font-bold mb-2">
        {investor.name}
      </h3>
      <p className="text-white text-xs sm:text-sm opacity-90">
        {investor.title}
      </p>
    </div>
  </div>
);

export default function InvestorsSection() {
  const investorsContainerRef = useRef(null);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
    <section className="py-16 px-6 lg:px-20" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-12">
          <p className="text-xs sm:text-sm uppercase tracking-wider font-semibold mb-3" style={{ color: '#64748B' }}>
            GLOBALLY ACCLAIMED
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 leading-tight" style={{ color: '#0F172A' }}>
            Recommended by your Favourite Influencers and Creators
          </h2>
        </div>

        {/* Desktop Grid Layout */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-8">
          {investors.map((investor, index) => (
            <InvestorCard key={index} investor={investor} />
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden w-full mb-8">
          <div className="relative overflow-visible min-h-[400px]" ref={investorsContainerRef}>
            <Slider {...sliderSettings} className="investors-slider">
              {investors.map((investor, index) => (
                <div key={index} className="px-2">
                  <InvestorCard investor={investor} />
                </div>
              ))}
            </Slider>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-8">
          <HeroCTA />
        </div>
      </div>
    </section>
  );
}


