"use client";
import Hero from "@/components/ui/homepage/Hero";
import Services from "@/components/ui/homepage/Services";
import About from "@/components/ui/homepage/About";
import Contact from "@/components/ui/homepage/Contact";
import Footer from "@/components/ui/homepage/Footer";
import { Layout } from "lucide-react";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import { useState } from "react";

export default function Home() {

  return (
     <main className="bg-gray-100 dark:bg-gray-900">
      <Hero/>
      <Services />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
