"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

const Slider = dynamic(() => import("react-slick"), { ssr: false });

export default function ReviewsCarousel({ reviews }) {
  const reviewsContainerRef = useRef(null);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
    <>
      {/* Desktop layout */}
      <div className="hidden lg:flex flex-row justify-between gap-x-10 mt-10">
        <div className="grid lg:grid-cols-3 grid-cols-1 gap-6 mt-10">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white p-5 rounded-xl shadow-md text-gray-800 w-full"
            >
              <div className="flex items-center gap-3">
                <Image
                  src={review.image}
                  alt={review.name}
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full object-cover"
                  loading="lazy"
                  sizes="40px"
                  quality={85}
                />
                <div>
                  <p className="font-bold text-[16px]">{review.name}</p>
                  {review.location && (
                    <p className="text-[14px] text-gray-500">
                      {review.location}
                    </p>
                  )}
                </div>
              </div>

              <p className="text-[14px] text-left mt-3">{review.review}</p>

              <div className="flex space-x-1 mt-4" aria-label={`${review.stars} out of 5 stars`}>
                {Array.from({ length: review.stars }).map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile carousel */}
      <div className="lg:hidden w-full mt-10 px-4">
        <div className="relative overflow-visible min-h-[200px]" ref={reviewsContainerRef}>
          <Slider {...sliderSettings} className="reviews-slider">
            {reviews.map((review, index) => (
              <div key={index} className="px-2">
                <div className="bg-white p-6 rounded-xl shadow-lg text-gray-800 mx-2">
                  <div className="flex items-center gap-3 mb-4">
                    <Image
                      src={review.image}
                      alt={review.name}
                      width={48}
                      height={48}
                      className="w-12 h-12 rounded-full object-cover"
                      loading="lazy"
                      sizes="48px"
                      quality={85}
                    />
                    <div className="flex-1">
                      <p className="font-bold text-lg text-gray-900">
                        {review.name}
                      </p>
                      {review.location && (
                        <p className="text-sm text-gray-500">
                          {review.location}
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    &quot;{review.review}&quot;
                  </p>

                  <div className="flex space-x-1" aria-label={`${review.stars} out of 5 stars`}>
                    {Array.from({ length: review.stars }).map((_, i) => (
                      <span key={i} className="text-yellow-400 text-lg">
                        ⭐
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </>
  );
}


