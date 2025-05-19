import React from "react";
import { NavbarMenu } from "./NavbarMenu";
import { backendUrl } from "@/app/constants/constants";
import NavbarClient from "./NavbarClient";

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

const Navbar = async () => {
  const servicesData = await fetchServicesData();
  return <NavbarClient servicesData={servicesData} NavbarMenu={NavbarMenu} />;
};

export default Navbar;
