"use client"
import React, { useState } from 'react'
import { ChevronDownIcon, ChevronUpIcon, SearchIcon } from 'lucide-react'
// FAQ data organized by category
type FaqCategory = 'tax' | 'bookkeeping' | 'audit' | 'advisory';

type FaqDataType = {
  [key in FaqCategory]: Array<{ id: number; question: string; answer: string }>;
};

const faqData: FaqDataType = {
  tax: [
    {
      id: 1,
      question: 'When is the tax filing deadline for individuals?',
      answer:
        "For most individuals, the federal tax filing deadline is April 15th. If this date falls on a weekend or holiday, the deadline is extended to the next business day. Some states may have different filing deadlines, so it's important to check your state's specific requirements.",
    },
    {
      id: 2,
      question: 'What tax documents do I need to prepare my return?',
      answer:
        'Common documents include W-2 forms from employers, 1099 forms for self-employment or other income, records of contributions to retirement accounts, mortgage interest statements (Form 1098), property tax records, and receipts for deductible expenses such as charitable donations and medical expenses.',
    },
    {
      id: 3,
      question: 'Can I file for a tax extension?',
      answer:
        'Yes, you can request a six-month extension by filing Form 4868 by the regular tax deadline. However, an extension to file is not an extension to pay. If you expect to owe taxes, you should estimate and pay the amount due by the original deadline to avoid penalties and interest.',
    },
    {
      id: 4,
      question:
        'What is the difference between a tax deduction and a tax credit?',
      answer:
        "A tax deduction reduces your taxable income, while a tax credit reduces your tax liability dollar-for-dollar. For example, a $1,000 deduction might save you $220 if you're in the 22% tax bracket, but a $1,000 credit saves you $1,000 regardless of your tax bracket.",
    },
  ],
  bookkeeping: [
    {
      id: 5,
      question: 'How often should I reconcile my business accounts?',
      answer:
        'We recommend reconciling your accounts monthly. Regular reconciliation helps catch errors early, ensures accurate financial reporting, and makes tax preparation easier. It also helps detect potential fraud or discrepancies in a timely manner.',
    },
    {
      id: 6,
      question: "What's the difference between cash and accrual accounting?",
      answer:
        "Cash accounting records revenue when payment is received and expenses when they're paid. Accrual accounting records revenue when it's earned and expenses when they're incurred, regardless of when money changes hands. Accrual accounting provides a more accurate picture of a company's financial position but can be more complex.",
    },
    {
      id: 7,
      question: 'Should I separate my business and personal expenses?',
      answer:
        'Yes, absolutely. Keeping business and personal finances separate is crucial for accurate bookkeeping, tax compliance, and legal protection. Use separate bank accounts and credit cards for business transactions, and maintain clear documentation for all business expenses.',
    },
  ],
  audit: [
    {
      id: 8,
      question: 'What triggers a tax audit?',
      answer:
        'Common audit triggers include reporting unusually high deductions relative to income, failing to report taxable income, claiming too many business expenses, making mathematical errors, and reporting significant changes in income or deductions from year to year. Random selection is also possible.',
    },
    {
      id: 9,
      question: 'How far back can the IRS audit my tax returns?',
      answer:
        "Generally, the IRS has three years from the filing date to audit your return. However, this period extends to six years if you've underreported your income by more than 25%, and there's no time limit for fraudulent returns or unfiled returns.",
    },
    {
      id: 10,
      question: 'What should I do if I receive an audit notice?',
      answer:
        "Don't panic, but don't ignore it either. Review the notice carefully to understand what's being questioned. Gather all relevant documentation. Consider contacting a tax professional for assistance. Respond within the specified timeframe, and be professional and courteous throughout the process.",
    },
  ],
  advisory: [
    {
      id: 11,
      question: 'How can I reduce my business tax liability legally?',
      answer:
        'Legal strategies include maximizing business deductions, choosing the right business structure, implementing retirement plans, timing income and expenses strategically, taking advantage of tax credits, and considering income splitting among family members when appropriate. We recommend consulting with a tax professional for personalized advice.',
    },
    {
      id: 12,
      question: 'When should I consider changing my business structure?',
      answer:
        'Consider changing your business structure when your liability exposure increases, your tax situation changes significantly, you need to raise capital, ownership changes occur, or your business grows substantially. Each structure (sole proprietorship, LLC, S-Corp, C-Corp) has different tax implications and legal protections.',
    },
    {
      id: 13,
      question: 'What financial metrics should I monitor for my business?',
      answer:
        'Key metrics include cash flow, profit margins, accounts receivable aging, inventory turnover, debt-to-equity ratio, and break-even point. The most important metrics may vary by industry, but cash flow is critical for all businesses. Regular financial reporting and analysis can help identify trends and potential issues early.',
    },
  ],
}
const categories = [
  {
    id: 'all',
    name: 'All Questions',
  },
  {
    id: 'tax',
    name: 'Tax',
  },
  {
    id: 'bookkeeping',
    name: 'Bookkeeping',
  },
  {
    id: 'audit',
    name: 'Auditing',
  },
  {
    id: 'advisory',
    name: 'Advisory',
  },
]
// Simple FAQ item component
type FaqItemProps = {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}

