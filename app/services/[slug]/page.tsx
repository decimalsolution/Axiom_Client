import SpecificServiceClient from "./page.client";
import { backendUrl } from "../../constants/constants";

interface Service {
  _id: string;
  icon: string;
  serviceTitle: string;
  serviceDescription: string;
}

interface Faq {
  _id: string;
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
  aboutTitle: string;
  aboutDescription: string;
  serviceIcon: string;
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

interface ProcessData {
  _id: string;
  steps: {
    stepNo: number;
    title: string;
    description: string;
    _id: string;
  }[];
  __v: number;
}

interface SpecificServiceClientProps {
  slug: string;
  error?: string;
  data?: Webdata;
  advantagesData?: AxiomAdvantageData[];
  processSteps?: ProcessData["steps"];
  faqs?: Faq[];
}
export default async function Page({ params }: { params: Promise<{ slug: string } >}) {
  try {
    const { slug } =  await params;

    const fetchOptions = {
      next: { revalidate: 3600 } 
    };
    
    const [serviceResponse, advantageResponse, processResponse, faqResponse] = await Promise.all([
      fetch(`${backendUrl}/api/v1/web/service/${slug}`, fetchOptions),
      fetch(`${backendUrl}/api/v1/web/axiom-advantage`, fetchOptions),
      fetch(`${backendUrl}/api/v1/web/process`, fetchOptions),
      fetch(`${backendUrl}/api/v1/web/faq`, fetchOptions)
    ]);

    if (!serviceResponse.ok || !advantageResponse.ok || !processResponse.ok || !faqResponse.ok) {
      throw new Error('Failed to fetch data');
    }

    const [serviceData, advantageData, processData, faqData] = await Promise.all([
      serviceResponse.json(),
      advantageResponse.json(),
      processResponse.json(),
      faqResponse.json()
    ]);


    return (
      <SpecificServiceClient 
        slug={slug}
        data={serviceData?.data}
        advantagesData={advantageData.data}
        processSteps={processData.data.steps}
        faqs={faqData.data}
      />
    );
  } catch (error) {
    console.error("Error fetching data:", error);
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold text-red-500">
          Error loading service details. Please try again later.
        </h1>
      </div>
    );
  }
}