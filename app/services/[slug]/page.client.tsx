"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useRouter } from "next/navigation";
import TechStackSection from "@/app/components/LandingPage/Hero/TechStackSection";
import HeroSection from "@/app/components/LandingPage/Hero/FutureContact";
import ServicesCover from "@/app/components/ui/ServicesCover";

interface Service {
  slug: string;
  serviceIcon: string;
  serviceTitle: string;
  serviceDescription: string;
}
interface ServiceAdvantage {
  image: string;
  title: string;
  description: string;
}

interface ServiceStep {
  stepNo: number;
  title: string;
  description: string;
}

interface ServiceFaq {
  question: string;
  answer: string;
}

interface Webdata {
  _id: string;
  blocked?: boolean;
  homeImage?: string;
  coverImage: string;
  title: string;
  subTitle: string;
  description: string;
  aboutSlogan: string;
  aboutSloganPartTwo?: string;
  aboutTitle: string;
  aboutDescription: string;
  serviceIcon: string;
  serviceTitle: string;
  serviceDescription: string;
  isParent?: boolean;
  parentService?: string;
  childServices?: Service[];
  serviceSpecificAdvantages?: ServiceAdvantage[];
  serviceSpecificSteps?: ServiceStep[];
  serviceSpecificFaqs?: ServiceFaq[];
}
interface SpecificServiceClientProps {
  data: Webdata;
  error?: string;
  children?: React.ReactNode;
}

