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
      <div className="container mx-auto px-4 py-24 flex flex-col justify-center items-center">
        <h2 className="text-[var(--Blue-Color)] text-xl font-semibold tracking-wide uppercase mb-4">SERVICES</h2>
        <p className="text-[28px] leading-[42px] lg:text-[44px] lg:leading-[60px] mb-12 font-semibold text-white text-center">
          Let’s Automate Without Limits
        </p>

        
        <ServicesSlider services={services} />
      </div>
    </section>
  );
}
