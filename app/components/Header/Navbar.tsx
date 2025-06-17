import React from "react";
import { NavbarMenu } from "./NavbarMenu";
import { backendUrl } from "@/app/constants/constants";
import NavbarClientNew from "./NavbarClientNew";
interface Service {
  parentService: {
    slug: string;
    title: string;
  };
  childServices: {
    slug: string;
    title: string;
  }[];
}

async function fetchServicesData(): Promise<Service[]> {
  try {
    const res = await fetch(`${backendUrl}/api/v1/web/services/all`, {
      next: {
        revalidate: 60,
      },
    });
    const json = await res.json();
    const data = json.data;
    return data;
  } catch {
    return [];
  }
}

const Navbar = async () => {
  const servicesData = await fetchServicesData();
  return <NavbarClientNew servicesData={servicesData} NavbarMenu={NavbarMenu} />;
};

export default Navbar;
