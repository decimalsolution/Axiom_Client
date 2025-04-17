"use client";
import React, { useState, useEffect, useRef } from "react";
import Swiper from "swiper";
import "swiper/css";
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
  const [isClient, setIsClient] = useState(false); // Track client-side rendering
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0); // Track active testimonial

  const swiperInstanceRef = useRef<Swiper | null>(null);

  // Ensure code runs only on the client
  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsClient(true); // Set client-side flag after mount
    }
  }, []);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await fetch(`${backendUrl}/api/v1/web/testimonial`);
        if (!response.ok) {
          throw new Error("Failed to fetch testimonials");
        }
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
      // Initialize Swiper only on the client side
      swiperInstanceRef.current = new Swiper(".mySwiper", {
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
        breakpoints: {
          640: { slidesPerView: 1, spaceBetween: 32 },
          768: { slidesPerView: 1, spaceBetween: 32 },
          1024: { slidesPerView: 1, spaceBetween: 32 },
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
        <div className="mb-16">
          <span className="text-sm text-gray-500 font-medium text-center block mb-2">TESTIMONIAL</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">What Our Clients Say</h2>
        </div>

        <div className="swiper mySwiper">
          <div className="swiper-wrapper">
            {testimonials.map((testimonial, index) => (
              <div
                className={`swiper-slide ${
                  currentTestimonialIndex === index ? "swiper-slide-active border-indigo-600 shadow-lg" : ""
                }`}
                key={index}
              >
                <div className="group bg-white border border-solid rounded-xl p-6 transition-all duration-500 flex items-center justify-between w-full mx-auto hover:border-indigo-600 hover:shadow-lg max-w-4xl">
                  <div className="flex items-center gap-6 w-1/3">
                    <img className="rounded-full h-24 w-24 object-cover" src={testimonial.image} alt="avatar" />
                    <div>
                      <h5 className="text-gray-900 font-medium text-xl mb-1">{testimonial.name}</h5>
                      <span className="text-sm leading-4 text-gray-500">{testimonial.designation}</span>
                    </div>
                  </div>

                  <div className="w-2/3 pl-4 py-8">
                    <p className="text-base text-gray-600 leading-6 transition-all duration-500 relative pl-6">
                      {testimonial.testimonial}
                    </p>

                    <div className="mt-4 flex items-center gap-2 text-amber-500">
                      <svg className="w-5 h-5" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M8.10326 1.31699C8.47008 0.57374 9.52992 0.57374 9.89674 1.31699L11.7063 4.98347C11.8519 5.27862 12.1335 5.48319 12.4592 5.53051L16.5054 6.11846C17.3256 6.23765 17.6531 7.24562 17.0596 7.82416L14.1318 10.6781C13.8961 10.9079 13.7885 11.2389 13.8442 11.5632L14.5353 15.5931C14.6754 16.41 13.818 17.033 13.0844 16.6473L9.46534 14.7446C9.17402 14.5915 8.82598 14.5915 8.53466 14.7446L4.91562 16.6473C4.18199 17.033 3.32456 16.41 3.46467 15.5931L4.15585 11.5632C4.21148 11.2389 4.10393 10.9079 3.86825 10.6781L0.940384 7.82416C0.346867 7.24562 0.674378 6.23765 1.4946 6.11846L5.54081 5.53051C5.86652 5.48319 6.14808 5.27862 6.29374 4.98347L8.10326 1.31699Z"
                          fill="currentColor"
                        />
                      </svg>
                      <span className="text-base font-semibold text-indigo-600">4.9</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* <div className="swiper-pagination">cc</div> */}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSlider;
