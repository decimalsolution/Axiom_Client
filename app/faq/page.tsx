import { backendUrl } from "../constants/constants";
import { Faq } from "../services/[slug]/FAQs";
import FAQList from "../components/FAQList";

async function getFaqs(): Promise<Faq[]> {
  const res = await fetch(`${backendUrl}/api/v1/web/faq`, {
    cache: "no-store",
    next: {
      revalidate: 60,
    },
  });
  if (!res.ok) throw new Error("Failed to fetch FAQs");
  const data = await res.json();
  return data.data;
}

export default async function Page() {
  const data = await getFaqs();
  return (
    <>
      <div className="hero-section mt-[180px] text-center px-3">
        {/* <h1 className="text-base font-medium uppercase text-[var(--Blue-Color)] mb-2">FAQs</h1> */}
        <h2 className="text-3xl md:text-4xl lg:text-[44px] lg:leading-[60px] font-semibold mb-5 text-black">
          Got Questions? <br /> We&apos;ve Got Answers!
        </h2>
        <p className="text-lg leading-[30px] max-w-4xl text-[#454545] mx-auto">
          Here, we&apos;ve compiled answers to the most common questions about our services, processes, and what to
          expect when working with us. If you have further questions, please don&apos;t hesitate to reach out.
        </p>
      </div>
      <FAQList data={data} />
    </>
  );
}
