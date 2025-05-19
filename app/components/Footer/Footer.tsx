import { backendUrl } from "@/app/constants/constants";
import logo from "@/public/Logo/whitetextlogo.png";
import { NavbarMenu } from "../Header/NavbarMenu";
import FooterClient from "./FooterClient";

interface Service {
  parentService: {
    _id: string;
    title: string;
  };
  childServices: {
    _id: string;
    title: string;
  }[];
}

interface SocialMedia {
  facebook?: string;
  instagram?: string;
  linkedIn?: string;
  youtube?: string;
  primaryEmail?: string;
  primaryContact?: string;
  primaryAddress?: string;
}

async function fetchServicesData(): Promise<Service[]> {
  try {
    const res = await fetch(`${backendUrl}/api/v1/web/services/all`, {
      cache: "no-store",
      next: {
        revalidate: 0,
      },
    });
    const json = await res.json();
    return json.data;
  } catch {
    return [];
  }
}

async function fetchSocialMedia(): Promise<SocialMedia> {
  try {
    const res = await fetch(`${backendUrl}/api/v1/web/aboutus`, {
      cache: "no-store",
      next: {
        revalidate: 0,
      },
    });
    const json = await res.json();

    return json.data || {};
  } catch {
    return {};
  }
}

const Footer = async () => {
  const [servicesData, socialMedia] = await Promise.all([fetchServicesData(), fetchSocialMedia()]);

  return <FooterClient servicesData={servicesData} socialMedia={socialMedia} NavbarMenu={NavbarMenu} logo={logo} />;
};

export default Footer;
