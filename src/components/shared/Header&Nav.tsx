"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import { MenuIcon, XIcon } from 'lucide-react'

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-gray-100 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between h-10 items-center">
        <div className="flex items-center justify-between pl-8 bg-gray-100 w-full h-10 text-black">
            <div className="flex items-center">
                <Link href="/" className="flex justify-start mb-3 text-black text-4xl">
                Novaledger
                </Link>
            </div>
            <div className="hidden md:ml-6 md:flex md:items-center md:space-x-8">
                <Link
                href="/"
                className="text-black hover:text-gray-700 px-3 py-2 text-md"
                >
                Home
                </Link>
                <Link
                href="/blog"
                className="text-black hover:text-gray-700 px-3 py-2 text-md"
                >
                Resources
                </Link>
                <Link
                href="/faq"
                className="text-black hover:text-gray-700 px-3 py-2 text-md"
                >
                FAQ
                </Link>
                <Link
                href="/"
                className="text-black hover:text-gray-700 px-3 py-2 text-md"
                >
                Services
                </Link>
                <Link
                href="/"
                className="text-black hover:text-gray-700 px-3 py-2 text-md"
                >
                Contact
                </Link>
            </div>
            <div className="flex items-center md:hidden">
                <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-800 hover:bg-gray-100"
                aria-expanded="false"
                >
                <span className="sr-only">Open main menu</span>
                {isMenuOpen ? (
                    <XIcon className="block h-6 w-6" />
                ) : (
                    <MenuIcon className="block h-6 w-6" />
                )}
                </button>
            </div>
        </div>
    </div>
      {/* Mobile menu, show/hide based on menu state */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="pt-2 pb-3 space-y-1">
            <Link
              href="/"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-800 hover:bg-gray-50"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/blog"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-800 hover:bg-gray-50"
              onClick={() => setIsMenuOpen(false)}
            >
              Resources
            </Link>
            <Link
              href="/faq"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-800 hover:bg-gray-50"
              onClick={() => setIsMenuOpen(false)}
            >
              FAQ
            </Link>
            <Link
              href="/"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-800 hover:bg-gray-50"
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </Link>
            <Link
              href="/contact"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-800 hover:bg-gray-50"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
