"use client";
import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Faq } from "../services/[slug]/FAQs";

interface FAQListProps {
  data: Faq[];
}

export default function FAQList({ data }: FAQListProps) {
  const [visibleItems, setVisibleItems] = useState(6);

  const handleLoadMore = () => {
    setVisibleItems((prevCount) => prevCount + 1);
  };

  return (
    <div className="max-w-[950px] mx-auto pb-10 xl:pb-28 pt-5 mt-10">
      <Accordion type="single" collapsible className="w-full space-y-4">
        {data.slice(0, visibleItems).map((faq, index) => (
          <AccordionItem
            key={index}
            value={`item-${index}`}
            className="border rounded-[8px] px-7 hover:border-[#002FF5] hover:shadow-faq-shadow"
          >
            <AccordionTrigger className="text-[#2B3E61] !no-underline md:text-xl font-semibold">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-[#304874] md:text-lg">{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {data.length > visibleItems && (
        <div className="mt-10 xl:mt-[50px] flex justify-center">
          <button
            onClick={handleLoadMore}
            disabled={visibleItems >= data.length}
            className={`bg-[var(--Blue-Color)] text-lg text-white font-medium py-4 px-8 rounded-md ${
              visibleItems >= data.length ? "opacity-50 cursor-not-allowed" : "hover:bg-[#011633]"
            } transition-colors duration-300`}
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}
