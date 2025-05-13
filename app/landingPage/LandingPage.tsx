import React from "react";
import dynamic from "next/dynamic";
import ClientVoices from "../components/LandingPage/Hero/TestimonialSectionModernModern";

const Hero = dynamic(() => import("../components/LandingPage/Hero/Hero"));
const About = dynamic(() => import("../components/LandingPage/About"));
const Services = dynamic(() => import("../components/Services/Services"));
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
      <Services />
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
