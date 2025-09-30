import React from 'react'
import { CheckCircle, Mail, Phone, Briefcase } from 'lucide-react'
export default function About() {
  return (
    <section
      id="about"
      className="py-20 bg-gray-200 overflow-hidden"
    >
      <div className="container mx-auto px-4">
        {/* Company Overview Section */}
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">
          <div className="lg:w-1/2 relative">
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1674515489647-fd8f76b86f65?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Team meeting"
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                style={{
                  minHeight: '400px',
                }}
              />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-100 rounded-full opacity-10"></div>
              <div className="absolute -top-6 -left-6 w-16 h-16 bg-blue-200 rounded-full opacity-10"></div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-blue-600 rounded-2xl -z-10"></div>
          </div>
          <div className="lg:w-1/2 mt-10 lg:mt-0">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              About <span className='text-teal-600'>NovaLedger</span>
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
                  className="text-blue-green mr-3 mt-1 text-green-600 flex-shrink-0"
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
                  className="text-green-600 mr-3 mt-1 flex-shrink-0"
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
                  className="text-green-600 mr-3 mt-1 flex-shrink-0"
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
                className="inline-flex items-center bg-teal-600 hover:bg-teal-400 text-white font-medium py-3 px-6 rounded-md transition-colors"
              >
                Our Services
              </a>
            </div>
          </div>
        </div>
        {/* History & Mission Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our History & Mission
            </h2>
          </div>
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="NovaLedger Office Building"
                  className="w-full h-auto object-cover"
                  style={{
                    minHeight: '350px',
                  }}
                />
              </div>
            </div>
            <div className="lg:w-1/2">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                Founded on Trust, Built for the Future
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                NovaLedger was established in 2005 by a team of forward-thinking
                financial experts who recognized the need for more personalized
                accounting services in an increasingly digital world. What began
                as a small practice with just three accountants has grown into a
                respected firm serving hundreds of businesses across the region.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our mission is simple: to empower businesses with financial
                clarity and strategic insights that drive growth. We combine
                traditional accounting expertise with innovative technology to
                deliver services that go beyond numbers, helping our clients
                make confident decisions for their future.
              </p>
              <p className="text-gray-600 leading-relaxed">
                As we've grown, our commitment to personalized service has never
                wavered. Every client relationship begins with understanding
                your unique needs and goals, ensuring that our solutions are
                tailored specifically to your business.
              </p>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our experienced professionals bring diverse expertise to address
              all your accounting and financial needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Team Member 1 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-lg transition-transform duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Michael Reynolds"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  Michael Reynolds
                </h3>
                <p className="text-blue-600 font-medium mb-3">
                  Managing Partner
                </p>
                <p className="text-gray-600 mb-4">
                  With over 20 years of experience in corporate accounting and
                  tax strategy, Michael leads our team with a focus on
                  innovative solutions for complex financial challenges.
                </p>
                <div className="border-t border-gray-200 pt-4 space-y-2">
                  <div className="flex items-center">
                    <Briefcase className="text-blue-600 mr-2" size={18} />
                    <span className="text-gray-700">
                      Tax Strategy, Corporate Finance
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="text-blue-600 mr-2" size={18} />
                    <span className="text-gray-700">
                      michael@novaledger.com
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="text-blue-600 mr-2" size={18} />
                    <span className="text-gray-700">(555) 123-4567</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Team Member 2 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-lg transition-transform duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Sarah Chen"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  Sarah Chen
                </h3>
                <p className="text-blue-600 font-medium mb-3">
                  Senior Tax Specialist
                </p>
                <p className="text-gray-600 mb-4">
                  Sarah specializes in small business tax planning and
                  compliance. Her strategic approach has helped countless
                  entrepreneurs optimize their tax positions while maintaining
                  full compliance.
                </p>
                <div className="border-t border-gray-200 pt-4 space-y-2">
                  <div className="flex items-center">
                    <Briefcase className="text-blue-600 mr-2" size={18} />
                    <span className="text-gray-700">
                      Small Business Tax, Compliance
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="text-blue-600 mr-2" size={18} />
                    <span className="text-gray-700">sarah@novaledger.com</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="text-blue-600 mr-2" size={18} />
                    <span className="text-gray-700">(555) 123-4568</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Team Member 3 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-lg transition-transform duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="David Okafor"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  David Okafor
                </h3>
                <p className="text-blue-600 font-medium mb-3">
                  Financial Advisory Lead
                </p>
                <p className="text-gray-600 mb-4">
                  David brings a wealth of knowledge in financial forecasting
                  and strategic planning. His analytical approach helps
                  businesses navigate growth opportunities and financial
                  challenges.
                </p>
                <div className="border-t border-gray-200 pt-4 space-y-2">
                  <div className="flex items-center">
                    <Briefcase className="text-blue-600 mr-2" size={18} />
                    <span className="text-gray-700">
                      Financial Planning, Business Strategy
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="text-blue-600 mr-2" size={18} />
                    <span className="text-gray-700">david@novaledger.com</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="text-blue-600 mr-2" size={18} />
                    <span className="text-gray-700">(555) 123-4569</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
