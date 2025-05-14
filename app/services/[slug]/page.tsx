import SpecificServiceClient from "./page.client";
import { backendUrl } from "../../constants/constants";
import TestimonialSlider from "@/app/components/LandingPage/Hero/TestimonialSection";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;

    const fetchOptions = {
      next: { revalidate: 3600 },
    };

    const [serviceResponse, advantageResponse, processResponse, faqResponse] = await Promise.all([
      fetch(`${backendUrl}/api/v1/web/service/${slug}`, fetchOptions),
      fetch(`${backendUrl}/api/v1/web/axiom-advantage`, fetchOptions),
      fetch(`${backendUrl}/api/v1/web/process`, fetchOptions),
      fetch(`${backendUrl}/api/v1/web/faq`, fetchOptions),
    ]);

    if (!serviceResponse.ok || !advantageResponse.ok || !processResponse.ok || !faqResponse.ok) {
      throw new Error("Failed to fetch data");
    }

    const [serviceData, advantageData, processData, faqData] = await Promise.all([
      serviceResponse.json(),
      advantageResponse.json(),
      processResponse.json(),
      faqResponse.json(),
    ]);

    return (
      <SpecificServiceClient
        data={serviceData?.data}
        advantagesData={advantageData.data}
        processSteps={processData.data.steps}
        faqs={faqData.data}
      >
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
