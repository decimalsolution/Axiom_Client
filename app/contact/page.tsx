// "use client";
// import React, { useState, useEffect } from "react";
// import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import Form from "./form";

// import Thanks from "@/public/Thanks.svg";
// import Email from "@/public/contact/Email.svg";
// import Phone from "@/public/contact/phone.svg";
// import Location from "@/public/contact/location.svg";
// import useSocialMedia from "@/components/utils/aboutUs";

// const Page = () => {
//   const [isSubmitted, setIsSubmitted] = useState(false);
//   const { socialMedia } = useSocialMedia() as unknown as {
//     socialMedia: {
//       facebook?: string;
//       twitter?: string;
//       instagram?: string;
//       linkedIn?: string;
//       primaryEmail?: string;
//       primaryContact?: string;
//       primaryAddress?: string;
//     };
//   }; // Call the hook

//   useEffect(() => {
//     const script = document.createElement("script");
//     script.src = "https://assets.calendly.com/assets/external/widget.js";
//     script.async = true;
//     document.body.appendChild(script);

//     return () => {
//       document.body.removeChild(script);
//     };
//   }, []);

//   const handleFormSuccess = () => {
//     setIsSubmitted(true);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <>
//       {/* form section */}
//       <section className="bg-[#010b1d] text-white pt-28 xl:pt-48 px-3 lg:px-20">
//         <div className="custom-container mx-auto grid lg:grid-cols-2 gap-x-12 xl:gap-x-[100px] gap-y-10">
//           {isSubmitted ? (
//             <div className="custom-container flex flex-col items-center text-center col-span-2 mb-10">
//               <Image src={Thanks} alt="Thanks" className="w-1/2 xl:w-auto"></Image>
//               <h2 className="text-6xl md:text-8xl xl:text-[150px] leading-none font-bold">
//                 Thank You<span className="text-[var(--Blue-Color)]">.</span>
//               </h2>
//               <h3 className="text-2xl md:text-3xl xl:text-[44px] xl:leading-[58px] font-semibold">
//                 We&apos;ve got your request.
//               </h3>
//               <p className="text-base md:text-lg mb-4">
//                 Thanks for contacting us. Our team will reach out to you as soon as possible.
//               </p>
//               <Link
//                 href="/"
//                 className="bg-blue-500 text-white font-semibold py-4 px-8 rounded-md hover:bg-black hover:text-white transition-colors duration-300"
//               >
//                 Back to Homepage
//               </Link>
//             </div>
//           ) : (
//             <>
//               {/* Left Column */}
//               <div className="order-2 lg:order-1 mb-6">
//                 <h2 className="text-2xl md:text-[50px] lg:text-[60px] xl:text-[90px] leading-tight font-semibold mb-5">
//                   Let&apos;s Get in Touch
//                 </h2>
//                 <div className="">
//                   <p className="text-[#7B8CA3] md:text-xl font-semibold mb-5">Meanwhile you can contact us at:</p>
//                   <div className="space-y-10">
//                     <a
//                       href={`mailto:${socialMedia?.primaryEmail || "connect@axiomsolinc.com"}`}
//                       className="flex items-center gap-x-[20px] text-xl font-medium text-white hover:text-blue-300 transition-colors"
//                     ></a>

//                     <div className="flex items-center gap-x-[20px] text-xl font-medium text-white hover:text-blue-300">
//                       <Image src={Email} width={24} height={24} alt="Email Icon" />
//                       <u className="underline underline-offset-4 text-[17px] lg:text-xl">
//                         <Link
//                           href={`mailto:${socialMedia?.primaryEmail || "connect@axiomsolinc.com"}`}
//                           className="hover:text-blue-400 transition-colors"
//                         >
//                           {socialMedia?.primaryEmail}
//                         </Link>
//                       </u>
//                     </div>

//                     <div className="flex items-center gap-x-[20px] text-xl font-medium text-white hover:text-blue-300">
//                       <Image src={Phone} width={24} height={24} alt="Phone Icon" />
//                       <u className="underline underline-offset-8">
//                         <Link
//                           href={`tel:${socialMedia?.primaryContact || ""}`}
//                           className="hover:text-blue-400 transition-colors"
//                         >
//                           {socialMedia?.primaryContact}
//                         </Link>
//                       </u>
//                     </div>
//                     <div className="flex items-center gap-x-[20px] text-xl font-medium text-white hover:text-blue-300">
//                       <Image src={Location} width={24} height={24} alt="Location" />

