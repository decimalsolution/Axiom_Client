import React from "react";
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Link from "next/link";

const FAQs = () => {
  return (
    <>
      <section className="custom-container grid lg:grid-cols-2 py-14 gap-x-5">
        <div
          className="mb-16 flex flex-col justify-center items-center text-center
        lg:text-start lg:justify-start lg:items-start"
        >
          {/* <h2 className="text-[44px] leading-[60px] font-semibold mb-5">
            Got Questions? <br /> We’ve Got Answers!
          </h2> */}
          <h2 className="text-2xl md:text-4xl lg:text-[44px] lg:leading-[60px] font-semibold mb-5">
            Got Questions? <br /> We&apos;ve Got Answers!
          </h2>

          <p className="text-[#454545] max-w-lg mb-[60px]">
            Want to discuss your project ideas, or are ready to start planning your next digital transformation,
            we&apos;ve got the answers you’re looking for. Reach out to us today, and let&apos;s bring your vision to
            life with expert guidance and support from Axiom!
          </p>
          <Link
            href="/contact#calendly"
            className="bg-[var(--Blue-Color)] text-lg text-white font-medium py-5 px-6 rounded-md hover:bg-[#011633] transition-colors duration-300"
          >
            Book a Call
          </Link>
        </div>
        {/*
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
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
        </Accordion> */}
      </section>
    </>
  );
};

export default FAQs;
