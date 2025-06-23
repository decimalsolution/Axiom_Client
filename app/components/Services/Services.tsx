import { backendUrl } from "../../constants/constants";
import { getLink } from "@/app/services/getLink";
import LearnMore from "../ui/Learn More/LearnMore";
import Image from "next/image";
import Link from "next/link";
interface Service {
  title: string;
  shortDescription: string;
  description: string;
  homeImage: string;
  coverImage: string;
  link?: string;
  slug: string;
}

// CTA Component to fill empty space
const ContactCTA = ({ colSpan = 1, placeAtStart = false }: { colSpan?: number; placeAtStart?: boolean }) => {
  const classes = ["lg:col-span-1", "lg:col-span-2", "lg:col-span-3", "lg:col-span-4"];
  const colSpanClass = classes[colSpan - 1];
  const startClass = placeAtStart ? "lg:col-start-1" : "";
  return (
    <div
      className={`relative overflow-hidden p-8 text-white rounded-[20px] shadow-lg min-h-[424px] box-gradient group ${colSpanClass} ${startClass}`}
    >
      <h3 className="text-[26px] leading-[34px] font-bold">Need Custom Solutions?</h3>
      <p className="text-[var(--Gray-Color)] text-base mt-7 font-normal text-[17px] leading-[28px]">
        Let&apos;s discuss how we can create tailored software solutions to address your specific business challenges.
      </p>
      <div className={`absolute bottom-6 ${colSpan === 1 ? "hidden" : ""}`}>
        <LearnMore href="/contact" value="Contact us" borderClassName="bg-[var(--Blue-Color)]" showLink={false} />
      </div>
      <div className="absolute bottom-6 right-6 flex justify-end items-end">
        <Image
          src="/contact.png" // Replace with your actual CTA image path
          alt="Contact Us"
          className="w-[256px] h-[160px] group-hover:scale-125 group-hover:translate-x-12 group-hover:translate-y-10 duration-500 object-contain"
          width={300}
          height={200}
        />
      </div>
    </div>
  );
};

// Helper to determine column span for each card (for lg breakpoint)
function getColSpan(index: number): number {
  if ([2, 3, 8].includes(index)) return 2; // lg:col-span-2
  if (index === 5) return 1; // lg:col-span-1
  return 1;
}

// Simulate the grid to see if the last row is full (for lg: 4 columns per row)
function needsFillerCardForBentoGrid(count: number): boolean {
  let colCount = 0;
  for (let i = 0; i < count; i++) {
    const span = getColSpan(i);
    colCount += span;
    if (colCount === 4) {
      colCount = 0; // new row
    } else if (colCount > 4) {
      // If a card overflows, start new row with this card
      colCount = span;
    }
  }
  // If colCount is not zero, last row is not full
  return colCount !== 0;
}

// Helper to get how many columns remain in the last row
function getLastRowRemainingCols(count: number): number {
  let colCount = 0;
  for (let i = 0; i < count; i++) {
    const span = getColSpan(i);
    colCount += span;
    if (colCount === 4) {
      colCount = 0;
    } else if (colCount > 4) {
      colCount = span;
    }
  }
  return colCount === 0 ? 0 : 4 - colCount;
}

// Helper to get the row index (0-based) where the filler will appear
function getFillerRowIndex(count: number): number {
  let colCount = 0;
  let row = 0;
  for (let i = 0; i < count; i++) {
    const span = getColSpan(i);
    colCount += span;
    if (colCount === 4) {
      row++;
      colCount = 0;
    } else if (colCount > 4) {
      row++;
      colCount = span;
    }
  }
  // If colCount is not zero, that's the last row
  return colCount === 0 ? row : row;
}

