import { backendUrl } from "../../constants/constants";
import { getLink } from "@/app/services/getLink";
import LearnMore from "../ui/Learn More/LearnMore";
import Image from "next/image";
// import Link from "next/link";
// import axiosInstance from "@/lib/axios";

interface Service {
  title: string;
  shortDescription: string;
  description: string;
  homeImage: string;
  coverImage: string;
  link?: string;
}

// ${[2, 5, 8].includes(index) ? "md:col-span-2" : ""}
//                                 ${[2, 3, 8].includes(index) ? "lg:col-span-2" : ""}
//                                 ${index === 5 ? "lg:col-span-1" : ""}`}

// CTA Component to fill empty space
const ContactCTA = ({ isLastItem }: { isLastItem: boolean }) => {
  return (
    <div
      className={`relative overflow-hidden p-8 text-white rounded-[20px] shadow-lg min-h-[424px] box-gradient group
                ${isLastItem ? "md:col-span-2 lg:col-span-2" : ""}`}
    >
      <h3 className="text-[26px] leading-[34px] font-bold">Need Custom Solutions?</h3>
      <p className="text-[var(--Gray-Color)] text-base mt-7 font-normal text-[17px] leading-[28px]">
        Let&aops;s discuss how we can create tailored software solutions to address your specific business challenges.
      </p>
      <div className="absolute bottom-6">
        {/* <Link href="/contact" className="inline-flex items-center text-[var(--Blue-Color)] font-medium text-[18px]">
          Contact us
          <svg
            className="ml-2 w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>
        </Link> */}
        <LearnMore href="/contact" value="Contact us" borderClassName="bg-[var(--Blue-Color)]" />
      </div>
      <div className="absolute bottom-6 right-6 flex justify-end items-end">
        <Image
          src="/contact.png" // Replace with your actual CTA image path
          alt="Contact Us"
          className="w-[256px] h-[160px] group-hover:scale-125 group-hover:translate-x-12 group-hover:translate-y-10 duration-500 object-contain"
          width={300}
          height={200}
        />
      </div>
    </div>
  );
};

export default async function Services() {
  let services: Service[] | null = null;
  try {
    const response = await fetch(`${backendUrl}/service`, {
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
    return <div className="text-center text-white text-2xl py-10 bg-red-300">Loading...</div>;
  }

  // Check if we need to fill the last spot (when services count is 8)
  const needsFillerCard = services.length === 8;

  return (
    <section className="service-gradient">
      <div className="container mx-auto px-4 py-24 flex flex-col justify-center items-center">
        <h2 className="text-[var(--Blue-Color)] text-xl font-semibold tracking-wide uppercase mb-4">SERVICES</h2>
        <p
          className="text-[28px] leading-[42px] lg:text-[44px] lg:leading-[60px] mb-12 font-semibold
         text-white text-center mx-0"
        >
          Custom Software Solutions <br className="" /> To Solve Your Business Challenges
        </p>
        <div className="services">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[30px]">
            {services.map((service, index) => (
              <div
                key={index}
                className={`relative overflow-hidden p-8 text-white rounded-[20px] shadow-lg min-h-[424px] box-gradient group
                                ${[2, 5, 8].includes(index) ? "md:col-span-2" : ""}
                                ${[2, 3, 8].includes(index) ? "lg:col-span-2" : ""}
                                ${index === 5 ? "lg:col-span-1" : ""}`}
              >
                <h3 className="text-[26px] leading-[34px] font-bold">{service.title}</h3>
                <p className="text-[var(--Gray-Color)] text-base mt-7 font-normal text-[17px] leading-[28px]">
                  {service.shortDescription}
                </p>
                <LearnMore
                  href={getLink(service.title)}
                  value="Learn more"
                  className="lg:hidden mt-6 font-normal text-[18px]"
                  borderClassName="bg-[var(--Blue-Color)]"
                />

                <div className="absolute bottom-6 right-6 flex justify-end items-end">
                  <Image
                    src={service.coverImage}
                    alt={service.title}
                    className="w-[256px] h-[160px] group-hover:scale-125 group-hover:translate-x-12 group-hover:translate-y-10 duration-500
                    object-contain"
                    width={300}
                    height={200}
                  />
                </div>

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

            {/* Add CTA card if we have exactly 8 services */}
            {needsFillerCard && <ContactCTA isLastItem={true} />}
          </div>
        </div>
      </div>
    </section>
  );
}
