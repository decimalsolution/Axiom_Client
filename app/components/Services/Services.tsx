import { backendUrl } from "../../constants/constants";
import { getLink } from "@/app/services/getLink";
import LearnMore from "../ui/Learn More/LearnMore";
import Image from "next/image";

interface Service {
  title: string;
  shortDescription: string;
  description: string;
  homeImage: string;
  coverImage: string;
  link?: string;
}
export default async function Services() {
  let services: Service[] | null = null;
  try {
    const response = await fetch(`${backendUrl}/api/v1/service`, {
      next: {
        revalidate: 300,
      },
    });
    if (!response.ok) {
      console.error("Failed to fetch services data:", response.statusText);
    }

    const data = await response.json();
    services = data.data;
  } catch (error) {
    console.log("Error fetching Services Data:", error);
  }

  if (!services) {
    return (
      <div className="text-center text-white text-2xl py-10 bg-red-300">
        Loading...
      </div>
    );
  }
  return (
    <section className="service-gradient">
      <div className="container mx-auto px-4 py-24 flex flex-col justify-center items-center">
        <h2 className="text-[var(--Blue-Color)] text-sm font-semibold tracking-wide uppercase mb-4">
          SERVICES
        </h2>
        <h3
          className="text-[28px] leading-[42px] lg:text-[44px] lg:leading-[60px] mb-12 font-semibold
         text-white text-center mx-0"
        >
          Provides Custom <br className="md:hidden" /> Software For Optimized{" "}
          <br className="hidden lg:inline-block md:flex" /> Processes,
          Innovation, <br className="md:hidden" /> and Growth.
        </h3>
        <div className="services">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[30px]">
            {services.map((service, index) => (
              <div
                key={index}
                className={`relative overflow-hidden p-8 text-white rounded-[20px] shadow-lg min-h-[424px] box-gradient group
                                ${
                                  [2, 5, 8].includes(index)
                                    ? "md:col-span-2"
                                    : ""
                                } 
                                ${
                                  [2, 3, 8].includes(index)
                                    ? "lg:col-span-2"
                                    : ""
                                } 
                                ${index === 5 ? "lg:col-span-1" : ""}`}
              >
                <h4 className="text-[26px] leading-[34px] font-bold">
                  {service.title}
                </h4>
                <p className="text-[var(--Gray-Color)] text-base mt-7 font-normal text-[17px] leading-[28px]">
                  {service.shortDescription}
                </p>
                {/* ######################### This block is hidden on web view ######################### */}
                <LearnMore
                  href={getLink(service.title)}
                  value="Learn more"
                  className="lg:hidden mt-6 font-normal text-[18px]"
                  borderClassName="bg-[var(--Blue-Color)]"
                />

                <div className="absolute bottom-6 right-6 flex justify-end items-end">
                  {/* <img
                    src={service.coverImage}
                    alt={service.title}
                    className="w-auto h-auto group-hover:scale-125 group-hover:translate-x-12 group-hover:translate-y-10 duration-500
                    lg:max-h-[200px] max-h-[160px] max-w-[256px]"
                  /> */}

                  <Image
                    src={service.coverImage}
                    alt={service.title}
                    className="w-[256px] h-[160px] group-hover:scale-125 group-hover:translate-x-12 group-hover:translate-y-10 duration-500
                    object-contain"

                    width={300}
                    height={200}
                  />
                </div>

                {/* ######################### This block is hidden on mobile ######################### */}
                <div className="absolute bottom-6 lg:inline-block hidden">
                  {[2, 3, 8].includes(index) && (
                    <LearnMore
                      href={getLink(service.title)}
                      value="Learn more"
                      borderClassName="bg-[var(--Blue-Color)]"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
