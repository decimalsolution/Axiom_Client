import SpecificServiceClient from "./page.client";
import { backendUrl } from "../../constants/constants";
import TestimonialSlider from "@/app/components/LandingPage/Hero/TestimonialSection";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;

    const fetchOptions = {
      next: { revalidate: 3600 }, // Caching and revalidation
    };

    // Fetch service data by slug
    const serviceResponse = await fetch(`${backendUrl}/api/v1/web/service/${slug}`, fetchOptions);

    // Check if the response is OK, if not throw an error
    if (!serviceResponse.ok) {
      throw new Error("Failed to fetch service data");
    }

    // Parse the JSON response from the server
    const serviceData = await serviceResponse.json();

    // Ensure service data is available
    if (!serviceData?.data) {
      throw new Error("Service data is missing");
    }

    return (
      <SpecificServiceClient data={serviceData?.data}>
        <TestimonialSlider />
      </SpecificServiceClient>
    );
  } catch (error) {
    // Log the error for debugging purposes
    console.error("Error fetching data:", error);

    // Display a user-friendly error message
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold text-red-500">Error loading service details. Please try again later.</h1>
      </div>
    );
  }
}
