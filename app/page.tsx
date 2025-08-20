import React from "react";
import Navbar from "@/component/NavBar";
import HeroSection from "@/component/Hero";
import BrandLogos from "@/component/BrandLogos";
import Arrivals from "@/component/Arrivals";
import TopSell from "@/component/TopSell";
import Style from "@/component/Style";
import Testimonies from "@/component/Testimonies";
import Footer from "@/component/Footer";
const Page = () => {
  return (
    <>
      <Navbar />
      <HeroSection />
      <BrandLogos />
      <Arrivals />
      <TopSell />
      <Style />
      <Testimonies />
      <Footer />
      {/* Other page content goes here */}
    </>
  );
};

export default Page;
