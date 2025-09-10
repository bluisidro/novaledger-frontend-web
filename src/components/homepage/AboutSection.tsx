import React from 'react'
import { CheckCircle } from 'lucide-react'
export default function About() {
  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-b from-blue-50 to-white overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
         
          <div className="lg:w-1/2 relative">
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1674515489647-fd8f76b86f65?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Team meeting"
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                style={{
                  minHeight: '400px',
                }}/>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-100 rounded-full opacity-10"></div>
              <div className="absolute -top-6 -left-6 w-16 h-16 bg-blue-200 rounded-full opacity-10"></div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-blue-600 rounded-2xl -z-10"></div>
          </div>
          <div className="lg:w-1/2 mt-10 lg:mt-0">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              About NovaLedger
            </h1>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              At NovaLedger, we believe accounting should be clear, accessible,
              and stress-free. With years of expertise, our team ensures that
              you have the insights and support you need to succeed in today's
              complex financial landscape.
            </p>
            <div className="space-y-4">
              <div className="flex items-start">
                <CheckCircle
                  className="text-blue-600 mr-3 mt-1 flex-shrink-0"
                  size={20}
                />
                <div>
                  <h1 className="font-semibold text-gray-800">
                    Experienced Accountants
                  </h1>
                  <p className="text-gray-600">
                    Our team brings decades of combined experience to your
                    business.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle
                  className="text-blue-600 mr-3 mt-1 flex-shrink-0"
                  size={20}
                />
                <div>
                  <h2 className="font-semibold text-gray-800">
                    Transparent Pricing
                  </h2>
                  <p className="text-gray-600">
                    No hidden fees or surprises - just clear, upfront pricing.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle
                  className="text-blue-600 mr-3 mt-1 flex-shrink-0"
                  size={20}
                />
                <div>
                  <h3 className="font-semibold text-gray-800">
                    Modern Cloud-Based Tools
                  </h3>
                  <p className="text-gray-600">
                    Access your financial data anytime, anywhere with our secure
                    platform.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <a
                href="#services"
                className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-md transition-colors"
              >
                Our Services
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