export default function SpecificServiceClient({ data, error, children }: SpecificServiceClientProps) {
  const router = useRouter();

  if (error) {
    return (
      <div className="mx-auto w-fit text-red-600 py-20 text-center">
        {error}
        <button
          onClick={() => router.refresh()}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 block mx-auto"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <>
      <ServicesCover
        coverImage="/about/cover.png"
        title={data.title}
        subTitle={data.subTitle}
        shortDescription={data.description}
      />

      <section className="custom-container mx-auto mb-20">
        <div className="grid md:grid-cols-2 py-20 gap-y-5 text-center md:text-start">
          <div className="left mb-5">
            <h3 className="mb-[50px] text-black text-2xl md:text-3xl !leading-tight font-semibold lg:max-w-lg">
              {data.aboutSlogan} <br />
              {data.aboutSloganPartTwo && data.aboutSloganPartTwo.length > 0 && (
                <span className="text-3xl md:text-4xl font-bold">{data.aboutSloganPartTwo}</span>
              )}
              {/* <span className="text-3xl md:text-4xl font-bold">{data.title.toUpperCase()} Together</span> */}
            </h3>
            <Link
              href="#"
              className="bg-[var(--Blue-Color)] text-lg text-white font-medium py-5 px-6 rounded-md hover:bg-[#011633] transition-colors duration-300 hidden md:inline-block"
            >
              Book a Call
            </Link>
          </div>
          <div className="right text-[#454545] space-y-[25px]">
            <p className="text-2xl font-bold">{data.aboutTitle}</p>
            <p className="text-lg">{data.aboutDescription}</p>
            <Link
              href="#"
              className="bg-[var(--Blue-Color)] text-lg text-white font-medium py-5 px-6 rounded-md hover:bg-[#011633] transition-colors duration-300 md:hidden inline-block"
            >
              Book a Call
            </Link>
          </div>
        </div>

        <div className="relative w-full h-64 md:h-[640px] rounded-3xl overflow-hidden">
          <Image src={data.coverImage} alt="Web Development Service Image" fill className="object-cover" priority />
        </div>
      </section>

      <section className="bg-[#EDF3FF] py-16 px-4">
        <div className="custom-container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-[44px] font-semibold mb-5 text-black leading-[1]">{data.serviceTitle}</h2>
            <p className="text-[#454545] max-w-3xl mx-auto text-lg">{data.serviceDescription}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-[30px]">
            {data.childServices?.map((service, idx, arr) => {
              const isOdd = arr.length % 2 === 1;
              const isLast = idx === arr.length - 1;

              if (isOdd && isLast) {
                // Center last odd item by spanning two columns and using flexbox
                return (
                  <div key={service.slug} className="md:col-span-2 flex justify-center">
                    <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow text-center lg:text-start w-full max-w-[700px]">
                      <div className="mb-[30px] flex justify-center items-center lg:justify-start lg:items-start">
                        <div className="relative w-20 h-20">
                          <Image src={service.serviceIcon} alt={service.serviceTitle} fill className="object-contain" />
                        </div>
                      </div>
                      <h3 className="text-2xl md:text-[32px] font-semibold mb-[20px] text-black">
                        {service.serviceTitle}
                      </h3>
                      <p className="text-lg mb-[40px] text-[#454545]">{service.serviceDescription}</p>
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center text-blue-500 hover:text-blue-600 transition-colors"
                      >
                        Read More
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                );
              }

              // Normal cards without changes
              return (
                <div
                  key={service.slug}
                  className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow text-center lg:text-start"
                >
                  <div className="mb-[30px] flex justify-center items-center lg:justify-start lg:items-start">
                    <div className="relative w-20 h-20">
                      <Image src={service.serviceIcon} alt={service.serviceTitle} fill className="object-contain" />
                    </div>
                  </div>
                  <h3 className="text-2xl md:text-[32px] font-semibold mb-[20px] text-black">{service.serviceTitle}</h3>
                  <p className="text-lg mb-[40px] text-[#454545]">{service.serviceDescription}</p>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center text-blue-500 hover:text-blue-600 transition-colors"
                  >
                    Read More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <HeroSection />
      <section className="py-16 lg:py-[100px] px-4">
        <div className="custom-container mx-auto">
          <h2 className="text-2xl md:text-4xl lg:text-[44px] font-semibold text-center mb-5">The Axiom Advantage</h2>
          <p className="text-[#454545] text-lg text-center max-w-4xl mx-auto mb-12">
            We go beyond standard web development to deliver solutions that are strategically aligned with your business
            goals, designed to scale, and built to foster innovation.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {(data.serviceSpecificAdvantages || []).map((adv, idx, arr) => {
              const isOdd = arr.length % 2 === 1;
              const isLast = idx === arr.length - 1;

              if (isOdd && isLast) {
                return (
                  <div key={idx} className="md:col-span-2 flex justify-center">
                    <div className="px-5 py-6 md:p-6 bg-white rounded-[20px] border border-[#E7EAF2] hover:shadow-2xl duration-200 transition-shadow w-full md:w-1/2">
                      <div className="flex gap-4 flex-col justify-center lg:justify-start lg:items-start items-center text-center lg:text-start">
                        <div className="flex-shrink-0 w-[70px] h-[70px] relative">
                          <Image src={adv.image} alt={adv.title} fill className="object-contain" />
                        </div>
                        <div>
                          <h3 className="text-2xl text-[#1C2539] font-semibold mb-5">{adv.title}</h3>
                          <p className="text-[#304874] text-lg">{adv.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={idx}
                  className="px-5 py-6 md:p-6 bg-white rounded-[20px] border border-[#E7EAF2] hover:shadow-2xl duration-200 transition-shadow"
                >
                  <div className="flex gap-4 flex-col justify-center lg:justify-start lg:items-start items-center text-center lg:text-start">
                    <div className="flex-shrink-0 w-[70px] h-[70px] relative">
                      <Image src={adv.image} alt={adv.title} fill className="object-contain" />
                    </div>
                    <div>
                      <h3 className="text-2xl text-[#1C2539] font-semibold mb-5">{adv.title}</h3>
                      <p className="text-[#304874] text-lg">{adv.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* <WebProcessSection /> */}
      <section className="bg-process text-white py-10 lg:pt-[100px] lg:pb-[130px] px-4">
        <div className="custom-container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Process</h2>
            <p className="text-gray-400 max-w-3xl mx-auto">
              We follow a proven, collaborative process to ensure every web development project aligns perfectly with
              your business goals and vision.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {(data.serviceSpecificSteps || []).map((step, idx) => (
              <div
                key={idx}
                className="relative z-50 text-center lg:text-start flex flex-col justify-center items-center
                lg:justify-start lg:items-start"
              >
                <div className="mb-10">
                  <div className="w-[46px] h-[46px] flex items-center justify-center rounded-full bg-blue-500 text-white font-semibold">
                    {step.stepNo}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-5">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
            ))}

            <div className="hidden lg:block absolute border border-[#1D3F6D] w-full top-5"></div>
          </div>
        </div>
      </section>
      {children}
      <TechStackSection />
      {/* <FAQs /> */}
      <section className="custom-container grid lg:grid-cols-2 py-14 gap-x-5">
        <div className="mb-16 flex flex-col justify-center items-center text-center lg:text-start lg:justify-start lg:items-start">
          <h2 className="text-2xl md:text-4xl lg:text-[44px] lg:leading-[60px] font-semibold mb-5">
            Got Questions? <br /> We&apos;ve Got Answers!
          </h2>
          <p className="text-[#454545] max-w-lg mb-[60px]">
            Want to discuss your project ideas, or are ready to start planning your next digital transformation,
            we&apos;ve got the answers you&apos;re looking for. Reach out to us today, and let&apos;s bring your vision
            to life with expert guidance and support from Axiom!
          </p>
          <Link
            href="/contact#calendly"
            className="bg-[var(--Blue-Color)] text-lg text-white font-medium py-5 px-6 rounded-md hover:bg-[#011633] transition-colors duration-300"
          >
            Book a Call
          </Link>
        </div>
        <Accordion type="single" collapsible className="w-full space-y-4">
          {(data.serviceSpecificFaqs || []).map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border rounded-[8px] px-7 hover:border-[#002FF5] hover:shadow-faq-shadow text-start"
            >
              <AccordionTrigger className="text-[#2B3E61] !no-underline md:text-xl font-semibold text-start">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-[#304874] md:text-lg">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  );
}
