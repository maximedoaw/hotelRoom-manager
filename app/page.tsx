"use client";

import { useUser } from "@clerk/nextjs";
import { Navbar } from "./components/Navbar";
import { LandingHero } from "./components/landing/LandingHero";
import { LandingRooms } from "./components/landing/LandingRooms";
import { LandingTestimonials } from "./components/landing/LandingTestimonials";
import { LandingFaq } from "./components/landing/LandingFaq";
import { LandingCta } from "./components/landing/LandingCta";
import { WelcomeDashboard } from "./components/WelcomeDashboard";

export default function Home() {
  const { isSignedIn } = useUser();

  return (
    <div className="min-h-screen bg-[#fafcfb]">
      <Navbar />
      {isSignedIn ? (
        <WelcomeDashboard />
      ) : (
        <>
          <LandingHero />
          <LandingRooms />
          <LandingTestimonials />
          <LandingFaq />
          <LandingCta />
        </>
      )}
    </div>
  );
}