//                       <Link
//                         href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
//                           socialMedia?.primaryAddress || ""
//                         )}`}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="hover:text-blue-400 transition-colors"
//                       >
//                         {socialMedia?.primaryAddress}
//                       </Link>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="space-y-4 mt-20 text-center lg:text-start">
//                   <p className="text-[#7B8CA3] font-semibold text-xl">Follow us on:</p>
//                   <div className="flex space-x-4 justify-center items-center lg:justify-start lg:items-start">
//                     {socialMedia?.facebook && (
//                       <a
//                         href={socialMedia?.facebook || "#"}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         aria-label="Facebook"
//                       >
//                         <Facebook className="hover:text-[#1877F2] cursor-pointer" />
//                       </a>
//                     )}

//                     {socialMedia?.twitter && (
//                       <a
//                         href={socialMedia?.twitter || "#"}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         aria-label="Twitter"
//                       >
//                         <Twitter className="hover:text-[#1C9BE9] cursor-pointer" />
//                       </a>
//                     )}

//                     {socialMedia?.instagram && (
//                       <a
//                         href={socialMedia?.instagram || "#"}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         aria-label="Instagram"
//                       >
//                         <Instagram className="hover:text-[#B430D7] cursor-pointer" />
//                       </a>
//                     )}

//                     {socialMedia?.linkedIn && (
//                       <a
//                         href={socialMedia?.linkedIn || "#"}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         aria-label="LinkedIn"
//                       >
//                         <Linkedin className="hover:text-[#0270AD] cursor-pointer" />
//                       </a>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               {/* Right Column */}
//               <div className="space-y-8 order-1 lg:order-2">
//                 <Form onFormSuccess={handleFormSuccess} />
//               </div>
//             </>
//           )}
//         </div>
//       </section>

//       {/* Map +  Calendar section */}
//       <section className="py-10 w-full flex">
//         <div className="flex flex-col lg:flex-row items-center justify-center w-full">
//           {/* left column */}
//           <div className="lg:w-[30%] py-20 lg:pl-10 px-5 lg:px-0">
//             <div className="space-y-6">
//               <h2 className="text-2xl md:text-4xl font-semibold leading-tight text-center lg:text-start">
//                 Book Your Discovery <br className="hidden lg:inline-block" /> Call Today
//               </h2>
//               <p className="text-gray-700 text-base md:text-lg  text-center lg:text-start md:px-20 lg:px-0">
//                 Take the first step toward innovative, tailored tech solutions with Axiom. Schedule a discovery call
//                 with our team to discuss your business needs, goals, and challenges.
//               </p>
//             </div>
//             {/* map web view */}
//             <div className="lg:space-y-2 w-full hidden lg:inline-block">
//               <h3 className="text-3xl font-bold text-gray-900 py-6">Where to Find Us?</h3>
              // <div className="rounded-lg overflow-hidden bg-gray-100 border border-gray-300 h-64 w-full">
              //   {/* Embedded Google Map */}
              //   {/* <iframe
              //     src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3309.9335074874345!2d-117.8491615!3d33.6814852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dcde8dfbdf5d1b%3A0x83c90b8312321f84!2s2372%20Morse%20Ave%20%23968%2C%20Irvine%2C%20CA%2092614%2C%20USA!5e0!3m2!1sen!2sus!4v1698931200000!5m2!1sen!2sus"
              //     width="100%"
              //     height="100%"
              //     loading="lazy"
              //     style={{ border: 0 }}
              //     allowFullScreen
              //     aria-hidden="false"
              //   ></iframe> */}
              //   <iframe
              //     src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1657.3099513948675!2d-118.3325475!3d33.8221207!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dd4ac32f07b35f%3A0x980ebae9a215cf0f!2s2768%20Sepulveda%20Blvd%20%231062%2C%20Torrance%2C%20CA%2090505%2C%20USA!5e0!3m2!1sen!2s!4v1739365269247!5m2!1sen!2s"
              //     width="100%"
              //     height="100%"
              //     loading="lazy"
              //     style={{ border: 0 }}
              //     allowFullScreen
              //     aria-hidden="false"
              //   />
              // </div>
//             </div>
//           </div>

