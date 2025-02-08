"use client";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What services does Axiom provide?",
    answer:
      "Axiom provides a comprehensive range of digital services including software development, cloud solutions, cybersecurity, and digital transformation consulting. Our expertise spans across multiple industries and technologies.",
  },
  {
    question: "How does the project initiation process work?",
    answer:
      "Our project initiation process begins with a thorough consultation to understand your needs and goals. We then develop a detailed project plan, including timelines, milestones, and resource allocation. This is followed by a kickoff meeting to align all stakeholders before development begins.",
  },
  {
    question: "How long does it take to complete a typical project?",
    answer:
      "Project timelines vary depending on scope and complexity. We provide detailed timeline estimates during the initial consultation phase and maintain transparent communication throughout the development process.",
  },
  {
    question: "What is Axiom's approach to cybersecurity and data protection?",
    answer:
      "We implement industry-leading security measures and follow best practices for data protection. Our comprehensive approach includes regular security audits, encryption protocols, and compliance with international security standards.",
  },
  {
    question:
      "Can Axiom help with cloud migration and ongoing cloud management?",
    answer:
      "Yes, we offer full-service cloud migration solutions and ongoing cloud management services. Our team has extensive experience in major cloud platforms and can help optimize your cloud infrastructure.",
  },
  {
    question: "Do you offer support after project completion?",
    answer:
      "Yes, we provide comprehensive post-project support and maintenance services to ensure your solutions continue to perform optimally and remain up-to-date.",
  },
];

export default function Page() {
  const [visibleItems, setVisibleItems] = useState(6);

  const handleLoadMore = () => {
    setVisibleItems((prevCount) => prevCount + 1);
  };

  return (
    <>
      <div className="hero-section mt-[180px] text-center px-3">
        <h1 className="text-base font-medium uppercase text-[var(--Blue-Color)] mb-2">
          FAQs
        </h1>
        <h2 className="text-3xl md:text-4xl lg:text-[44px] lg:leading-[60px] font-semibold mb-5 text-black">
          Got Questions? <br /> We&apos;ve Got Answers!
        </h2>
        <p className="text-lg leading-[30px] max-w-4xl text-[#454545] mx-auto">
          Here, we&apos;ve compiled answers to the most common questions about
          our services, processes, and what to expect when working with us. If
          you have further questions, please don&apos;t hesitate to reach out.
        </p>
      </div>

      <div className="max-w-[950px] mx-auto pb-10 xl:pb-28 pt-5 mt-10">
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.slice(0, visibleItems).map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border rounded-[8px] px-7 hover:border-[#002FF5] hover:shadow-faq-shadow"
            >
              <AccordionTrigger className="text-[#2B3E61] !no-underline md:text-xl font-semibold">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-[#304874] md:text-lg">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {faqs.length > visibleItems && (
          <div className="mt-10 xl:mt-[50px] flex justify-center">
            <button
              onClick={handleLoadMore}
              disabled={visibleItems >= faqs.length}
              className={`bg-[var(--Blue-Color)] text-lg text-white font-medium py-4 px-8 rounded-md ${
                visibleItems >= faqs.length
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#011633]"
              } transition-colors duration-300`}
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </>
  );
}
