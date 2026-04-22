import React from "react";
import Nav from "@/components/blr/Nav";
import Hero from "@/components/blr/Hero";
import Weather from "@/components/blr/Weather";
import PeopleCulture from "@/components/blr/PeopleCulture";
import Nightlife from "@/components/blr/Nightlife";
import StartupHub from "@/components/blr/StartupHub";
import Traffic from "@/components/blr/Traffic";
import Transport from "@/components/blr/Transport";
import Places from "@/components/blr/Places";
import Homely from "@/components/blr/Homely";
import Footer from "@/components/blr/Footer";

export default function BangaloreJourney() {
  return (
    <main
      data-testid="bangalore-journey-page"
      className="relative bg-[#F7F5F0] text-[#121413] overflow-x-hidden"
    >
      <Nav />
      <Hero />
      <Weather />
      <PeopleCulture />
      <Nightlife />
      <StartupHub />
      <Traffic />
      <Transport />
      <Places />
      <Homely />
      <Footer />
    </main>
  );
}