//           {/* ####### calendly Book a call ########### */}
//           {/* <div className="calendly-inline-widget flex flex-row" data-url="https://calendly.com/annibaba009/start-your-project-with-axiom" style={{ minWidth: "320px", height: "700px" }}></div> */}
          // <div
          //   id="calendly"
          //   className="calendly-inline-widget flex flex-row w-[70%] py-0 min-w-[320px] lg:h-[700px] h-[800px] border text-center lg:border-none"
          //   data-url="https://calendly.com/connect-axiomsolinc/30min"
          // />

          // {/* ######  map mobile view ######## */}
          // <div className="lg:space-y-2 w-full inline-block lg:hidden">
          //   <h3 className="text-3xl font-bold text-gray-900 py-10 px-3 md:px-0 text-center lg:text-start">
          //     Where to Find Us?
          //   </h3>
          //   <div className="rounded-lg overflow-hidden bg-gray-100 border border-gray-300 h-64 w-full">
          //     {/* Embedded Google Map */}
          //     <iframe
          //       src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3309.9335074874345!2d-117.8491615!3d33.6814852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dcde8dfbdf5d1b%3A0x83c90b8312321f84!2s2372%20Morse%20Ave%20%23968%2C%20Irvine%2C%20CA%2092614%2C%20USA!5e0!3m2!1sen!2sus!4v1698931200000!5m2!1sen!2sus"
          //       width="100%"
          //       height="100%"
          //       loading="lazy"
          //       style={{ border: 0 }}
          //       allowFullScreen
          //       aria-hidden="false"
          //     />
          //   </div>
          // </div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default Page;

// app/contact/page.tsx
import React from "react";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Form from "./form";
import { getSocialMedia } from "@/lib/socialMedia";

import Thanks from "@/public/Thanks.svg";
import Email from "@/public/contact/Email.svg";
import Phone from "@/public/contact/phone.svg";
import Location from "@/public/contact/location.svg";

