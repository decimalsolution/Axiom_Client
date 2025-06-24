'use client';
import { backendUrl } from "../../constants/constants";
import { getLink } from "@/app/services/getLink";
import LearnMore from "../ui/Learn More/LearnMore";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { log } from "console";
import Industries from "../Industries/Industries";

interface Service {
  title: string;
  shortDescription: string;
  description: string;
  homeImage: string;
  coverImage: string;
  link?: string;
  slug: string;
}

export default function Services({ services }: { services: Service[] }) {
  const [checked, setChecked] = useState(true)
  if (!services) {
    return <div className="text-center text-white text-2xl py-10 bg-red-300">Loading...</div>;
  }

  if (checked) {
    return (
      <section className="service-gradient">

        <div className="container mx-auto px-4 py-24 flex flex-col justify-center items-center">
          <div className="flex flex-row justify-between items-center w-50 " >
            <h2 className="text-[var(--Blue-Color)] text-4xl font-semibold tracking-wide uppercase  p-8">SERVICES</h2>
            <label className="inline-flex items-center cursor-pointer">
              <input type="checkbox" value="" className="sr-only peer" checked={checked} onChange={() => setChecked(!checked)} />
              <div className="relative w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600"></div>
              <span className="ms-3 text-sm font-medium text-gray-900 dark:text-gray-300"></span>
            </label>
            <h2 className="text-[var(--Blue-Color)] text-4xl font-semibold tracking-wide uppercase  p-8">INDUSTRIES</h2>
          </div>

          <p className="text-[28px] leading-[42px] lg:text-[44px] lg:leading-[60px] mb-12 font-semibold text-white text-center mx-0">
            Agentic Automation: Built to Automate Your Business Needs
          </p>

          <Industries />
        </div>
      </section>
    );
  }
  return (
    <section className="service-gradient">
      <div className="container mx-auto px-4 py-24 flex flex-col justify-center items-center">
        <div className="flex flex-row justify-between items-center w-50 " >
          <h2 className="text-[var(--Blue-Color)] text-4xl font-semibold tracking-wide uppercase h-50 p-8">SERVICES</h2>
          <label className="inline-flex items-center cursor-pointer">
            <input type="checkbox" value="" className="sr-only peer" checked={checked} onChange={() => setChecked(!checked)} />
            <div className="relative w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600"></div>
            <span className="ms-3 text-sm font-medium text-gray-900 dark:text-gray-300"></span>
          </label>
          <h2 className="text-[var(--Blue-Color)] text-4xl font-semibold tracking-wide uppercase  p-8">INDUSTRIES</h2>
        </div>
        <p className="text-[28px] leading-[42px] lg:text-[44px] lg:leading-[60px] mb-12 font-semibold text-white text-center mx-0">
          Let’s Automate Without Limits
        </p>

        {/* ✅ Mobile view: Vertical Scroll */}
        <div className="grid grid-cols-1 gap-[30px] w-full md:hidden">
          {services.map((service, index) => (
            <Link
              href={`/services/${service.slug}`}
              key={`mobile-${index}`}
              className="relative overflow-hidden p-8 text-white rounded-[20px] shadow-lg min-h-[524px] box-gradient group"
            >
              <h3 className="text-[26px] leading-[34px] font-bold">{service.title}</h3>
              <p className="text-[var(--Gray-Color)] text-base mt-7 font-normal text-[17px] leading-[28px]">
                {service.shortDescription}
              </p>
              <LearnMore
                href={`/services/${service.slug}`}
                value="Learn more"
                className="mt-6 font-normal text-[18px]"
                borderClassName="bg-[var(--Blue-Color)]"
                showLink={false}
              />
              <div className="absolute bottom-6 right-6 flex justify-end items-end">
                <Image
                  src={service.coverImage}
                  alt={service.title}
                  className="w-[256px] h-[160px] group-hover:scale-125 group-hover:translate-x-12 group-hover:translate-y-10 duration-500 object-contain"
                  width={300}
                  height={200}
                />
              </div>
            </Link>
          ))}
        </div>

        {/* ✅ Desktop view: Flowbite Carousel */}
        <div id="controls-carousel" className="relative w-full hidden md:block" data-carousel="static">
          <div className="flex flex-row gap-[30px] overflow-x-auto pb-4 w-full">
            {services.map((service, index) => (
              <Link
                href={`/services/${service.slug}`}
                key={`carousel-${index}`}
                data-carousel-item={index === 0 ? "active" : ""}
                className="flex-shrink-0 w-[320px] relative overflow-hidden p-8 text-white rounded-[20px] shadow-lg min-h-[524px] box-gradient group"
              >
                <h3 className="text-[26px] leading-[34px] font-bold">{service.title}</h3>
                <p className="text-[var(--Gray-Color)] text-base mt-7 font-normal text-[17px] leading-[28px]">
                  {service.shortDescription}
                </p>
                <LearnMore
                  href={`/services/${service.slug}`}
                  value="Learn more"
                  className="mt-6 font-normal text-[18px]"
                  borderClassName="bg-[var(--Blue-Color)]"
                  showLink={false}
                />
                <div className="absolute bottom-6 right-6 flex justify-end items-end">
                  <Image
                    src={service.coverImage}
                    alt={service.title}
                    className="w-[256px] h-[160px] group-hover:scale-125 group-hover:translate-x-12 group-hover:translate-y-10 duration-500 object-contain"
                    width={300}
                    height={200}
                  />
                </div>
              </Link>
            ))}
          </div>


        </div>
      </div>
    </section>
  );
}
