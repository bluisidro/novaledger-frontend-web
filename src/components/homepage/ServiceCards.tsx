import React from 'react'
import Link from 'next/link'
export default function ServiceCards() {
  const businessServices = [
    {
      title: 'Tax Services for Businesses',
      description:
        'Our comprehensive business tax services help you navigate complex tax regulations while maximizing deductions and minimizing liabilities. We work with businesses of all sizes, from startups to established corporations, providing customized solutions that align with your specific industry requirements and business goals.',
      icon: 'https://cdn-icons-png.flaticon.com/512/4365/4365206.png',
      subServices: [
        'Business Tax Return Preparation',
        'Tax Planning & Strategy',
        'Sales & Use Tax Compliance',
        'IRS Representation',
        'Multi-state Tax Filing',
      ],
    },
    {
      title: 'Bookkeeping & Accounting',
      description:
        'Stay focused on running your business while we handle your financial records. Our bookkeeping and accounting services provide accurate, timely financial information that helps you make informed business decisions. We use modern accounting software and proven methodologies to ensure your books remain organized and compliant.',
      icon: 'https://cdn-icons-png.flaticon.com/512/6341/6341836.png',
      subServices: [
        'Monthly Financial Statement Preparation',
        'Accounts Payable & Receivable Management',
        'Payroll Processing & Reporting',
        'Bank & Credit Card Reconciliations',
        'Chart of Accounts Setup & Maintenance',
      ],
    },
    {
      title: 'Business Advisory Services',
      description:
        'Our advisory services go beyond traditional accounting to help you optimize business performance and achieve strategic goals. We analyze your financial data to identify trends, opportunities, and potential issues, providing actionable insights that drive business growth and improve operational efficiency.',
      icon: 'https://cdn-icons-png.flaticon.com/512/4496/4496632.png',
      subServices: [
        'Cash Flow Management',
        'Budgeting & Forecasting',
        'Business Performance Analysis',
        'Strategic Planning',
        'CFO Advisory Services',
      ],
    },
    {
      title: 'Audit & Assurance',
      description:
        'Build stakeholder confidence with our thorough audit and assurance services. Whether you need a full financial audit, a specific compliance review, or internal control assessment, our experienced team delivers accurate, objective evaluations that meet regulatory requirements and provide peace of mind.',
      icon: 'https://cdn-icons-png.flaticon.com/512/4308/4308094.png',
      subServices: [
        'Financial Statement Audits',
        'Internal Control Assessments',
        'Compliance Reviews',
        'Agreed-Upon Procedures',
        'Due Diligence Services',
      ],
    },
  ]
  const individualServices = [
    {
      title: 'Personal Tax Services',
      description:
        "Our personal tax services help individuals navigate the complexities of tax filing while maximizing refunds and minimizing liabilities. We stay current with changing tax laws to ensure you receive every deduction and credit you're entitled to, while providing personalized guidance for your unique financial situation.",
      icon: 'https://cdn-icons-png.flaticon.com/512/2942/2942499.png',
      subServices: [
        'Individual Tax Return Preparation',
        'Tax Planning & Strategy',
        'Retirement Tax Planning',
        'Investment Tax Optimization',
        'Estate & Gift Tax Planning',
      ],
    },
    {
      title: 'Personal Financial Planning',
      description:
        'Achieve your financial goals with our comprehensive personal financial planning services. We help individuals and families create roadmaps for financial success, from retirement planning and education funding to investment strategies and estate planning, all tailored to your unique circumstances and aspirations.',
      icon: 'https://cdn-icons-png.flaticon.com/512/3115/3115464.png',
      subServices: [
        'Retirement Planning',
        'Investment Analysis & Recommendations',
        'College Funding Strategies',
        'Debt Management',
        'Estate Planning Coordination',
      ],
    },
    {
      title: 'Audit Support & Representation',
      description:
        'Face IRS audits with confidence using our professional representation services. Our experienced tax professionals will guide you through the entire audit process, from initial notice to resolution, ensuring your rights are protected while working to achieve the most favorable outcome possible.',
      icon: 'https://cdn-icons-png.flaticon.com/512/2534/2534203.png',
      subServices: [
        'IRS Audit Representation',
        'Tax Notice Assistance',
        'Penalty Abatement',
        'Installment Agreement Negotiation',
        'Offer in Compromise Support',
      ],
    },
  ]
  
  // Service Category component inline
  type ServiceCategoryProps = {
    title: string
    description: string
    icon: string
    subServices: string[]
  }
  const ServiceCategory = ({ title, description, icon, subServices }: ServiceCategoryProps) => {
    return (
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
        <div className="p-8">
          <div className="flex items-center mb-4">
            <img src={icon} alt={title} className="w-12 h-12 mr-4" />
            <h3 className="text-2xl font-semibold text-gray-900">{title}</h3>
          </div>
          <p className="text-gray-600 mb-6">{description}</p>
          <div>
            <h4 className="font-semibold text-gray-800 mb-3">
              Services Include:
            </h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {subServices.map((subService, index) => (
                <li key={index} className="flex items-start">
                  ✅
                  <span className="text-gray-700">{subService}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6">
            <Link href={"/blog"}>
            <button className="text-gray-600 hover:text-gray-800 font-medium flex items-center transition-colors duration-200 hover:cursor-pointer">
              Learn More
              <svg
                className="ml-1 w-5 h-5"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            </Link>
          </div>
        </div>
      </div>
      
    )
    
  }
  return (
    <div id="services" className="min-h-screen bg-gray-200">
      <main className="pt-8">
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-900 mb-3 text-center">
              Business Services
            </h2>
            <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">
              Specialized services designed to help small businesses optimize
              their financial operations, minimize tax liabilities, and achieve
              strategic growth objectives.
            </p>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
              {businessServices.map((service) => (
                <ServiceCategory
                  key={service.title}
                  title={service.title}
                  description={service.description}
                  icon={service.icon}
                  subServices={service.subServices}
                />
              ))}
            </div>
          </div>
        </section>
        <section className="py-16 bg-gray-200">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-900 mb-3 text-center">
              Individual Services
            </h2>
            <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">
              Personalized tax and financial services for individuals and
              families, designed to optimize your personal finances and secure
              your financial future.
            </p>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {individualServices.map((service) => (
                <ServiceCategory
                  key={service.title}
                  title={service.title}
                  description={service.description}
                  icon={service.icon}
                  subServices={service.subServices}
                />
              ))}
            </div>
          </div>
        </section>
        <section className="py-4  bg-gray-150">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              Contact us today to discuss how our services can benefit your
              business or personal financial situation.
            </p>
            <a href="services" className="bg-gray-600 hover:bg-gray-400 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-300">
              Schedule a Consultation
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}
