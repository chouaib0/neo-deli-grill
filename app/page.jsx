"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import MenuPreview from "@/components/MenuPreview";
import About from "@/components/About";
import Reviews from "@/components/Reviews";
import OrderChannels from "@/components/OrderChannels";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <MenuPreview />
        <About />
        <Reviews />
        <OrderChannels />
        <LocationSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
