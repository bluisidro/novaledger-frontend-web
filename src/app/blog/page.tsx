import React from 'react'
import Header from '../../components/shared/Header&Nav'
import  Blog  from "../../components/blog/Blog"
import FooterSection from "../../components/shared/FooterSection";
import RequestConsultation from "../../components/shared/RequestConsultation";

export default function BlogPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      <main className="flex-grow">
        <Blog />
        <RequestConsultation />
      </main>
      <FooterSection />
    </div>
  )
}
