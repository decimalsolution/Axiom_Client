// app/components/Services/ServicesWrapper.tsx
import Services from './Services';
import { backendUrl } from "../../constants/constants";

export default async function ServicesWrapper() {
  let services = [];

  try {
    const response = await fetch(`${backendUrl}/api/v1/web/services?showInCard=true`, {
      next: { revalidate: 10 },
    });

    const data = await response.json();
    services = data.data;
  } catch (error) {
    console.error("Error fetching Services Data:", error);
  }

  return <Services services={services} />;
}
