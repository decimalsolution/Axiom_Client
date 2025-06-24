import React from "react";
import dynamic from "next/dynamic";

const Hero = dynamic(() => import("../components/LandingPage/Hero/Hero"));
const About = dynamic(() => import("../components/LandingPage/About"));
const ServicesWrapper = dynamic(() => import("../components/Services/ServicesWrapper"));
const Industries = dynamic(() => import("../components/LandingPage/Hero/Industries"));
const AxiomValues = dynamic(() => import("../components/LandingPage/Hero/AxiomValues"));
const AxiomCTASection = dynamic(() => import("../components/LandingPage/Hero/CTASection"));
const FutureContact = dynamic(() => import("../components/LandingPage/Hero/FutureContact"));
const TechStackSection = dynamic(() => import("../components/LandingPage/Hero/TechStackSection"));
const StatsSection = dynamic(() => import("../components/LandingPage/Hero/StatsSection"));
const TestimonialSection = dynamic(() => import("../components/LandingPage/Hero/TestimonialSection"));
const WhatIsAxiom = dynamic(() => import("../components/LandingPage/WhatIsAxiom"));
const LandingPage = () => {
  return (
    <>
      <Hero />
      <About />
      <ServicesWrapper />
      <Industries />
      <AxiomValues />
      <WhatIsAxiom />
      <AxiomCTASection />
      <TechStackSection />
      <StatsSection />
      <FutureContact />
      <TestimonialSection />

      {/* <ClientVoices /> */}
    </>
  );
};

export default LandingPage;