const ContactPage = async () => {
  const socialMedia = await getSocialMedia();

  return (
    <>
      {/* Form section */}
      <section className="bg-[#010b1d] text-white pt-28 xl:pt-48 px-3 lg:px-20">
        <div className="custom-container mx-auto grid lg:grid-cols-2 gap-x-12 xl:gap-x-[100px] gap-y-10">
          {/* Left Column */}
          <div className="order-2 lg:order-1 mb-6">
            <h2 className="text-2xl md:text-[50px] lg:text-[60px] xl:text-[90px] leading-tight font-semibold mb-5">
              Let&apos;s Get in Touch
            </h2>

            <div>
              <p className="text-[#7B8CA3] md:text-xl font-semibold mb-5">
                Meanwhile you can contact us at:
              </p>

              <div className="space-y-10">
                <div className="flex items-center gap-x-[20px] text-xl font-medium text-white hover:text-blue-300">
                  <Image src={Email} width={24} height={24} alt="Email Icon" />
                  <Link
                    href={`mailto:${socialMedia.primaryEmail}`}
                    className="underline underline-offset-4 text-[17px] lg:text-xl hover:text-blue-400 transition-colors"
                  >
                    {socialMedia.primaryEmail}
                  </Link>
                </div>

                <div className="flex items-center gap-x-[20px] text-xl font-medium text-white hover:text-blue-300">
                  <Image src={Phone} width={24} height={24} alt="Phone Icon" />
                  <Link
                    href={`tel:${socialMedia.primaryContact}`}
                    className="underline underline-offset-8 hover:text-blue-400 transition-colors"
                  >
                    {socialMedia.primaryContact}
                  </Link>
                </div>

                <div className="flex items-center gap-x-[20px] text-xl font-medium text-white hover:text-blue-300">
                  <Image src={Location} width={24} height={24} alt="Location" />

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
                {/* <div className="flex items-center gap-x-[20px] text-xl font-medium text-white  hover:text-blue-300">
                  <Image src={Location} width={24} height={24} alt="Location" />
                  <Link
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      socialMedia.primaryAddress
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-400 transition-colors"
                  >
                    {socialMedia.primaryAddress}
                  </Link>
                </div> */}
              </div>
            </div>

            <div className="space-y-4 mt-20 text-center lg:text-start">
              <p className="text-[#7B8CA3] font-semibold text-xl">
                Follow us on:
              </p>
              <div className="flex space-x-4 justify-center lg:justify-start">
                {socialMedia.facebook && (
                  <Link
                    href={socialMedia.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                  >
                    <Facebook className="hover:text-[#1877F2] cursor-pointer" />
                  </Link>
                )}
                {socialMedia.twitter && (
                  <Link
                    href={socialMedia.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter"
                  >
                    <Twitter className="hover:text-[#1C9BE9] cursor-pointer" />
                  </Link>
                )}
                {socialMedia.instagram && (
                  <Link
                    href={socialMedia.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <Instagram className="hover:text-[#B430D7] cursor-pointer" />
                  </Link>
                )}
                {socialMedia.linkedIn && (
                  <Link
                    href={socialMedia.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="hover:text-[#0270AD] cursor-pointer" />
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="space-y-8 order-1 lg:order-2">
            <Form />
          </div>
        </div>
      </section>

      {/* Map + Calendar section */}
      <section className="py-10 w-full flex">
        <div className="flex flex-col lg:flex-row items-center justify-center w-full">
          {/* Contact info column */}
          <div className="lg:w-[30%] py-20 lg:pl-10 px-5 lg:px-0">
            <div className="space-y-6">
              <h2 className="text-2xl md:text-4xl font-semibold leading-tight text-center lg:text-start">
                Book Your Discovery <br className="hidden lg:inline-block" />{" "}
                Call Today
              </h2>
              <p className="text-gray-700 text-base md:text-lg text-center lg:text-start md:px-20 lg:px-0">
                Take the first step toward innovative, tailored tech solutions
                with Axiom. Schedule a discovery call with our team to discuss
                your business needs, goals, and challenges.
              </p>
            </div>

            {/* Map - Desktop */}
            <div className="hidden lg:block mt-10">
              <h3 className="text-3xl font-bold text-gray-900 py-6">
                Where to Find Us?
              </h3>
              {/* <div className="rounded-lg overflow-hidden bg-gray-100 border border-gray-300 h-64 w-full">
                <iframe
                  src={`https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d${encodeURIComponent(
                    socialMedia.primaryAddress
                  )}`}
                  width="100%"
                  height="100%"
                  loading="lazy"
                  style={{ border: 0 }}
                  allowFullScreen
                  aria-hidden="false"
                />
              </div> */}
              <div className="rounded-lg overflow-hidden bg-gray-100 border border-gray-300 h-64 w-full">
                {/* Embedded Google Map */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3309.9335074874345!2d-117.8491615!3d33.6814852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dcde8dfbdf5d1b%3A0x83c90b8312321f84!2s2372%20Morse%20Ave%20%23968%2C%20Irvine%2C%20CA%2092614%2C%20USA!5e0!3m2!1sen!2sus!4v1698931200000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  loading="lazy"
                  style={{ border: 0 }}
                  allowFullScreen
                  aria-hidden="false"
                ></iframe>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1657.3099513948675!2d-118.3325475!3d33.8221207!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dd4ac32f07b35f%3A0x980ebae9a215cf0f!2s2768%20Sepulveda%20Blvd%20%231062%2C%20Torrance%2C%20CA%2090505%2C%20USA!5e0!3m2!1sen!2s!4v1739365269247!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  loading="lazy"
                  style={{ border: 0 }}
                  allowFullScreen
                  aria-hidden="false"
                />
              </div>
            </div>
          </div>

          {/* Calendly Widget - This will need a client component wrapper */}
          <div
            id="calendly"
            className="calendly-inline-widget flex flex-row w-[70%] py-0 min-w-[320px] lg:h-[700px] h-[800px] border text-center lg:border-none"
            data-url="https://calendly.com/connect-axiomsolinc/30min"
          />

          {/* ######  map mobile view ######## */}
          <div className="lg:space-y-2 w-full inline-block lg:hidden">
            <h3 className="text-3xl font-bold text-gray-900 py-10 px-3 md:px-0 text-center lg:text-start">
              Where to Find Us?
            </h3>
            <div className="rounded-lg overflow-hidden bg-gray-100 border border-gray-300 h-64 w-full">
              {/* Embedded Google Map */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3309.9335074874345!2d-117.8491615!3d33.6814852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dcde8dfbdf5d1b%3A0x83c90b8312321f84!2s2372%20Morse%20Ave%20%23968%2C%20Irvine%2C%20CA%2092614%2C%20USA!5e0!3m2!1sen!2sus!4v1698931200000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                loading="lazy"
                style={{ border: 0 }}
                allowFullScreen
                aria-hidden="false"
              />
            </div>
         
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
