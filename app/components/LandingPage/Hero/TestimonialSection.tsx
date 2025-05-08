"use client";

import React, { useState, useEffect, useRef } from "react";
import Swiper from "swiper";
import { Autoplay, Pagination } from "swiper/modules"; // ✅ Correct way for v11+
import "swiper/css";
import "swiper/css/pagination";

import { backendUrl } from "@/app/constants/constants";
import Loading from "@/app/loading";

const TestimonialSlider = () => {
  interface Testimonial {
    image: string;
    name: string;
    designation: string;
    testimonial: string;
  }

  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [isClient, setIsClient] = useState(false);
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState(-1);

  const swiperInstanceRef = useRef<Swiper | null>(null);
  const collapseTimeout = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    swiperInstanceRef.current?.autoplay?.stop();
    if (collapseTimeout.current) {
      clearTimeout(collapseTimeout.current);
    }
  };

  const handleMouseLeave = () => {
    swiperInstanceRef.current?.autoplay?.start();
    collapseTimeout.current = setTimeout(() => {
      setExpandedIndex(-1); // Collapse after delay
    }, 1500); // 1.5 seconds delay
  };
  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsClient(true);
    }
  }, []);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await fetch(`${backendUrl}/api/v1/web/testimonial`);
        if (!response.ok) throw new Error("Failed to fetch testimonials");
        const data = await response.json();
        setTestimonials(data.data);
      } catch (error) {
        console.error("Error fetching testimonials:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  useEffect(() => {
    if (isClient && testimonials.length > 0) {
      swiperInstanceRef.current = new Swiper(".mySwiper", {
        modules: [Autoplay, Pagination], // ✅ Pass modules here
        slidesPerView: 1,
        spaceBetween: 32,
        loop: true,
        centeredSlides: true,
        autoplay: {
          delay: 2500,
          disableOnInteraction: false,
        },
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
        on: {
          slideChange: () => {
            setCurrentTestimonialIndex(swiperInstanceRef.current?.realIndex || 0);
          },
        },
      });
    }

    return () => {
      swiperInstanceRef.current?.destroy();
    };
  }, [testimonials, isClient]);

  if (loading) {
    return (
      <div className="text-center text-gray-500 text-xl py-10">
        <Loading />
      </div>
    );
  }

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-2 lg:px-4">
        <div className="mb-16 text-center">
          <span className="text-sm text-gray-500 font-medium block mb-2">TESTIMONIAL</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">What Our Clients Say</h2>
        </div>

        <div className="swiper mySwiper">
          <div className="swiper-wrapper">
            {testimonials.map((testimonial, index) => (
              <div
                className={`swiper-slide ${
                  currentTestimonialIndex === index ? "swiper-slide-active border-indigo-600 " : ""
                }`}
                key={index}
                // onMouseEnter={() => swiperInstanceRef.current?.autoplay?.stop()}
                // onMouseLeave={() => {
                //   swiperInstanceRef.current?.autoplay?.start();
                //   // setExpandedIndex(-1); // ✅ Collapse expanded text on mouse leave
                // }}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <div className="group bg-white border border-solid rounded-xl p-6 transition-all duration-500 flex items-center justify-between w-full mx-auto hover:border-indigo-600 hover:shadow-lg max-w-4xl min-h-[220px]">
                  <div className="flex items-center gap-6 w-1/3">
                    <img
                      className="rounded-full h-24 w-24 object-cover"
                      src={testimonial.image}
                      alt="avatar"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = "/dummy-avatar.png";
                      }}
                    />
                    <div>
                      <h5 className="text-gray-900 font-medium text-xl mb-1">{testimonial.name}</h5>
                      <span className="text-sm leading-4 text-gray-500">{testimonial.designation}</span>
                    </div>
                  </div>

                  <div className="w-2/3 pl-4 py-8 relative">
                    <div className="relative pl-6">
                      <p
                        className={`text-base text-gray-600 leading-6 transition-all duration-500 ${
                          expandedIndex === index ? "" : "line-clamp-4"
                        }`}
                      >
                        {testimonial.testimonial}
                      </p>
                      {testimonial.testimonial.length > 300 && (
                        <button
                          onClick={() => {
                            setExpandedIndex(expandedIndex === index ? -1 : index);
                            swiperInstanceRef.current?.autoplay?.stop(); // Pause autoplay on expand
                          }}
                          className="mt-1 text-indigo-600 text-sm font-medium focus:outline-none"
                        >
                          {expandedIndex === index ? "Show less" : "Read more"}
                        </button>
                      )}
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-amber-500">{/* Optional stars */}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="swiper-pagination mt-4"></div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSlider;
