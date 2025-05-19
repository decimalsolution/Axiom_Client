import React from "react";
import { backendUrl } from "@/app/constants/constants";
import Loading from "@/app/loading";
import TestimonialSliderClient from "./TestimonialSliderClient";

interface Testimonial {
  image: string;
  name: string;
  designation: string;
  testimonial: string;
  project?: string;
  projectLink?: string;
}

const fetchTestimonials = async (): Promise<Testimonial[]> => {
  try {
    const response = await fetch(`${backendUrl}/api/v1/web/testimonial`, {
      cache: "no-store",
      next: {
        revalidate: 0,
      },
    });
    if (!response.ok) throw new Error("Failed to fetch testimonials");
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    return [];
  }
};

const TestimonialSection = async () => {
  const testimonials = await fetchTestimonials();

  if (!testimonials || testimonials.length === 0) {
    return (
      <div className="text-center text-gray-500 text-xl py-10">
        <Loading />
      </div>
    );
  }

  return <TestimonialSliderClient testimonials={testimonials} />;
};

export default TestimonialSection;
