"use client"
import { useState, useEffect } from "react";
import { backendUrl } from "../../constants/constants";
import React from "react";
import axios from "axios";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";

interface Faq {
  id: number;
  question: string;
  answer: string;
}

interface FaqsData {
  faqs: Faq[];
}


const FAQs = () => {
  const [data, setData] = useState<FaqsData>({ faqs: [] });
  const [loading, setLoading] = useState<boolean>(true);
  const [Error, setError] = useState<boolean>(false);

  useEffect(() => {
    const fetchdata = async () => {
      try {
        setLoading(true);
        const response = await axios.get<FaqsData>(`/public/data/faqs.json`);
        setData(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching web features:", error);
        setError(true);
        throw error;
      }finally{
        setLoading(false);

      }
    };
    fetchdata();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-16">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
      </div>
    );
  }

  if (Error) {
    return (
      <div className="text-center py-16">
        <p className="text-red-500 mb-4">{Error}</p>
        <button
          onClick={() => window.location.reload()}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Retry
        </button>
      </div>
    );
  }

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
            Want to discuss your project ideas, or are ready to start planning
            your next digital transformation, we&apos;ve got the answers you’re
            looking for. Reach out to us today, and let&apos;s bring your vision
            to life with expert guidance and support from Axiom!
          </p>
          <Link
            href="/contact#calendly"
            className="bg-[var(--Blue-Color)] text-lg text-white font-medium py-5 px-6 rounded-md hover:bg-[#011633] transition-colors duration-300"
          >
            Book a Call
          </Link>
        </div>
{loading ? (<Accordion type="single" collapsible className="w-full space-y-4">
          {data.faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border rounded-[8px] px-7 hover:border-[#002FF5] hover:shadow-faq-shadow text-start"
            >
              <AccordionTrigger className="text-[#2B3E61] !no-underline md:text-xl font-semibold text-start">
               loading ....
              </AccordionTrigger>
              <AccordionContent className="text-[#304874] md:text-lg">
              loading ....
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>): !Error && data ? (
          <Accordion type="single" collapsible className="w-full space-y-4">
          {data.faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border rounded-[8px] px-7 hover:border-[#002FF5] hover:shadow-faq-shadow text-start"
            >
              <AccordionTrigger className="text-[#2B3E61] !no-underline md:text-xl font-semibold text-start">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-[#304874] md:text-lg">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        ):(
          <div>error finding ...</div>
        )}
       
      </section>
    </>
  );
};

export default FAQs;