import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Ticker from "@/components/site/Ticker";
import IntroServices from "@/components/site/IntroServices";
import CustomerTypes from "@/components/site/CustomerTypes";
import WhatWeBuy from "@/components/site/WhatWeBuy";
import Pricing from "@/components/site/Pricing";
import HowItWorks from "@/components/site/HowItWorks";
import Flow from "@/components/site/Flow";
import Commercial from "@/components/site/Commercial";
import Vehicles from "@/components/site/Vehicles";
import WhyAA from "@/components/site/WhyAA";
import MaterialIdentifier from "@/components/site/MaterialIdentifier";
import Careers from "@/components/site/Careers";
import CircularLoop from "@/components/site/CircularLoop";
import LocationSection from "@/components/site/LocationSection";
import Faq from "@/components/site/Faq";
import FinalCta from "@/components/site/FinalCta";
import Footer from "@/components/site/Footer";
import SiteInteractions from "@/components/site/SiteInteractions";
import About from "@/components/site/About";
import MetalStreams from "@/components/site/MetalStreams";
import LoadedWeight from "@/components/site/LoadedWeight";
import SimcoeMap from "@/components/site/SimcoeMap";

export default function Home() {
  return (
    <>
      <div className="cursor" id="cursor"></div>
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <IntroServices />
        <About />
        <CustomerTypes />
        <MetalStreams />
        <Flow />
        <LoadedWeight />
        {/* <WhatWeBuy /> */}
        <SimcoeMap />
        {/* <HowItWorks /> */}
        {/* <Commercial /> */}
        {/* <Vehicles /> */}
        {/* <WhyAA /> */}
        <CircularLoop />
        {/* <MaterialIdentifier /> */}
        <Pricing />
        <Careers />
        <LocationSection />
        <Faq />
        {/* <FinalCta /> */}
      </main>
      <Footer />
      <SiteInteractions />
    </>
  );
}
