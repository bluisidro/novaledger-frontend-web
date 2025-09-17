"use client";
import HeroSection from "../components/homepage/HeroSection";
import ServiceCards from "../components/homepage/ServiceCards";
import AboutSection from "../components/homepage/AboutSection";
import ContactSection from "../components/homepage/ContactSection";
import FooterSection from "../components/homepage/FooterSection";
import HeaderNav from "../components/homepage/Header&Nav";
import RequestConsultation from "../components/homepage/RequestConsultation";



export default function Home() {
  return (
     <main className="bg-gray-100 dark:bg-gray-900">
      <RequestConsultation />
      <HeaderNav/>
      <HeroSection/>
      <ServiceCards />
      <AboutSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}