export default async function Services() {
  let services: Service[] | null = null;
  try {
    const response = await fetch(`${backendUrl}/api/v1/web/services?showInCard=true`, {
      next: {
        revalidate: 10,
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch services data: ${response.statusText}`);
    }
    const data = await response.json();
    
    services = data.data
  } catch (error) {
    if (error instanceof Error) {
      console.error("Error fetching Services Data:", error.message);
    } else {
      console.error("Error fetching Services Data:", error);
    }
  }

  if (!services) {
    return <div className="text-center text-white text-2xl py-10 bg-red-300">Loading...</div>;
  }

  // Calculate if we need a filler card
  // The bentrogrid is working such that
  // G1, G2, G3 (Spanning 2)
  // G4 (spanning 2), G5, G6
  // G7, G8 (Spanning 2)
  // G9 (spanning 1)
  // G10 (spanning 2)
  // G11, G12 (Spanning 2)
  // G13 (spanning 1)
  // G14 (spanning 2)
  // G15, G16 (Spanning 2)

  // Check if we need a filler card

  const needsFillerCard = needsFillerCardForBentoGrid(services.length);
  const lastRowRemainingCols = getLastRowRemainingCols(services.length);
  const fillerRowIndex = getFillerRowIndex(services.length);
  const placeFillerAtStart = fillerRowIndex % 2 === 1; // even-numbered row (1-based)

  // Split filteredServices into servicesBeforeLastRow and lastRowServices
  let servicesBeforeLastRow = services;
  let lastRowServices: typeof services = [];
  if (needsFillerCard && lastRowRemainingCols > 0) {
    // Find the indices for the last row
    let colCount = 0;
    let lastRowStartIdx = 0;
    for (let i = 0; i < services.length; i++) {
      const span = getColSpan(i);
      colCount += span;
      if (colCount === 4) {
        lastRowStartIdx = i + 1;
        colCount = 0;
      } else if (colCount > 4) {
        lastRowStartIdx = i;
        colCount = span;
      }
    }
    servicesBeforeLastRow = services.slice(0, lastRowStartIdx);
    lastRowServices = services.slice(lastRowStartIdx);
  }

  return (
    <section className="service-gradient">
      <div className="container mx-auto px-4 py-24 flex flex-col justify-center items-center">
        <h2 className="text-[var(--Blue-Color)] text-xl font-semibold tracking-wide uppercase mb-4">SERVICES</h2>
        <p
          className="text-[28px] leading-[42px] lg:text-[44px] lg:leading-[60px] mb-12 font-semibold
         text-white text-center mx-0"
        >
          Let’s Automate Without Limits
          {/* <br className="" /> To Solve Your Business Challenges */}
        </p>
        <div className="services">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[30px]">
            {servicesBeforeLastRow.map((service, index) => (
              <Link
                href={`/services/${service.slug}`}
                key={index}
                className={`relative overflow-hidden p-8 text-white rounded-[20px] shadow-lg min-h-[424px] box-gradient group
                                ${[2, 5, 8].includes(index) ? "md:col-span-2" : ""}
                                ${[2, 3, 8].includes(index) ? "lg:col-span-2" : ""}
                                ${index === 5 ? "lg:col-span-1" : ""}`}
              >
                <h3 className="text-[26px] leading-[34px] font-bold">{service.title}</h3>
                <p className="text-[var(--Gray-Color)] text-base mt-7 font-normal text-[17px] leading-[28px]">
                  {service.shortDescription}
                </p>
                <LearnMore
                  href={`/services/${service.slug}`}
                  value="Learn more"
                  className="lg:hidden mt-6 font-normal text-[18px]"
                  borderClassName="bg-[var(--Blue-Color)]"
                  showLink={false}
                />

                <div className="absolute bottom-6 right-6 flex justify-end items-end">
                  <Image
                    src={service.coverImage}
                    alt={service.title}
                    className="w-[256px] h-[160px] group-hover:scale-125 group-hover:translate-x-12 group-hover:translate-y-10 duration-500
                    object-contain bg-blend-multiply"
                    width={300}
                    height={200}
                  />
                </div>

                <div className="absolute bottom-6 lg:inline-block hidden">
                  {[2, 3, 8].includes(index) && (
                    <LearnMore
                      href={getLink(service.title)}
                      value="Learn more"
                      borderClassName="bg-[var(--Blue-Color)]"
                      showLink={false}
                    />
                  )}
                </div>
              </Link>
            ))}

            {/* Render the last row with the filler card in the correct position */}
            {needsFillerCard && lastRowServices.length > 0 && placeFillerAtStart && (
              <>
                <ContactCTA colSpan={lastRowRemainingCols} placeAtStart={placeFillerAtStart} />
                {lastRowServices.map((service, i) => {
                  // Calculate the correct index for styling
                  const index = servicesBeforeLastRow.length + i;
                  return (
                    <div
                      key={index}
                      className={`relative overflow-hidden p-8 text-white rounded-[20px] shadow-lg min-h-[424px] box-gradient group
                                      ${[2, 5, 8].includes(index) ? "md:col-span-2" : ""}
                                      ${[2, 3, 8].includes(index) ? "lg:col-span-2" : ""}
                                      ${index === 5 ? "lg:col-span-1" : ""}`}
                    >
                      <h3 className="text-[26px] leading-[34px] font-bold">{service.title}</h3>
                      <p className="text-[var(--Gray-Color)] text-base mt-7 font-normal text-[17px] leading-[28px]">
                        {service.shortDescription}
                      </p>
                      <LearnMore
                        href={getLink(service.title)}
                        value="Learn more"
                        className="lg:hidden mt-6 font-normal text-[18px]"
                        borderClassName="bg-[var(--Blue-Color)]"
                        showLink={false}
                      />

                      <div className="absolute bottom-6 right-6 flex justify-end items-end">
                        <Image
                          src={service.coverImage}
                          alt={service.title}
                          className="w-[256px] h-[160px] group-hover:scale-125 group-hover:translate-x-12 group-hover:translate-y-10 duration-500
                          object-contain bg-blend-multiply"
                          width={300}
                          height={200}
                        />
                      </div>

                      <div className="absolute bottom-6 lg:inline-block hidden">
                        {[2, 3, 8].includes(index) && (
                          <LearnMore
                            href={getLink(service.title)}
                            value="Learn more"
                            borderClassName="bg-[var(--Blue-Color)]"
                            showLink={false}
                          />
                        )}
                      </div>
                    </div>
                  );
                })}
              </>
            )}
            {needsFillerCard && lastRowServices.length > 0 && !placeFillerAtStart && (
              <>
                {lastRowServices.map((service, i) => {
                  const index = servicesBeforeLastRow.length + i;
                  return (
                    <div
                      key={index}
                      className={`relative overflow-hidden p-8 text-white rounded-[20px] shadow-lg min-h-[424px] box-gradient group
                                      ${[2, 5, 8].includes(index) ? "md:col-span-2" : ""}
                                      ${[2, 3, 8].includes(index) ? "lg:col-span-2" : ""}
                                      ${index === 5 ? "lg:col-span-1" : ""}`}
                    >
                      <h3 className="text-[26px] leading-[34px] font-bold">{service.title}</h3>
                      <p className="text-[var(--Gray-Color)] text-base mt-7 font-normal text-[17px] leading-[28px]">
                        {service.shortDescription}
                      </p>
                      <LearnMore
                        href={getLink(service.title)}
                        value="Learn more"
                        className="lg:hidden mt-6 font-normal text-[18px]"
                        borderClassName="bg-[var(--Blue-Color)]"
                        showLink={false}
                      />

                      <div className="absolute bottom-6 right-6 flex justify-end items-end">
                        <Image
                          src={service.coverImage}
                          alt={service.title}
                          className="w-[256px] h-[160px] group-hover:scale-125 group-hover:translate-x-12 group-hover:translate-y-10 duration-500
                          object-contain bg-blend-multiply"
                          width={300}
                          height={200}
                        />
                      </div>

                      <div className="absolute bottom-6 lg:inline-block hidden">
                        {[2, 3, 8].includes(index) && (
                          <LearnMore
                            href={getLink(service.title)}
                            value="Learn more"
                            borderClassName="bg-[var(--Blue-Color)]"
                            showLink={false}
                          />
                        )}
                      </div>
                    </div>
                  );
                })}
                <ContactCTA colSpan={lastRowRemainingCols} placeAtStart={placeFillerAtStart} />
              </>
            )}
            {/* If there are no lastRowServices, just render the CTA */}
            {needsFillerCard && lastRowServices.length === 0 && (
              <ContactCTA colSpan={lastRowRemainingCols} placeAtStart={placeFillerAtStart} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