const FaqItem: React.FC<FaqItemProps> = ({ question, answer, isOpen, onToggle }) => {
  return (
    <div className="bg-gray-100 rounded-lg shadow-sm overflow-hidden">
      <button
        className="w-full text-left px-6 py-4 flex justify-between items-center focus:outline-none"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <h3 className="text-lg font-medium text-gray-900">{question}</h3>
        {isOpen ? (
          <ChevronUpIcon className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDownIcon className="h-5 w-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="px-6 pb-4">
          <p className="text-gray-700">{answer}</p>
        </div>
      )}
    </div>
  )
}
const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const getVisibleFaqs = (): { [key in FaqCategory]?: Array<{ id: number; question: string; answer: string }> } => {
    // Start with all categories or just the selected one
    const categoriesToShow: FaqCategory[] =
      activeCategory === 'all' ? Object.keys(faqData) as FaqCategory[] : [activeCategory as FaqCategory]
    const results: { [key in FaqCategory]?: Array<{ id: number; question: string; answer: string }> } = {}
    // For each category we want to show
    categoriesToShow.forEach((category) => {
      // If this category exists in our data
      if (faqData[category]) {
        // Filter questions by search term if one exists
        const filteredQuestions = searchTerm
          ? faqData[category].filter(
              (item) =>
                item.question
                  .toLowerCase()
                  .includes(searchTerm.toLowerCase()) ||
                item.answer.toLowerCase().includes(searchTerm.toLowerCase()),
            )
          : faqData[category]
        // Only add category if it has matching questions
        if (filteredQuestions.length > 0) {
          results[category] = filteredQuestions
        }
      }
    })
    return results
  }
  const visibleFaqs = getVisibleFaqs()
  const hasResults = Object.keys(visibleFaqs).length > 0

  // State to track which question is open
  const [openQuestion, setOpenQuestion] = useState<number | null>(null)
  const toggleQuestion = (id: number) => {
    setOpenQuestion((prev) => (prev === id ? null : id))
  }

  // Get display name for category
  const getCategoryDisplayName = (category: string) => {
    switch (category) {
      case 'tax':
        return 'Tax Questions'
      case 'bookkeeping':
        return 'Bookkeeping Questions'
      case 'audit':
        return 'Auditing Questions'
      case 'advisory':
        return 'Advisory Questions'
      default:
        return category
    }
  }
  return (
    <div className="bg-gray-200 min-h-screen">
      {/* Header */}
      <div className="bg-teal-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-3 max-w-2xl mx-auto text-xl text-blue-200 sm:mt-4">
              Find answers to common questions about our tax, bookkeeping, and
              auditing services
            </p>
          </div>
        </div>
      </div>
      {/* Search and Filters */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="relative mt-1 rounded-md shadow-sm">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2 px-4"
            placeholder="Search questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="mt-6 flex flex-wrap gap-2 justify-center">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`hover:cursor-pointer px-4 py-2 rounded-full text-sm font-medium ${activeCategory === category.id ? 'bg-gray-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-100'}`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
      {/* FAQ Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {hasResults ? (
          Object.keys(visibleFaqs).map((category) => (
            <div key={category} className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 capitalize">
                {getCategoryDisplayName(category)}
              </h2>
              <div className="space-y-4">
                {(visibleFaqs[category as FaqCategory] ?? []).map((faq) => (
                  <FaqItem
                    key={faq.id}
                    question={faq.question}
                    answer={faq.answer}
                    isOpen={openQuestion === faq.id}
                    onToggle={() => toggleQuestion(faq.id)}
                  />
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-10">
            <h3 className="text-lg font-medium text-gray-900">
              No questions found
            </h3>
            <p className="mt-1 text-gray-500">
              Try adjusting your search or select a different category
            </p>
          </div>
        )}
      </div>
      {/* Contact Section */}
      <div className="bg-gray-300 py-12 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Still have questions?
            </h2>
            <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 sm:mt-4">
              Our team is ready to help with any specific questions about your
              tax or accounting needs.
            </p>
            <div className="mt-8 flex justify-center">
              <div className="inline-flex rounded-md shadow">
                <a
                  href="/"
                  className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gray-600 hover:bg-gray-700"
                >
                  Contact Us
                </a>
              </div>
              <div className="ml-3 inline-flex">
                <a
                  href="/"
                  className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-gray-700 bg-gray-100 hover:bg-gray-200"
                >
                  Schedule a Consultation
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default FAQ
