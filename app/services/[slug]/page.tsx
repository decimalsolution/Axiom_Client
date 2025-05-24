import SpecificServiceClient from "./page.client";
import { backendUrl } from "../../constants/constants";
import TestimonialSlider from "@/app/components/LandingPage/Hero/TestimonialSection";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;

    const fetchOptions = {
      next: { revalidate: 3600 },
    };

    // const [serviceResponse, advantageResponse, processResponse, faqResponse] = await Promise.all([
    const [serviceResponse] = await Promise.all([
      fetch(`${backendUrl}/api/v1/web/service/${slug}`, fetchOptions),
      // fetch(`${backendUrl}/api/v1/web/axiom-advantage`, fetchOptions),
      // fetch(`${backendUrl}/api/v1/web/process`, fetchOptions),
      // fetch(`${backendUrl}/api/v1/web/faq`, fetchOptions),
    ]);

    // if (!serviceResponse.ok || !advantageResponse.ok || !processResponse.ok || !faqResponse.ok) {
    if (!serviceResponse.ok) {
      throw new Error("Failed to fetch data");
    }

    const [serviceData] = await Promise.all([serviceResponse.json()]);

    return (
      <SpecificServiceClient data={serviceData?.data}>
        <TestimonialSlider />
      </SpecificServiceClient>
    );
  } catch (error) {
    console.error("Error fetching data:", error);
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold text-red-500">Error loading service details. Please try again later.</h1>
      </div>
    );
  }
}
