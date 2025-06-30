"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";
import servicespic from "@/public/services/services.jpg";
import LearnMore from "@/app/components/ui/Learn More/LearnMore";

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

interface NavbarMenuItem {
  name: string;
  link: string;
  subNavbar?: string[];
}

interface NavbarClientProps {
  servicesData: Service[];
  NavbarMenu: NavbarMenuItem[];
}

const NavbarClient: React.FC<NavbarClientProps> = ({ servicesData = [], NavbarMenu }) => {
  const navRef = useRef<HTMLDivElement>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [ServicesMenu, setServicesMenu] = useState<boolean>(false);
  const ServicesMenuRef = useRef<HTMLDivElement>(null);
  const ServicesMenuLiRef = useRef<HTMLLIElement>(null);

  const pathname = usePathname();

  // Define allowed routes, including the '/services' base route
  const allowedRoutes = ["/about", "/careers", "/blogs", "/portfolio", "/", "/contact", "/contactnew"];

  // Check if the current route is allowed or starts with '/services'
  const Light = allowedRoutes.includes(pathname) || pathname.startsWith("/services");
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (ServicesMenu && ServicesMenuLiRef.current) {
      const rect = ServicesMenuLiRef.current.getBoundingClientRect();
      setMenuPosition({
        ...menuPosition,
        top: rect.bottom,
        left: rect.left,
      });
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

  // Replace:
  // const [openParentIndex, setOpenParentIndex] = useState<number | null>(null);
  //
  // With:
  const [openParentIndexes, setOpenParentIndexes] = useState<boolean[]>(() => servicesData.map(() => true));

  // Update openParentIndexes if servicesData changes (e.g., on first load)
  useEffect(() => {
    setOpenParentIndexes((prev) => {
      if (prev.length !== servicesData.length) {
        return servicesData.map(() => true);
      }
      return prev;
    });
  }, [servicesData.length]);

  // Replace handleParentClick:
  const handleParentClick = (index: number) => {
    setOpenParentIndexes((prev) => {
      const updated = [...prev];
      updated[index] = !updated[index];
      return updated;
    });
  };

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="absolute z-50 top-0 left-0 right-0 bg-transparent text-white">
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
      {/* <div
        ref={ServicesMenuRef}
        onMouseEnter={() => setServicesMenu(true)}
        onMouseLeave={() => setServicesMenu(false)}
        style={{
          position: "absolute",
          top: `${menuPosition.top}px`,
          left: "50%",
          transform: "translateX(-50%)",
        }}
        className={`absolute left-0 right-0 bg-white overflow-hidden transition-all duration-300 ease-in-out z-20 ${
          ServicesMenu ? "max-h-screen opacity-100 visible" : "max-h-0 opacity-0 invisible"
        }`}
      >
        <div className="container mx-auto px-4 py-8 grid grid-cols-10 gap-8">
          <div className="px-5 col-span-3 ">
            <div className="flex justify-between items-center mb-7">
              <h3 className="text-lg font-bold ">Services</h3>
              <LearnMore href="/services" value="View All" borderClassName="bg-[var(--Dark-Gray-Color)]" />
            </div>
            <Link href="/services" className="inline-block space-y-2 group mb-2">
              <div className="rounded-3xl overflow-hidden">
                <Image
                  src={servicespic}
                  alt="Services"
                  width={800}
                  height={450}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="group-hover:scale-110 duration-300"
                />
              </div>
              <p className="font-semibold text-xl">Explore All The Services</p>
            </Link>
            <LearnMore href="/services" value="Learn More" borderClassName="bg-[var(--Dark-Gray-Color)]" />
          </div>

          <div className="grid grid-cols-3 gap-8 col-span-7">
            {servicesData.map(({ parentService, childServices }) => (
              <div key={parentService?._id}>
                <h3 className="text-xl font-bold mb-2 hover:text-[var(--Blue-Color)]">
                  <Link href={`/services/${parentService?._id}`}>{parentService?.title}</Link>
                </h3>
                <ul className="space-y-2">
                  {childServices?.map((child) => (
                    <li key={child._id}>
                      <Link href={`/services/${child._id}`} className="hover:text-[var(--Blue-Color)]">
                        {child.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div> */}

      <div
        ref={ServicesMenuRef}
        onMouseEnter={() => setServicesMenu(true)}
        onMouseLeave={() => setServicesMenu(false)}
        className={`absolute top-20 left-0 right-0 bg-white overflow-hidden transition-all duration-300 ease-in-out z-20 border border-gray-200 shadow-xl ${
          ServicesMenu ? "max-h-screen opacity-100 visible" : "max-h-0 opacity-0 invisible"
        }`}
      >
        <div className="container mx-auto px-4 py-8 grid grid-cols-10 gap-8">
          {/* Column 1 */}
          <div className="px-5 col-span-3 ">
            <div className="flex justify-between items-center mb-7">
              <h3 className="text-lg font-bold ">Services</h3>
              <LearnMore href="/services" value="View All" borderClassName="bg-[var(--Dark-Gray-Color)]" />
            </div>
            <Link href="/services" className="inline-block space-y-2 group mb-2">
              <div className="rounded-3xl overflow-hidden">
                <Image
                  src={servicespic}
                  alt="Services"
                  width={800}
                  height={450}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="group-hover:scale-110 duration-300"
                />
              </div>
              <p className="font-semibold text-xl !mt-4">Explore All The Services</p>
            </Link>
            <LearnMore href="/services" value="Learn More" borderClassName="bg-[var(--Dark-Gray-Color)]" />
          </div>

          {/* Column 2: Dynamically render categories and child services from servicesData */}
          <div className="grid grid-cols-3 gap-8 col-span-7">
            {servicesData.map(({ parentService, childServices }, index) => (
              <div key={parentService?.slug}>
                <div className="flex items-center mb-2">
                  <Link
                    href={`/services/${parentService?.slug}`}
                    onClick={() => setServicesMenu(false)}
                    className="text-xl font-bold hover:text-[var(--Blue-Color)] cursor-pointer select-none"
                  >
                    {parentService?.title}
                  </Link>
                  {childServices && childServices.length > 0 && (
                    <button
                      type="button"
                      aria-label={
                        openParentIndexes[index] ? `Collapse ${parentService?.title}` : `Expand ${parentService?.title}`
                      }
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleParentClick(index);
                      }}
                      className="ml-2 p-1 focus:outline-none"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          openParentIndexes[index] ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>
                {/* Collapsible child services */}
                {childServices && childServices.length > 0 && (
                  <ul
                    className={`space-y-2 transition-all duration-300 overflow-hidden ${
                      openParentIndexes[index] ? "max-h-96 opacity-100 visible" : "max-h-0 opacity-0 invisible"
                    }`}
                  >
                    {childServices.map((child) => (
                      <li key={child.slug}>
                        <Link
                          href={`/services/${child.slug}`}
                          onClick={() => setServicesMenu(false)}
                          className="hover:text-[var(--Blue-Color)]"
                        >
                          {child.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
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
                        <li key={parentService.slug} className="relative">
                          <div className="flex flex-col">
                            <Link
                              href={`/services/${parentService.slug}`}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="inline-block w-full pl-8 pr-4 py-2 text-left hover:bg-gray-100 text-gray-700"
                            >
                              {parentService.title}
                            </Link>
                            {hasChildren && (
                              <ul className="pl-8">
                                {childServices.map((child) => (
                                  <li key={child.slug}>
                                    <Link
                                      href={`/services/${child.slug}`}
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
