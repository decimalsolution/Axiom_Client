"use client";
import Image from "next/image";
import Link from "next/link";
import pic from "@/public/CTA/representation.png";

export default function AxiomCTASection() {
  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Div */}
          <div
            className="flex flex-col justify-start items-start md:justify-normal lg:justify-normal xl:justify-normal
          lg:items-start xl:items-start md:text-start lg:text-start xl:text-start"
          >
            <h2
              className="text-[32px] leading-[42px] font-semibold md:text-3xl lg:text-4xl lg:font-bold text-gray-900 mb-4 md:pr-5
            lg:text-start"
            >
              Why AXIOM?
            </h2>
            <p className="text-[18px] leading-[30px] text-[#454545] mb-10 md:pr-7">
              Axiom doesn&apos;t just deliver code; we deliver confidence. Here&apos;s what makes us the right partner
              for your vision; <br />
              &#8594; <b> Transparent Pricing, </b> No Hidden Fees <br />
              &#8594; Ongoing Support, <b>Always Here </b> <br />
              &#8594; <b>Built to Scale </b> Effortlessly <br />
              &#8594; Direct <b>Client-Team Communication </b> <br />
            </p>
            <Link
              href="/contact#calendly"
              className="bg-blue-500 text-white font-semibold py-4 px-8 rounded-md hover:bg-black hover:text-white transition-colors duration-300"
            >
              Book a Call
            </Link>
          </div>
          {/* Right Div */}
          <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-xl">
            <Image
              src={pic}
              alt="Axiom software dashboard"
              fill
              style={{ objectFit: "cover" }}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className=" "
            />
          </div>
        </div>
      </div>
    </section>
  );
}
