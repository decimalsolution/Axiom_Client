"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { backendUrl } from "@/app/constants/constants";
import Loading from "@/app/loading";

export default function ClientVoices() {
  interface Testimonial {
    id: number;
    quote: string;
    name: string;
    title: string;
    image: string;
  }

  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expanded, setExpanded] = useState<{ [key: number]: boolean }>({});
  const quoteRef = useRef<HTMLDivElement>(null);
  const [showReadMore, setShowReadMore] = useState(false);
  const MAX_HEIGHT = 120; // px, about 3 lines

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await fetch(`${backendUrl}/api/v1/web/testimonial`);
        if (!response.ok) throw new Error("Failed to fetch testimonials");
        const data = await response.json();
        // Map API fields to local structure
        const mapped = (data.data || []).map(
          (
            t: {
              testimonial: string;
              name: string;
              designation: string;
              title: string;
              image: string;
            },
            idx: number
          ) => ({
            id: idx + 1,
            quote: t.testimonial || "",
            name: t.name || "",
            title: t.designation || t.title || "",
            image: t.image || "/placeholder.svg?height=400&width=400",
          })
        );
        setTestimonials(mapped);
      } catch (error) {
        console.error("Error fetching testimonials:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  useEffect(() => {
    // Check if the quote overflows
    if (quoteRef.current) {
      setShowReadMore(
        quoteRef.current.scrollHeight > quoteRef.current.clientHeight + 2 // +2 for rounding
      );
    }
  }, [currentIndex, testimonials, expanded]);

  useEffect(() => {
    // Reset expanded state on slide change
    setExpanded((prev) => ({ ...prev, [currentIndex]: false }));
  }, [currentIndex]);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1));
  };

  if (loading) {
    return <Loading />;
  }
  if (!testimonials.length) {
    return <div className="text-center text-gray-400 py-10">No testimonials found.</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="text-5xl font-bold">
          <span className="text-black">Client</span> <span className="text-blue-500">Voices</span>
        </h2>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Real stories from people who&apos;ve successfully transformed their businesses with Axiom.
        </p>
      </div>

      <div className="relative">
        <div className="relative h-80 w-full max-w-3xl mx-auto">
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/80 shadow-md hover:bg-white transition-all"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div className="relative h-full w-full">
            {testimonials.map((testimonial, index) => {
              // Calculate position relative to current index
              let position = index - currentIndex;
              if (position < -Math.floor(testimonials.length / 2)) position += testimonials.length;
              if (position > Math.floor(testimonials.length / 2)) position -= testimonials.length;

              // Calculate the angle based on position (in radians)
              const angle = position * (Math.PI / 4);

              // Calculate radius - how far from center
              const radius = 150;

              // Calculate x and y coordinates based on angle and radius
              const x = Math.sin(angle) * radius;
              const y = -Math.cos(angle) * radius * 0.3; // Flatten the circle to make it more of an arc

              // Calculate z-index based on position
              const zIndex = 20 - Math.abs(position) * 5;

              // Calculate scale based on position
              const scale = 1 - Math.abs(position) * 0.2;

              return (
                <div
                  key={testimonial.id}
                  className="absolute top-1/2 left-1/2 transition-all duration-500 ease-in-out"
                  style={{
                    transform: `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale})`,
                    zIndex: zIndex,
                    opacity: 1 - Math.abs(position) * 0.3,
                  }}
                >
                  <div
                    className={cn(
                      "w-48 h-48 rounded-lg overflow-hidden transition-all duration-500",
                      position !== 0 && "filter grayscale"
                    )}
                    style={{
                      width: `${200 * scale}px`,
                      height: `${200 * scale}px`,
                    }}
                  >
                    <Image
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={200}
                      height={200}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = "/dummy-avatar.png";
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/80 shadow-md hover:bg-white transition-all"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
        <div className="text-center mb-6">
          <blockquote className="text-2xl md:text-3xl max-w-4xl mx-auto">
            <span className="text-5xl font-serif leading-none inline-block w-full text-start">&quot;</span>
            <span className="font-medium">
              <div
                ref={quoteRef}
                className={`relative w-full mx-auto transition-all duration-300 ${
                  expanded[currentIndex] ? "" : "overflow-hidden"
                }`}
                style={
                  expanded[currentIndex]
                    ? {}
                    : {
                        maxHeight: MAX_HEIGHT,
                        WebkitMaskImage: showReadMore
                          ? "linear-gradient(180deg, #000 70%, transparent 100%)"
                          : undefined,
                      }
                }
              >
                {testimonials[currentIndex].quote}
              </div>
              {showReadMore && (
                <button
                  className="mt-2 text-blue-600 text-base font-semibold focus:outline-none hover:underline transition-colors duration-300"
                  onClick={() => setExpanded((prev) => ({ ...prev, [currentIndex]: !expanded[currentIndex] }))}
                >
                  {expanded[currentIndex] ? "Show less" : "Read more"}
                </button>
              )}
              <span className="text-5xl font-serif leading-none inline-block w-full text-end">&quot;</span>
            </span>
          </blockquote>
        </div>

        <div className="text-center mb-6">
          <h3 className="font-medium text-lg">{testimonials[currentIndex].name}</h3>
          <p className="text-gray-500 text-sm">{testimonials[currentIndex].title}</p>
        </div>
      </div>
    </div>
  );
}
