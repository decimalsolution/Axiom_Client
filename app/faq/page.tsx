"use client";
import { useEffect, useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import axios from "axios";
import { backendUrl } from "../constants/constants";
import { Faq } from "../services/[slug]/FAQs";

export default function Page() {
  const [visibleItems, setVisibleItems] = useState(6);
  const [data, setData] = useState<Faq[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [Error, setError] = useState<boolean>(false);

  useEffect(() => {
    const fetchdata = async () => {
      try {
        setLoading(true);
        const response = await axios(`${backendUrl}/api/v1/web/faq`);
        setData(response.data.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching web features:", error);
        setError(true);
        throw error;
      } finally {
        setLoading(false);
      }
    };
    fetchdata();
  }, []);

  const handleLoadMore = () => {
    setVisibleItems((prevCount) => prevCount + 1);
  };

  return (
    <>
      <div className="hero-section mt-[180px] text-center px-3">
        <h1 className="text-base font-medium uppercase text-[var(--Blue-Color)] mb-2">FAQs</h1>
        <h2 className="text-3xl md:text-4xl lg:text-[44px] lg:leading-[60px] font-semibold mb-5 text-black">
          Got Questions? <br /> We&apos;ve Got Answers!
        </h2>
        <p className="text-lg leading-[30px] max-w-4xl text-[#454545] mx-auto">
          Here, we&apos;ve compiled answers to the most common questions about our services, processes, and what to
          expect when working with us. If you have further questions, please don&apos;t hesitate to reach out.
        </p>
      </div>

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
    </>
  );
}
