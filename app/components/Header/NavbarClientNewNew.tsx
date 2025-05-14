"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";

interface Service {
  parentService: {
    _id: string;
    title: string;
    color?: string;
    shortDescription?: string;
  };
  childServices: {
    _id: string;
    title: string;
    shortDescription?: string;
  }[];
}

interface NavbarMenuItem {
  name: string;
  link: string;
  subNavbar?: string[];
  badge?: string;
  shortDescription?: string;
}

interface NavbarClientProps {
  servicesData: Service[];
  NavbarMenu: NavbarMenuItem[];
}

const NavbarClient: React.FC<NavbarClientProps> = ({ servicesData, NavbarMenu }) => {
  const navRef = useRef<HTMLDivElement>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [ServicesMenu, setServicesMenu] = useState<boolean>(false);
  const ServicesMenuRef = useRef<HTMLDivElement>(null);
  const ServicesMenuLiRef = useRef<HTMLLIElement>(null);

  const pathname = usePathname();

  // Define allowed routes, including the '/services' base route
  const allowedRoutes = ["/about", "/careers", "/insights", "/portfolio", "/", "/contact", "/"];

  // Check if the current route is allowed or starts with '/services'
  const Light = allowedRoutes.includes(pathname) || pathname.startsWith("/services");
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (ServicesMenu && ServicesMenuLiRef.current) {
      const rect = ServicesMenuLiRef.current.getBoundingClientRect();
      setMenuPosition({ top: rect.bottom, left: rect.left });
    }
  }, [ServicesMenu]);

  const handleClickOutside = (event: MouseEvent) => {
    if (navRef.current && !navRef.current.contains(event.target as Node)) {
      setIsMobileMenuOpen(false);
    }
    if (
      ServicesMenuRef.current &&
      !ServicesMenuRef.current.contains(event.target as Node) &&
      ServicesMenuLiRef.current &&
      !ServicesMenuLiRef.current.contains(event.target as Node)
    ) {
      setServicesMenu(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  });

  const [openSubMenuIndex, setOpenSubMenuIndex] = useState<number | null>(null);

  const toggleSubMenu = (index: number) => {
    setOpenSubMenuIndex(openSubMenuIndex === index ? null : index);
  };

  // Helper for colored dots
  const getColor = (idx: number) => {
    const colors = ["#3B82F6", "#F59E42", "#FBBF24", "#10B981"];
    return colors[idx % colors.length];
  };

  // State for hovered main service
  const [hoveredServiceIdx, setHoveredServiceIdx] = useState<number | null>(null);

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="absolute top-0 left-0 right-0 bg-transparent text-white z-10">
        <div className="flex items-center justify-between container px-5 mx-auto h-20">
          <Link href="/" className="text-2xl font-bold">
            <Image
              src={Light ? "/Logo/whitetextlogo.png" : "/Logo/blacktextlogo.png"}
              width={155}
              height={38}
              alt="Axiom Logo"
              style={{ width: "auto", height: "auto" }}
              priority
            />
          </Link>
          <ul
            className={`lg:flex items-center justify-between gap-x-7 hidden text-lg font-medium ${
              Light ? "text-white" : "text-black"
            }`}
          >
            <li
              ref={ServicesMenuLiRef}
              onMouseEnter={() => setServicesMenu(true)}
              onMouseLeave={() => setServicesMenu(false)}
              className="hover:text-[var(--Blue-Color)] cursor-pointer py-2 flex items-center"
            >
              <Link href="/services">Services</Link>
              <ChevronDown
                className={`ml-1 w-4 h-4 cursor-pointer transition-transform duration-300 ${
                  ServicesMenu ? "rotate-180" : ""
                }`}
              />
            </li>

            {NavbarMenu.slice(1).map((item, index) => (
              <li key={index} className=" ">
                <Link
                  href={item.link}
                  className={`hover:hover:text-[var(--Blue-Color)] py-2 ${
                    pathname === item.link ? "border-b-2 border-[#1C85FF]" : ""
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center space-x-4">
            <div className="md:flex items-center space-x-4 hidden">
              <Link
                href="/contact#contact"
                className={`py-2 px-6 text-lg font-medium ${
                  Light
                    ? "animated-border bg-transparent"
                    : " bg-[var(--Blue-Color)] rounded-[6px] hover:bg-[#011633] duration-300"
                }`}
              >
                Book a Call
              </Link>
            </div>
            <button
              aria-label="Mobile Menu"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden transition duration-300 ${Light ? "text-white" : "text-black"}`}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Desktop "ServicesMenu" dropdown */}
      <div
        ref={ServicesMenuRef}
        onMouseEnter={() => setServicesMenu(true)}
        onMouseLeave={() => {
          setServicesMenu(false);
          setHoveredServiceIdx(null);
        }}
        style={{
          position: "absolute",
          top: `${menuPosition.top}px`,
          left: `${menuPosition.left}px`,
        }}
        className={`shadow-lg transition-all duration-300 z-30 w-[700px] ${
          ServicesMenu ? "opacity-100 visible py-4" : "opacity-0 invisible h-0 overflow-hidden"
        }`}
      >
        <div className="flex bg-white rounded-2xl border border-gray-200 p-6 space-x-8">
          {/* Left column: Main services */}
          <div className="flex flex-col w-1/2 space-y-2">
            {servicesData.map((service, idx) => (
              <div
                key={service.parentService._id}
                onMouseEnter={() => setHoveredServiceIdx(idx)}
                onMouseLeave={() => setHoveredServiceIdx(null)}
                className={`flex items-start p-4 rounded-lg cursor-pointer transition group ${
                  hoveredServiceIdx === idx ? "bg-gray-100" : "hover:bg-gray-50"
                }`}
              >
                {/* Colored dot */}
                <span
                  className="mt-1 mr-3 w-3 h-3 rounded-full"
                  style={{ background: service.parentService.color || getColor(idx) }}
                />
                <div className="flex-1">
                  <div className="font-semibold text-black">{service.parentService.title}</div>
                  {service.parentService.shortDescription && (
                    <div className="text-gray-500 text-sm">{service.parentService.shortDescription}</div>
                  )}
                </div>
                {service.childServices.length > 0 && (
                  <ChevronDown className="ml-2 w-4 h-4 text-gray-400 group-hover:translate-x-1 transition" />
                )}
              </div>
            ))}
          </div>
          {/* Right column: Subservices */}
          <div className="flex flex-col w-1/2 space-y-2">
            {hoveredServiceIdx !== null && servicesData[hoveredServiceIdx].childServices.length > 0 ? (
              servicesData[hoveredServiceIdx].childServices.map((child) => (
                <Link
                  key={child._id}
                  href={`/services/${child._id}`}
                  className="flex flex-col p-4 rounded-lg hover:bg-gray-50 transition"
                >
                  <span className="font-semibold text-black">{child.title}</span>
                  {child.shortDescription && <span className="text-gray-500 text-sm">{child.shortDescription}</span>}
                </Link>
              ))
            ) : (
              <div className="text-gray-400 text-sm flex items-center h-full">Select a service to see more…</div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          ref={navRef}
          className={`lg:hidden flex flex-col justify-between ${
            Light ? "bg-white" : "bg-gradient"
          } absolute top-20 left-0 right-0 overflow-hidden transition-all duration-300 ease-in-out z-20 ${
            isMobileMenuOpen ? "screen-minus-80 opacity-100 visible" : "h-0 opacity-0 invisible"
          }`}
        >
          <nav className={`container mx-auto py-4 flex flex-col ${Light ? "text-black" : "text-white"} divide-y-[1px]`}>
            {/* Services Menu Item */}
            <div>
              <div
                onClick={() => toggleSubMenu(0)}
                className="hover:bg-gray-100 py-4 text-xl font-medium flex justify-between items-center px-5 cursor-pointer"
              >
                Services
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 transition-transform ${openSubMenuIndex === 0 ? "rotate-180" : ""}`}
                />
              </div>
              {openSubMenuIndex === 0 && (
                <div className="w-full pb-4 text-base">
                  <ul className="space-y-2">
                    {servicesData.map(({ parentService, childServices }) => {
                      if (!parentService) return null;
                      const hasChildren = childServices && childServices.length > 0;

                      return (
                        <li key={parentService._id} className="relative">
                          <div className="flex flex-col">
                            <Link
                              href={`/services/${parentService._id}`}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="inline-block w-full pl-8 pr-4 py-2 text-left hover:bg-gray-100 text-gray-700"
                            >
                              {parentService.title}
                            </Link>
                            {hasChildren && (
                              <ul className="pl-8">
                                {childServices.map((child) => (
                                  <li key={child._id}>
                                    <Link
                                      href={`/services/${child._id}`}
                                      onClick={() => setIsMobileMenuOpen(false)}
                                      className="inline-block w-full pl-4 pr-4 py-2 text-left hover:bg-gray-100 text-gray-700 text-sm"
                                    >
                                      {child.title}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>

            {/* Other Menu Items */}
            {NavbarMenu.slice(1).map((item, index) => (
              <div key={index + 1}>
                <Link
                  href={item.link}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:bg-gray-100 py-4 text-xl font-medium flex justify-between items-center px-5"
                >
                  {item.name}
                </Link>
              </div>
            ))}
          </nav>
          <div className="flex items-center px-4 justify-between py-4 border-t">
            <Link
              onClick={() => setIsMobileMenuOpen(false)}
              href="/contact"
              className={`w-full text-xl font-medium text-center px-6 py-5 ${
                Light
                  ? "rounded-lg hover:bg-[#011633] bg-[var(--Blue-Color)] text-white"
                  : "rounded-lg text-black bg-white hover:bg-[var(--Blue-Color)] hover:text-white"
              } hover:border border transition-colors duration-300`}
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default NavbarClient;
