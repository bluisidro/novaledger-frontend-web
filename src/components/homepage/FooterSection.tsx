import React from 'react'
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react'
export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white pt-12 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">NovaLedger</h3>
            <p className="text-gray-300 mb-4">
              Innovative financial solutions for forward-thinking businesses.
              Streamline operations, enhance transparency, and drive growth.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-white">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-white">
                <Facebook size={20} />
              </a>
            </div>
          </div>
          <div className='pl-20 hidden lg:block'>
            <h4 className="text-lg font-semibold ld-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-300 hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div className='hidden lg:block'>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 className='pl-20">
              <li>
                <a href="#" className="text-gray-300 hover:text-white">
                  Tax Preparation
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white">
                  Bookkeeping
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white">
                  Financial Advisory
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin size={20} className="mr-2 mt-1 flex-shrink-0" />
                <span>
                  123 Financial District, Suite 100
                  <br />
                  San Francisco, CA 94111
                </span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="mr-2 flex-shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="mr-2 flex-shrink-0" />
                <span>info@novaledger.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-6 mt-6 text-center md:text-left md:flex md:justify-between md:items-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} NovaLedger. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0">
            <a href="#" className="text-gray-400 text-sm hover:text-white mr-4">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 text-sm hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
