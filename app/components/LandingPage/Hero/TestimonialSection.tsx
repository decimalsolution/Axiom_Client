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
    }, 4000); // Change testimonial every 4 seconds

    return () => clearInterval(interval);
  }, [backendUrl, testimonials.length]);

  if (loading) {
    return <Loading />;
  }

  return (
    <section className="relative w-full py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">What Our Clients Say</h2>

        {/* Card Container with Sliding Effect */}
        <div className="relative max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-xl shadow-md overflow-hidden">
          <div
            className="transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentTestimonialIndex * 100}%)` }}
          >
            {testimonials.map((testimonial: any, index: any) => (
              <div key={index} className="flex flex-col md:flex-row justify-between items-start md:items-center">
                {/* Left side: Title, Name, and Designation */}
                <div className="md:w-1/2 flex flex-col md:flex-row justify-start items-start md:items-center">
                  <div className="w-16 h-16 mb-4 md:mb-0">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                    <p className="text-gray-600">{testimonial.designation}</p>
                  </div>
                </div>

                {/* Right side: Quote */}
                <div className="md:w-1/2 flex justify-start">
                  <blockquote className="text-lg md:text-xl italic text-gray-700">{testimonial.testimonial}</blockquote>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
