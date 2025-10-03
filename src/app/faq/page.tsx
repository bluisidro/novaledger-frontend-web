import React from 'react'
import Header from '../../components/shared/Header&Nav'
import  FAQ  from '../../components/blog/FAQ'
import FooterSection from "../../components/shared/FooterSection";
import RequestConsultation from "../../components/shared/RequestConsultation";

export default function BlogPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      <main className="flex-grow">
        <FAQ />
        <RequestConsultation />
      </main>
      <FooterSection />
    </div>
  )
}
