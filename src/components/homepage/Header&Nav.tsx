"use client";
import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between h-10 items-center">
        <div className="flex items-center justify-between pl-8 bg-gray-100 w-full h-10 text-black">
            <Link  href="/" className="flex items-center justify-start font-['sans-serif'] font-medium text-2xl tracking-tight hover:text-blue-900 transition-colors duration-200">
              NovaLedger
            </Link>  

        <button onClick={() => setIsOpen(!isOpen)} className="fixed top-1 right-4 z-50 flex flex-col space-y-1.5 p-2 focus:outline-none md:hidden">
            <span className={`block h-0.5 w-6 bg-black transition-all ${isOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-6 bg-black transition-all ${isOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-black transition-all ${isOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
        </div>

        {/* Slide-In Menu and Navigation */}
        <div className={`fixed inset-0 z-40 text-teal-600 backdrop-blur-xl transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
          <nav className="flex h-full flex-col items-center justify-center space-y-8">
            <a href="/" className="text-3xl hover:text-gray-600">Home</a>
            <a href="/blog" className="text-3xl hover:text-gray-600">Resources</a>
            <a href="/faq" className="text-3xl hover:text-gray-600">FaQ</a>
            <a href="/services" className="text-3xl hover:text-gray-600">Services</a>
            <a href="/faq" className="text-3xl hover:text-gray-600">Contact</a>
          </nav>
        </div>
        <div className="hidden md:ml-6 md:flex md:items-center md:space-x-8 ">
            <a href="/" className="text-black font-['inter'] text-md hover:text-gray-700 px-3 py-2 text-md">Home</a>
            <a href="/blog" className="text-black font-['inter'] text-md hover:text-gray-700 px-3 py-2 text-md">Resources</a>
            <a href="/faq" className="text-black font-['inter'] text-md hover:text-gray-700 px-3 py-2 text-md">FAQ</a> 
            <a href="/services" className="text-black font-['inter'] text-md hover:text-gray-700 px-3 py-2 text-md">Services</a> 
            <a href="#contact" className="text-black font-['inter'] text-md hover:text-gray-700 px-3 py-2 text-md">Contact</a>
        </div>
      </div>
    </header>
    
  );
}
