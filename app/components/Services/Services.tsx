import { backendUrl } from "../../constants/constants";
import ServicesSlider from "./ServicesSlider"; // adjust the path
import { getLink } from "@/app/services/getLink";

interface Service {
  title: string;
  shortDescription: string;
  description: string;
  homeImage: string;
  coverImage: string;
  link?: string;
  slug: string;
}

export default async function Services() {
  let services: Service[] | null = null;

  try {
    const response = await fetch(`${backendUrl}/api/v1/web/services?showInCard=true`, {
      next: { revalidate: 10 },
    });

    if (!response.ok) throw new Error(`Failed to fetch services data: ${response.statusText}`);

    const data = await response.json();
    services = data.data;
  } catch (error) {
    console.error("Error fetching Services Data:", error);
  }

  if (!services) {
    return <div className="text-center text-white text-2xl py-10 bg-red-300">Loading...</div>;
  }

  return (
    <section className="service-gradient">
      <div className="container mx-auto px-4 py-12 sm:px-6 md:px-8 lg:px-16">
        <h2 className="text-[var(--Blue-Color)] text-2xl sm:text-3xl font-semibold tracking-wide uppercase mb-4 text-center">
          SERVICES
        </h2>
        <p className="text-[24px] sm:text-[28px] lg:text-[32px] font-semibold text-white text-center mb-8 leading-tight sm:leading-snug">
          Let’s Automate Without Limits
        </p>

        {/* Adjust ServicesSlider for responsiveness */}
        <div className="w-full">
          <ServicesSlider services={services} />
        </div>
      </div>
    </section>
  );
}
