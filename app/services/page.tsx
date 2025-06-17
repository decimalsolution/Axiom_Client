import SpecificServiceClient from "./page.client";
import { backendUrl } from "../constants/constants";
import Loading from "../loading";

interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  homeImage: string;
  image: string;
  link?: string;
}

export default async function Page() {
  let services: Service[] | null = null;
  try {
    const response = await fetch(`${backendUrl}/api/v1/web/services?parentOnly=true`, {
      next: {
        revalidate: 60 * 5,
      },
    });
    if (!response.ok) {
      console.error("Failed to fetch services data:", response.statusText);
    }

    const data = await response.json();
    services = data.data;
  } catch (error) {
    console.log("Error fetching Services Data:", error);
  }

  if (!services) {
    return <Loading />;
  }

  return <SpecificServiceClient services={services} />;
}
