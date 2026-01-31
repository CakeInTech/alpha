'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const servicesRef = useRef(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleServices = () => {
    setIsServicesOpen(!isServicesOpen);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target)) {
        setIsServicesOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <nav className="bg-white fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Left Navigation Links */}
            <div className="hidden md:flex items-center space-x-6">
              <Link
                href="#home"
                className="text-primary-600 hover:text-secondary-500 px-3 py-2 text-sm font-medium transition-colors duration-200"
              >
                Home
              </Link>

              {/* Services Dropdown */}
              <div className="relative" ref={servicesRef}>
                <button
                  onClick={toggleServices}
                  className="text-primary-600 hover:text-secondary-500 px-3 py-2 text-sm font-medium transition-colors duration-200 flex items-center gap-1"
                >
                  Services
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isServicesOpen && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    <Link
                      href="#clearance"
                      className="block px-4 py-2 text-sm text-primary-600 hover:bg-secondary-500/10 hover:text-secondary-500 transition-colors duration-200"
                      onClick={() => setIsServicesOpen(false)}
                    >
                      Customs Clearance
                    </Link>
                    <Link
                      href="#forwarding"
                      className="block px-4 py-2 text-sm text-primary-600 hover:bg-secondary-500/10 hover:text-secondary-500 transition-colors duration-200"
                      onClick={() => setIsServicesOpen(false)}
                    >
                      Freight Forwarding
                    </Link>
                    <Link
                      href="#services"
                      className="block px-4 py-2 text-sm text-primary-600 hover:bg-secondary-500/10 hover:text-secondary-500 transition-colors duration-200"
                      onClick={() => setIsServicesOpen(false)}
                    >
                      All Services
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="#about"
                className="text-primary-600 hover:text-secondary-500 px-3 py-2 text-sm font-medium transition-colors duration-200"
              >
                About Us
              </Link>
            </div>

              {/* Centered Logo */}
              <div className="flex-shrink-0 absolute left-1/2 transform -translate-x-1/2">
                <Link href="/" className="flex items-center">
                  <Image
                    src="/logo.png"
                    alt="AlphacInc Clearance & Forwarding"
                    width={280}
                    height={75}
                    className="h-14 sm:h-16 w-auto"
                    priority
                  />
                </Link>
              </div>

          {/* Right CTA Button */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="bg-accent-500 text-white font-semibold py-1.5 px-4 rounded-full hover:bg-accent-600 transition-all duration-300 flex items-center gap-0 w-fit group relative"
            >
              <span className="pr-4">Contact Us</span>
              <div className="bg-white/20 rounded-full w-10 h-10 flex items-center justify-center group-hover:bg-white/30 transition-colors duration-300 -mr-2">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
                </svg>
              </div>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-primary-600 hover:text-secondary-500 focus:outline-none focus:text-secondary-500"
              aria-label="Toggle menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

            {/* Mobile Navigation Menu */}
            {isMenuOpen && (
              <div className="md:hidden">
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
                  <Link
                    href="#home"
                    className="text-primary-600 hover:text-secondary-500 block px-3 py-2 text-base font-medium transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Home
                  </Link>

                  {/* Mobile Services Dropdown */}
                  <div>
                    <button
                      onClick={toggleServices}
                      className="text-primary-600 hover:text-secondary-500 px-3 py-2 text-base font-medium transition-colors duration-200 flex items-center gap-2 w-full text-left"
                    >
                      Services
                      <svg
                        className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {isServicesOpen && (
                      <div className="ml-4 space-y-1">
                        <Link
                          href="#clearance"
                          className="text-primary-600 hover:text-secondary-500 block px-3 py-2 text-sm font-medium transition-colors duration-200"
                          onClick={() => {
                            setIsMenuOpen(false);
                            setIsServicesOpen(false);
                          }}
                        >
                          Customs Clearance
                        </Link>
                        <Link
                          href="#forwarding"
                          className="text-primary-600 hover:text-secondary-500 block px-3 py-2 text-sm font-medium transition-colors duration-200"
                          onClick={() => {
                            setIsMenuOpen(false);
                            setIsServicesOpen(false);
                          }}
                        >
                          Freight Forwarding
                        </Link>
                        <Link
                          href="#services"
                          className="text-primary-600 hover:text-secondary-500 block px-3 py-2 text-sm font-medium transition-colors duration-200"
                          onClick={() => {
                            setIsMenuOpen(false);
                            setIsServicesOpen(false);
                          }}
                        >
                          All Services
                        </Link>
                      </div>
                    )}
                  </div>

                  <Link
                    href="#about"
                    className="text-primary-600 hover:text-secondary-500 block px-3 py-2 text-base font-medium transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    About Us
                  </Link>
              <div className="pt-4">
                <Link
                  href="#contact"
                  className="bg-accent-500 text-white font-semibold py-2 px-5 rounded-full hover:bg-accent-600 transition-all duration-300 flex items-center gap-0 justify-center group relative"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="pr-4">Contact Us</span>
                  <div className="bg-white/20 rounded-full w-10 h-10 flex items-center justify-center group-hover:bg-white/30 transition-colors duration-300 -mr-2">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
                    </svg>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
