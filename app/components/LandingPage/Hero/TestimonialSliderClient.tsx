"use client";

import React, { useState, useEffect, useRef } from "react";
import Swiper from "swiper";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

interface Testimonial {
  image: string;
  name: string;
  designation: string;
  testimonial: string;
  project?: string;
  projectLink?: string;
}

interface TestimonialSliderClientProps {
  testimonials: Testimonial[];
}

const TestimonialSliderClient: React.FC<TestimonialSliderClientProps> = ({ testimonials }) => {
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState(-1);
  const prevTestimonialIndexRef = useRef(0);
  const swiperInstanceRef = useRef<Swiper | null>(null);
  const collapseTimeout = useRef<NodeJS.Timeout | null>(null);
  const [isClient, setIsClient] = useState(false);
  const textRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const [isTruncated, setIsTruncated] = useState<boolean[]>([]);

  const handleMouseEnter = () => {
    swiperInstanceRef.current?.autoplay?.stop();
    if (collapseTimeout.current) {
      clearTimeout(collapseTimeout.current);
    }
  };

  const handleMouseLeave = () => {
    swiperInstanceRef.current?.autoplay?.start();
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsClient(true);
    }
  }, []);

  useEffect(() => {
    if (isClient && testimonials.length > 0) {
      swiperInstanceRef.current = new Swiper(".mySwiper", {
        modules: [Autoplay, Pagination],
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
            const newIndex = swiperInstanceRef.current?.realIndex || 0;
            setCurrentTestimonialIndex(newIndex);
            if (newIndex !== prevTestimonialIndexRef.current) {
              setExpandedIndex(-1);
              prevTestimonialIndexRef.current = newIndex;
            }
          },
        },
      });
    }
    return () => {
      swiperInstanceRef.current?.destroy();
    };
  }, [testimonials, isClient]);

  useEffect(() => {
    // Check if each testimonial is truncated
    if (textRefs.current.length === testimonials.length) {
      const truncStates = testimonials.map((_, idx) => {
        const el = textRefs.current[idx];
        if (!el) return false;
        return el.scrollHeight > el.clientHeight + 2; // +2 for rounding
      });
      setIsTruncated(truncStates);
    }
  }, [testimonials, expandedIndex, isClient]);

  return (
    <section className="py-24 bg-[#EDF3FF] relative overflow-hidden">
      {/* Decorative blurred background shapes */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[var(--Blue-Color)] opacity-10 rounded-full blur-3xl z-0" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[var(--Blue-Color)] opacity-10 rounded-full blur-3xl z-0" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-2 lg:px-4">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold">
            <span className="text-[var(--Dark-Gray-Color)]">Client</span>{" "}
            <span className="text-[var(--Blue-Color)]">Voices</span>
          </h2>
          <p className="text-[#454545] mt-4 max-w-2xl mx-auto">
            Real stories from people who&apos;ve successfully transformed their businesses with Axiom.
          </p>
        </div>

        {testimonials.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 bg-white/80 rounded-2xl shadow-inner min-h-[220px]">
            <svg
              className="w-16 h-16 text-[var(--Blue-Color)] mb-4 opacity-30"
              fill="none"
              viewBox="0 0 48 48"
              stroke="currentColor"
            >
              <path
                d="M16 20c0-6 4-10 10-10s10 4 10 10-4 10-10 10v4"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <h3 className="text-2xl font-semibold text-[var(--Dark-Gray-Color)] mb-2">No testimonials yet</h3>
            <p className="text-[#454545] text-base max-w-md text-center">
              We haven&apos;t received any client testimonials yet. Check back soon to see what our clients have to say!
            </p>
          </div>
        ) : (
          <div className="swiper mySwiper">
            <div className="swiper-wrapper">
              {testimonials.map((testimonial, index) => (
                <div
                  className={`swiper-slide transition-all duration-500 ${
                    currentTestimonialIndex === index
                      ? "swiper-slide-active scale-105 z-20"
                      : " opacity-80 scale-95 z-10"
                  }`}
                  key={index}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="group bg-white/90 backdrop-blur-lg shadow-xl rounded-2xl p-6 sm:p-8 md:p-10 transition-all duration-500 flex flex-col md:flex-row items-center md:items-center justify-between w-full mx-auto hover:shadow-2xl max-w-4xl min-h-[240px] relative overflow-hidden">
                    {/* Decorative quote icon */}
                    <svg
                      className="absolute top-4 left-4 sm:top-6 sm:left-6 w-8 h-8 sm:w-10 sm:h-10 text-[var(--Blue-Color)] opacity-10 z-0"
                      fill="none"
                      viewBox="0 0 48 48"
                      stroke="currentColor"
                    >
                      <path
                        d="M16 20c0-6 4-10 10-10s10 4 10 10-4 10-10 10v4"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="flex flex-col items-center gap-4 w-full md:w-1/3 z-10 mb-4 md:mb-0">
                      <img
                        className="rounded-full h-20 w-20 sm:h-24 sm:w-24 object-cover shadow-lg border-4 border-white group-hover:scale-110 group-hover:shadow-[var(--Blue-Color)]/30 transition-transform duration-500"
                        src={testimonial.image}
                        alt="avatar"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src = "/dummy-avatar.png";
                        }}
                      />
                      <div className="text-center">
                        <h5 className="text-[var(--Dark-Gray-Color)] font-semibold text-lg sm:text-xl mb-1 drop-shadow-sm">
                          {testimonial.name}
                        </h5>
                        <span className="text-xs sm:text-sm leading-4 text-[var(--Blue-Color)] font-medium">
                          {testimonial.designation}
                        </span>
                        {/* Project and Project Link - prominent badge below designation */}
                        {testimonial.project && (
                          <div className="mt-2 mb-1 flex justify-center">
                            {testimonial.projectLink ? (
                              <a
                                href={testimonial.projectLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block bg-[var(--Blue-Color)] text-white text-xs sm:text-sm font-semibold px-3 py-1 rounded-full shadow hover:bg-[#011633] transition-colors border border-[var(--Blue-Color)]"
                              >
                                {testimonial.project}
                              </a>
                            ) : (
                              <span className="inline-block bg-[var(--Blue-Color)] text-white text-xs sm:text-sm font-semibold px-3 py-1 rounded-full shadow border border-[var(--Blue-Color)]">
                                {testimonial.project}
                              </span>
                            )}
                          </div>
                        )}
                        {/* Star rating for small screens: below project, above testimonial */}
                        <div className="mt-2 flex items-center justify-center gap-1 text-amber-400 md:hidden">
                          {[...Array(5)].map((_, i) => (
                            <svg key={i} className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="w-full md:w-2/3 flex flex-col justify-center md:pl-8 py-2 sm:py-4 relative z-10">
                      <div className="relative">
                        <p
                          ref={(el) => {
                            textRefs.current[index] = el;
                          }}
                          className={`text-base sm:text-lg text-[var(--Dark-Gray-Color)] leading-6 sm:leading-7 transition-all duration-500 font-medium ${
                            expandedIndex === index ? "" : "line-clamp-4"
                          }`}
                        >
                          {testimonial.testimonial}
                        </p>

                        {isTruncated[index] && (
                          <button
                            onClick={() => {
                              setExpandedIndex(expandedIndex === index ? -1 : index);
                              swiperInstanceRef.current?.autoplay?.stop();
                            }}
                            className="mt-1 text-[var(--Blue-Color)] text-xs sm:text-sm font-semibold focus:outline-none underline underline-offset-2 hover:text-[#011633] transition-colors"
                          >
                            {expandedIndex === index ? "Show less" : "Read more"}
                          </button>
                        )}
                        {/* Star rating for md+ screens: below testimonial */}
                        <div className="mt-2 items-center gap-1 text-amber-400 hidden md:flex">
                          {[...Array(5)].map((_, i) => (
                            <svg key={i} className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="swiper-pagination mt-6 !relative z-20" />
          </div>
        )}
      </div>
      {/* Custom Swiper pagination styling */}
      <style jsx global>{`
        .swiper-pagination-bullet {
          width: 16px;
          height: 16px;
          background: #c7d2fe;
          opacity: 1;
          border: 2px solid var(--Blue-Color);
          margin: 0 6px !important;
          transition: background 0.3s, transform 0.3s;
        }
        .swiper-pagination-bullet-active {
          background: var(--Blue-Color);
          transform: scale(1.2);
          box-shadow: 0 0 0 4px #1c85ff33;
        }
      `}</style>
    </section>
  );
};

export default TestimonialSliderClient;
