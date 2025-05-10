"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  ArrowUp,
} from "lucide-react";
import Image from "next/image";
import logo from "@/public/Logo/whitetextlogo.png";
import Button from "@/app/components/ui/Button/Button";
import { NavbarMenu } from "../Header/NavbarMenu";
import { getLink } from "@/app/services/getLink";
import useSocialMedia from "@/components/utils/aboutUs";
import { backendUrl } from "@/app/constants/constants";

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

const Footer = () => {
  const [showButton, setShowButton] = useState(false);
  const [servicesData, setServicesData] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  type SocialMedia = {
    facebook?: string;
    instagram?: string;
    linkedIn?: string;
    youtube?: string;
    primaryEmail?: string;
    primaryContact?: string;
    primaryAddress?: string;
  };

  const { socialMedia } = useSocialMedia() as {
    socialMedia: SocialMedia | null;
  };

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch(`${backendUrl}/api/v1/web/services/all`);
        const json = await res.json();
        setServicesData(json.data);
        setLoading(false);
      } catch (error) {
        console.error("Failed to load services:", error);
        setError("Failed to load services");
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <footer className="">
      <div className="bg-gradient md:px-[10%]">
        {/* Call to Action Section */}
        <div className=" flex flex-col justify-center itc md:flex-row gap-y-5 flex-wrap py-[120px] px-4 ">
          <div className="flex flex-col md:items-center md:justify-center">
            <h2 className="text-[36px] leading-[44px] sm:text-3xl md:text-4xl lg:text-[56px] lg:leading-[84px] font-bold  text-white">
              Ready To Work, <br className="md:hidden" />
              <span className="border-b-4 italic">Let&apos;s Talk</span>
            </h2>
            <p className="text-gray-300 mt-[20px] md:mb-6 text-[20px] font-normal lg:mb-6">
              Let&apos;s see how we may assist you and let your project soar.
            </p>
            <div className="mt-6">
              <Button
                href="/contact#calendly"
                value="Book a Call"
                // className="mt-5"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#010915] text-white py-16 md:px-[10%]">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16 ">
            {/* Contact Information */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Let&apos;s Get in Touch</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-blue-400">Email:</p>
                  <Link
                    href={`mailto:${socialMedia?.primaryEmail || "connect@axiomsolinc.com"}`}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {socialMedia?.primaryEmail}
                  </Link>
                </div>
                <div>
                  <p className="text-blue-400">Phone:</p>
                  <Link
                    href={`tel:${socialMedia?.primaryContact || ""}`}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {socialMedia?.primaryContact}
                  </Link>
                </div>

                <div>
                  <p className="text-blue-400">Location:</p>
                  <Link
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      socialMedia?.primaryAddress || ""
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-400 transition-colors"
                  >
                    {socialMedia?.primaryAddress}
                  </Link>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                {NavbarMenu.map((item, key) => (
                  <li key={key}>
                    <Link href={item.link} className="hover:text-blue-400 transition-colors">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Column */}
            <div className="sm:col-span-2 flex flex-col items-center pb-2">
              <h3 className="text-xl font-semibold mb-6">Services</h3>
              {loading ? (
                <p>Loading services...</p>
              ) : error ? (
                <p>Error loading services</p>
              ) : (
                <div className="grid sm:grid-cols-2 md:grid-cols-1 gap-4">
                  {servicesData.map(({ parentService, childServices }) => {
                    if (!parentService) return null;
                    return (
                      <div key={parentService._id} className="space-y-2">
                        <Link
                          href={`/services/${parentService._id}`}
                          className="hover:text-blue-400 transition-colors font-medium"
                        >
                          {parentService.title}
                        </Link>
                        {childServices && childServices.length > 0 && (
                          <ul className="pl-4 space-y-1">
                            {childServices.map((child) => (
                              <li key={child._id}>
                                <Link
                                  href={`/services/${child._id}`}
                                  className="hover:text-blue-400 transition-colors text-sm"
                                >
                                  {child.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Bottom Section */}
          <div
            className="flex flex-col justify-start md:justify-between lg:flex-row flex-wrap lg:items-center
          gap-10 lg:gap-0 border-y border-gray-800 py-8 lg:px-[50px] md:px-0 px-[50px]"
          >
            {/* Logo */}
            <Link href="/" className="text-2xl font-bold">
              <Image
                src={logo}
                width={191}
                height={56}
                alt="Axiom White Logo"
                style={{ width: "auto", height: "auto" }}
                priority
              />
            </Link>

            {/* Social Media Icons */}
            <div className="flex lg:justify-center items-center gap-6 ">
              {socialMedia?.facebook ? (
                <Link
                  href={socialMedia?.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="hover:text-blue-400 transition-colors"
                >
                  <Facebook size={26} />
                </Link>
              ) : (
                <span aria-label="Facebook" className="hover:text-blue-400 transition-colors cursor-not-allowed">
                  <Facebook size={26} />
                </span>
              )}

              {socialMedia?.instagram ? (
                <Link
                  href={socialMedia?.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-blue-400 transition-colors"
                >
                  <Instagram size={26} />
                </Link>
              ) : (
                <span aria-label="Instagram" className="hover:text-blue-400 transition-colors cursor-not-allowed">
                  <Instagram size={26} />
                </span>
              )}

              {socialMedia?.linkedIn ? (
                <Link
                  href={socialMedia?.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Linkedin"
                  className="hover:text-blue-400 transition-colors"
                >
                  <Linkedin size={26} />
                </Link>
              ) : (
                <span aria-label="Linkedin" className="hover:text-blue-400 transition-colors cursor-not-allowed">
                  <Linkedin size={26} />
                </span>
              )}

              {socialMedia?.youtube ? (
                <Link
                  href={socialMedia?.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Youtube"
                  className="hover:text-blue-400 transition-colors"
                >
                  <Youtube size={26} />
                </Link>
              ) : (
                <span aria-label="Youtube" className="hover:text-blue-400 transition-colors cursor-not-allowed">
                  <Youtube size={26} />
                </span>
              )}
            </div>
          </div>

          {/* Copyright and Links */}
          <div
            className="mt-8 flex flex-col lg:flex-row lg:items-center md:items-center md:justify-between text-sm
          px-10"
          >
            <div className="flex flex-row justify-between md:flex-row lg:flex-row gap-4 mt-4 lg:mt-0">
              <p className="mt-0 lg:mt-0 lg:inline-block hidden">Copyright© 2024 Axiom, All Rights Reserved.</p>

              {[
                { label: "Terms", link: "/terms-and-conditions" },
                { label: "Privacy Policy", link: "/privacy-policy" },
              ].map((item, index) => (
                <Link
                  key={index}
                  href={item.link}
                  className="transition-colors flew underline-offset-2 text-[18px] lg:text-sm leading-[23.81px] font-medium lg:font-normal"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col-reverse text-[14px] leading-[24px] font-normal">
              <p className="mt-4 lg:mt-0 text-center">Agency Partner Interactive | Web Design & Development Agency</p>
              <p className="mt-4 lg:mt-0 inline-block lg:hidden text-center">
                Copyright© 2024 Axiom, All Rights Reserved
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Scroll to Top Button */}
      {showButton && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-5 right-5 rounded-full bg-gray-800 p-2 hover:bg-gray-700 transition-colors z-50"
        >
          <ArrowUp className="h-5 w-5 text-white" />
          <span className="sr-only">Back to top</span>
        </button>
      )}
    </footer>
  );
};

export default Footer;
