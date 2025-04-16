"use client";
import { useState, useEffect } from "react";
import { backendUrl } from "@/app/constants/constants";
import Loading from "@/app/loading";

export default function TestimonialSection() {
  const [testimonials, setTestimonials]: any = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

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

    const interval = setInterval(() => {
      setCurrentTestimonialIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [backendUrl, testimonials.length]);

  if (loading) {
    return <Loading />;
  }

  return (
    <section className="relative w-full py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">What Our Clients Say</h2>

        <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-xl shadow-md">
          {/* Testimonial Content */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            {/* Left side: Title, Name, and Designation */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
              <div>
                <img
                  src={testimonials[currentTestimonialIndex]?.image}
                  alt={testimonials[currentTestimonialIndex]?.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
              </div>
            </div>
            {/* Right side: Quote */}
            <div className="md:w-1/2 flex justify-end">
              <blockquote className="text-lg md:text-xl italic text-gray-700 mb-8">
                {testimonials[currentTestimonialIndex]?.testimonial}
              </blockquote>
            </div>
          </div>
          <div className="md:w-1/2 mb-8 md:mb-0">
            <h4 className="font-bold text-gray-900 text-lg">{testimonials[currentTestimonialIndex]?.name}</h4>
            <p className="text-gray-600">{testimonials[currentTestimonialIndex]?.designation}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
