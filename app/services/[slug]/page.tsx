"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import WebProcessSection from "./WebProcessSection";
import FAQs from "./FAQs";
import { backendUrl } from "../../constants/constants";
import axios from "axios";
import Cover from "@/app/components/ui/Cover";
import { useEffect, useState } from "react";

interface Service {
  _id: string;
  icon: string;
  serviceTitle: string;
  serviceDescription: string;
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
  aboutTitle: string;
  aboutDescription: string;
  serviceTitle: string;
  serviceDescription: string;
  isParent?: boolean;
  parentService?: string;
  childServices?: Service[];
}

interface AxiomAdvantageData {
  _id?: string;
  blocked?: boolean;
  image: string;
  title: string;
  description: string;
  createdAt?: string;
  updatedAt?: string;
  __v?: number;
}

export default function Page({ params }: { params: { slug: string } }) {
  const [data, setData] = useState<Webdata | null>(null);
  const [advantagesData, setAdvantagesData] = useState<AxiomAdvantageData[]>([]);
  const [error, setError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [isMounted, setIsMounted] = useState<boolean>(false);

  useEffect(() => {
    setIsMounted(true);
    const fetchData = async () => {
      try {
        setLoading(true);
        
        const [serviceResponse, advantageResponse] = await Promise.all([
          axios.get(`${backendUrl}/api/v1/web/service/${params.slug}`),
          axios.get(`${backendUrl}/api/v1/web/axiom-advantage`)
        ]);

        setData(serviceResponse.data.data);
        setAdvantagesData(advantageResponse.data.data);
        setError(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [params.slug]);

  if (!isMounted) {
    return null;
  }

  if (loading) {
    return (
      <>
        <Cover
          coverImage=""
          title="Loading..."
          subTitle="Loading..."
          shortDescription="Loading..."
        />
        <section className="custom-container mx-auto mb-20">
          <div className="grid md:grid-cols-2 py-20 gap-y-5 text-center md:text-start">
            <div className="left mb-5">
              <h3 className="mb-[50px] text-black text-2xl md:text-3xl !leading-tight font-semibold lg:max-w-lg">
                <span className="block">Loading...</span>
                <span className="text-3xl md:text-4xl font-bold">
                  Loading...
                </span>
              </h3>
              <Link
                href="#"
                className="bg-[var(--Blue-Color)] text-lg text-white font-medium py-5 px-6 rounded-md hover:bg-[#011633] transition-colors duration-300 hidden md:inline-block opacity-50 cursor-not-allowed"
              >
                Book a Call
              </Link>
            </div>
            <div className="right text-[#454545] space-y-[25px]">
              <p className="text-2xl font-bold">Loading...</p>
              <p className="text-lg">Loading...</p>
              <Link
                href="#"
                className="bg-[var(--Blue-Color)] text-lg text-white font-medium py-5 px-6 rounded-md hover:bg-[#011633] transition-colors duration-300 md:hidden inline-block opacity-50 cursor-not-allowed"
              >
                Book a Call
              </Link>
            </div>
          </div>
          <div className="max-h-[640px] bg-gray-200 rounded-3xl animate-pulse"></div>
        </section>
        <section className="bg-[#EDF3FF] py-16 px-4">
          <div className="custom-container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-[44px] font-semibold mb-5 text-black">
                Loading...
              </h2>
              <p className="text-[#454545] max-w-3xl mx-auto text-lg">
                Loading...
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-[30px]">
              {[1, 2].map((_, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow text-center lg:text-start"
                >
                  <div className="mb-[30px] flex justify-center items-center lg:justify-start lg:items-start">
                    <div className="w-20 h-20 bg-gray-200 rounded-full animate-pulse"></div>
                  </div>
                  <h3 className="text-2xl md:text-[32px] font-semibold mb-[20px] text-black">
                    Loading...
                  </h3>
                  <p className="text-lg mb-[40px] text-[#454545]">
                    Loading...
                  </p>
                  <div className="inline-flex items-center text-blue-500 opacity-50 cursor-not-allowed">
                    Book a Call
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="py-16 lg:py-[100px] px-4">
          <div className="custom-container mx-auto">
            <h2 className="text-2xl md:text-4xl lg:text-[44px] font-semibold text-center mb-5">
              The Axiom Advantage
            </h2>
            <p className="text-[#454545] text-lg text-center max-w-4xl mx-auto mb-12">
              Loading...
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
              {[1, 2].map((_, index) => (
                <div
                  key={index}
                  className="px-5 py-6 md:p-6 bg-white rounded-[20px] border border-[#E7EAF2] hover:shadow-2xl duration-200 transition-shadow"
                >
                  <div className="flex gap-4 flex-col justify-center lg:justify-start lg:items-start items-center text-center lg:text-start">
                    <div className="flex-shrink-0 w-[70px] h-[70px] bg-gray-200 rounded-full animate-pulse"></div>
                    <div className="w-full">
                      <h3 className="text-2xl text-[#1C2539] font-semibold mb-5 h-8 bg-gray-200 animate-pulse rounded"></h3>
                      <p className="text-[#304874] text-lg h-20 bg-gray-200 animate-pulse rounded"></p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </>
    );
  }

  if (error || !data) {
    return (
      <div className="mx-auto w-fit text-red-600 py-20 text-center">
        Error loading data. Please try again later.
      </div>
    );
  }

  return (
    <>
      <Cover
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
              <span className="text-3xl md:text-4xl font-bold">
                {data.title.toUpperCase()} Together
              </span>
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
          <Image
            src={data.coverImage}
            alt="Web Development Service Image"
            fill
            className="object-cover"
            priority
          />
        </div>
      </section>

      <section className="bg-[#EDF3FF] py-16 px-4">
        <div className="custom-container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-[44px] font-semibold mb-5 text-black">
              {data.serviceTitle}
            </h2>
            <p className="text-[#454545] max-w-3xl mx-auto text-lg">
              {data.serviceDescription}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-[30px]">
            {data.childServices?.map((service) => (
              <div
                key={service._id}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow text-center lg:text-start"
              >
                <div className="mb-[30px] flex justify-center items-center lg:justify-start lg:items-start">
                  <div className="relative w-20 h-20">
                    <Image
                      src={service.icon}
                      alt={service.serviceTitle}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
                <h3 className="text-2xl md:text-[32px] font-semibold mb-[20px] text-black">
                  {service.serviceTitle}
                </h3>
                <p className="text-lg mb-[40px] text-[#454545]">
                  {service.serviceDescription}
                </p>
                <Link
                  href="#"
                  className="inline-flex items-center text-blue-500 hover:text-blue-600 transition-colors"
                >
                  Book a Call
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-[100px] px-4">
        <div className="custom-container mx-auto">
          <h2 className="text-2xl md:text-4xl lg:text-[44px] font-semibold text-center mb-5">
            The Axiom Advantage
          </h2>
          <p className="text-[#454545] text-lg text-center max-w-4xl mx-auto mb-12">
            We go beyond standard web development to deliver solutions that are
            strategically aligned with your business goals, designed to scale,
            and built to foster innovation.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {advantagesData.map((benefit) => (
              <div
                key={benefit._id || benefit.title}
                className="px-5 py-6 md:p-6 bg-white rounded-[20px] border border-[#E7EAF2] hover:shadow-2xl duration-200 transition-shadow"
              >
                <div className="flex gap-4 flex-col justify-center lg:justify-start lg:items-start items-center text-center lg:text-start">
                  <div className="flex-shrink-0 w-[70px] h-[70px] relative">
                    <Image
                      src={benefit.image}
                      alt={benefit.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl text-[#1C2539] font-semibold mb-5">
                      {benefit.title}
                    </h3>
                    <p className="text-[#304874] text-lg">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WebProcessSection />
      <FAQs />
    </>
  );
}

// "use client";
// import Image from "next/image";
// import Link from "next/link";
// import { ArrowRight } from "lucide-react";
// import WebProcessSection from "./WebProcessSection";
// import FAQs from "./FAQs";
// import { backendUrl } from "../../constants/constants";
// import axios from "axios";
// import Cover from "@/app/components/ui/Cover";
// import { useEffect, useState } from "react";

// interface Service {
//   _id: string;
//   icon: string;
//   serviceTitle: string;
//   serviceDescription: string;
// }

// interface Webdata {
//   _id: string;
//   blocked?: boolean;
//   homeImage?: string;
//   coverImage: string;
//   title: string;
//   subTitle: string;
//   description: string;
//   aboutSlogan: string;
//   aboutTitle: string;
//   aboutDescription: string;
//   serviceTitle: string;
//   serviceDescription: string;
//   isParent?: boolean;
//   parentService?: string;
//   childServices?: any[];
// }

// interface AxiomAdvantageData {
//   _id?: string;
//   blocked?: boolean;
//   image: string;
//   title: string;
//   description: string;
//   createdAt?: string;
//   updatedAt?: string;
//   __v?: number;
// }

// export default function Page({ params }: { params: Promise<{ slug: string }> }) {
//   const [data, setData] = useState<Webdata | null>(null);
//   const [advantagesdata, setAdvantagesData] = useState<AxiomAdvantageData | null>(null);
//   const [error, setError] = useState<boolean>(false);
//   const [loading, setLoading] = useState<boolean>(true);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         const { slug } = await params;

//         const serviceResponse = await axios.get(
//           `${backendUrl}/api/v1/web/service/${slug}`
//         );

//         const advantageResponse = await axios.get(
//           `${backendUrl}/api/v1/web/axiom-advantage`
//         );

//         setData(serviceResponse.data.data);
//         setAdvantagesData(advantageResponse.data.data);
//         setError(false);
//       } catch (error) {
//         console.error("Error fetching data:", error);
//         setError(true);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   if (loading) {
//     return (
//       <>
//         <Cover
//           coverImage=""
//           title="Loading..."
//           subTitle="Loading..."
//           shortDescription="Loading..."
//         />
//         {/* Add other loading placeholders */}
//       </>
//     );
//   }

//   if (error || !data) {
//     return <div className="mx-auto w-fit text-red-600">Error loading data</div>;
//   }

//   return (
//     <>
//       <Cover
//         coverImage={data.coverImage}
//         title={data.title}
//         subTitle={data.subTitle}
//         shortDescription={data.description}
//       />

//       <section className="custom-container mx-auto mb-20">
//         <div className="grid md:grid-cols-2 py-20 gap-y-5 text-center md:text-start">
//           <div className="left mb-5">
//             <h3 className="mb-[50px] text-black text-2xl md:text-3xl !leading-tight font-semibold lg:max-w-lg">
//               {data.aboutSlogan} <br />
//               <span className="text-3xl md:text-4xl font-bold">
//                 {data.title.toUpperCase()} Together
//               </span>
//             </h3>
//             <Link
//               href="#"
//               className="bg-[var(--Blue-Color)] text-lg text-white font-medium py-5 px-6 rounded-md hover:bg-[#011633] transition-colors duration-300 hidden md:inline-block"
//             >
//               Book a Call
//             </Link>
//           </div>
//           <div className="right text-[#454545] space-y-[25px]">
//             <p className="text-2xl font-bold">{data.aboutTitle}</p>
//             <p className="text-lg">{data.aboutDescription}</p>
//             <Link
//               href="#"
//               className="bg-[var(--Blue-Color)] text-lg text-white font-medium py-5 px-6 rounded-md hover:bg-[#011633] transition-colors duration-300 md:hidden inline-block"
//             >
//               Book a Call
//             </Link>
//           </div>
//         </div>

//         <Image
//           src={data.coverImage}
//           alt="Web Development Service Image"
//           width={2400}
//           height={1200}
//           className="max-h-[640px] object-cover rounded-3xl"
//         />
//       </section>

//       {data.services && data.services.length > 0 && (
//         <section className="bg-[#EDF3FF] py-16 px-4">
//           <div className="custom-container mx-auto">
//             <div className="text-center mb-12">
//               <h2 className="text-2xl md:text-[44px] font-semibold mb-5 text-black">
//                 {data.serviceTitle}
//               </h2>
//               <p className="text-[#454545] max-w-3xl mx-auto text-lg">
//                 {data.serviceDescription}
//               </p>
//             </div>

//             <div className="grid md:grid-cols-2 gap-[30px]">
//               {data.services.map((service, index) => (
//                 <div
//                   key={index}
//                   className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow text-center lg:text-start"
//                 >
//                   <div className="mb-[30px] flex justify-center items-center lg:justify-start lg:items-start">
//                     <Image
//                       src={service.icon}
//                       alt="icons"
//                       width={100}
//                       height={100}
//                       className=""
//                     />
//                   </div>
//                   <h3 className="text-2xl md:text-[32px] font-semibold mb-[20px] text-black">
//                     {service.serviceTitle}
//                   </h3>
//                   <p className="text-lg mb-[40px] text-[#454545]">
//                     {service.serviceDescription}
//                   </p>
//                   <Link
//                     href="#"
//                     className="inline-flex items-center text-blue-500 hover:text-blue-600 transition-colors"
//                   >
//                     Book a Call
//                     <ArrowRight className="ml-2 w-4 h-4" />
//                   </Link>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>
//       )}
//     </>
//   );
// }
