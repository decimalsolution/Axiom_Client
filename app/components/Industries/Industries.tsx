import Image from "next/image";
import Link from "next/link";
import { backendUrl } from "../../constants/constants";
import LearnMore from "../ui/Learn More/LearnMore";

interface Industries {
  title: string;
  shortDescription: string;
  description: string;
  homeImage: string;
  coverImage: string;
  link?: string;
  slug: string;
}

interface Industries {
  title: string;
  shortDescription: string;
  description: string;
  homeImage: string;
  coverImage: string;
  link?: string;
  slug: string;
}

const industries1: Industries[] = [
  {
    title: "Healthcare",
    shortDescription: "Innovative digital solutions for modern healthcare.",
    description: "We deliver apps that streamline patient care, telemedicine, and medical management systems for hospitals and clinics.",
    homeImage: "/LandingPage/industries/Healthcare.png",
    coverImage: "/LandingPage/industries/Healthcare.png",
    slug: "healthcare"
  },
  {
    title: "Finance",
    shortDescription: "Secure and scalable fintech solutions.",
    description: "Our financial software helps banks, fintechs, and startups offer reliable and secure digital services.",
    homeImage: "/LandingPage/industries/Finance.png",
    coverImage: "/LandingPage/industries/Finance.png",
    slug: "finance"
  },
  {
    title: "Restaurant",
    shortDescription: "Custom solutions for modern food businesses.",
    description: "From ordering systems to delivery platforms, we build tools that streamline the food and beverage industry.",
    homeImage: "/LandingPage/industries/Restaurant.png",
    coverImage: "/LandingPage/industries/Restaurant.png",
    slug: "restaurant"
  },
  {
    title: "Ecommerce",
    shortDescription: "Next-gen shopping experiences across platforms.",
    description: "We develop feature-rich ecommerce platforms for web and mobile, driving growth and engagement.",
    homeImage: "/LandingPage/industries/Ecommerce.png",
    coverImage: "/LandingPage/industries/Ecommerce.png",
    slug: "ecommerce"
  },
  {
    title: "Logistic",
    shortDescription: "Empowering logistics and delivery systems.",
    description: "Our apps help logistics companies with fleet management, real-time tracking, and inventory solutions.",
    homeImage: "/LandingPage/industries/Logistic.png",
    coverImage: "/LandingPage/industries/Logistic.png",
    slug: "logistic"
  },
  {
    title: "Data Management",
    shortDescription: "Smart systems for handling big data.",
    description: "We build data pipelines, dashboards, and automation tools to support decision-making and data-driven businesses.",
    homeImage: "/LandingPage/industries/data-management.png",
    coverImage: "/LandingPage/industries/data-management.png",
    slug: "data-management"
  },
  {
    title: "Travel",
    shortDescription: "Digital tools for travel and hospitality.",
    description: "We develop booking engines, travel planners, and tourism platforms for a seamless travel experience.",
    homeImage: "/LandingPage/industries/Travel.png",
    coverImage: "/LandingPage/industries/Travel.png",
    slug: "travel"
  },
  {
    title: "Real Estate",
    shortDescription: "Revolutionizing property management.",
    description: "From listings to virtual tours, we create real estate apps that make buying and selling easy and accessible.",
    homeImage: "/LandingPage/industries/Estate.png",
    coverImage: "/LandingPage/industries/Estate.png",
    slug: "real-estate"
  },
  {
    title: "Education",
    shortDescription: "Smart learning for the digital era.",
    description: "We craft e-learning platforms, LMS, and virtual classrooms that engage students and educators alike.",
    homeImage: "/LandingPage/industries/Education.png",
    coverImage: "/LandingPage/industries/Education.png",
    slug: "education"
  },
  {
    title: "Social Networking",
    shortDescription: "Building communities with scalable tech.",
    description: "From messaging apps to full-scale social platforms, we power digital connections at scale.",
    homeImage: "/LandingPage/industries/Social.png",
    coverImage: "/LandingPage/industries/Social.png",
    slug: "social-networking"
  },
  {
    title: "Agriculture",
    shortDescription: "Technology to boost agricultural productivity.",
    description: "We build smart farming and supply chain apps to support modern agricultural practices and agribusinesses.",
    homeImage: "/LandingPage/industries/Agriculture.png",
    coverImage: "/LandingPage/industries/Agriculture.png",
    slug: "agriculture"
  },
  {
    title: "Entertainment",
    shortDescription: "Engaging apps for media and entertainment.",
    description: "From video streaming to event apps, we deliver immersive experiences for creators and consumers.",
    homeImage: "/LandingPage/industries/Entertainment.png",
    coverImage: "/LandingPage/industries/Entertainment.png",
    slug: "entertainment"
  }
];


export default function Industries() {
  let industries: Industries[] | null = null;
  industries = industries1

  return (
    <>

      <div className="grid grid-cols-1 gap-[30px] w-full md:hidden">
        {industries.map((industry, index) => (
          <div
           // href={`/industries/${industry.slug}`}
            key={`mobile-${index}`}
            className="relative overflow-hidden p-8 text-white rounded-[20px] shadow-lg min-h-[524px] box-gradient group"
          >
            <h3 className="text-[26px] leading-[34px] font-bold">{industry.title}</h3>
            <p className="text-[var(--Gray-Color)] text-base mt-7 font-normal text-[17px] leading-[28px]">
              {industry.shortDescription}
            </p>
            {/* <LearnMore
              href={`/industries/${industry.slug}`}
              value="Learn more"
              className="mt-6 font-normal text-[18px]"
              borderClassName="bg-[var(--Blue-Color)]"
              showLink={false}
            /> */}
            <div className="absolute bottom-6 right-6 flex justify-end items-end">
              <Image
                src={industry.coverImage}
                alt={industry.title}
                className="w-[256px] h-[160px] group-hover:scale-125 group-hover:translate-x-12 group-hover:translate-y-10 duration-500 object-contain"
                width={300}
                height={200}
              />
            </div>
          </div>
        ))}
      </div>

      {/* ✅ Desktop view: Flowbite Carousel */}
      <div id="controls-carousel" className="relative w-full hidden md:block" data-carousel="static">
        <div className="flex flex-row gap-[30px] overflow-x-auto pb-4 w-full">
          {industries.map((industry, index) => (
            <div
             // href={`/industries/${industry.slug}`}
              key={`carousel-${index}`}
              data-carousel-item={index === 0 ? "active" : ""}
              className="flex-shrink-0 w-[320px] relative overflow-hidden p-8 text-white rounded-[20px] shadow-lg min-h-[524px] box-gradient group"
            >
              <h3 className="text-[26px] leading-[34px] font-bold">{industry.title}</h3>
              <p className="text-[var(--Gray-Color)] text-base mt-7 font-normal text-[17px] leading-[28px]">
                {industry.shortDescription}
              </p>
              {/* <LearnMore
                href={`/industries/${industry.slug}`}
                value="Learn more"
                className="mt-6 font-normal text-[18px]"
                borderClassName="bg-[var(--Blue-Color)]"
                showLink={false}
              /> */}
              <div className="absolute bottom-6 right-6 flex justify-end items-end">
                <Image
                  src={industry.coverImage}
                  alt={industry.title}
                  className="w-[256px] h-[160px] group-hover:scale-125 group-hover:translate-x-12 group-hover:translate-y-10 duration-500 object-contain"
                  width={300}
                  height={200}
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </>
  );
}
