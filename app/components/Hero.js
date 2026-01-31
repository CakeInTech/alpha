'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  const [currentService, setCurrentService] = useState(0);

  const services = [
    {
      header: "CUSTOMS CLEARANCE",
      description: "Fast, compliant customs clearance with precise documentation and reliable turnaround times."
    },
    {
      header: "FREIGHT FORWARDING",
      description: "End‑to‑end air, sea, and land forwarding with real‑time visibility and on‑time delivery."
    },
    {
      header: "DOCUMENTATION SERVICES",
      description: "Accurate trade documents prepared and verified to prevent delays and extra costs."
    },
    {
      header: "REGULATORY COMPLIANCE",
      description: "Up‑to‑date regulatory guidance to keep every shipment compliant across borders."
    },
    {
      header: "CARGO INSURANCE",
      description: "Tailored cargo insurance that protects shipments throughout their journey."
    },
    {
      header: "SUPPLY CHAIN MANAGEMENT",
      description: "Optimized planning and execution to lower costs and improve logistics performance."
    }
  ];

  const nextService = () => {
    setCurrentService((prev) => (prev + 1) % services.length);
  };

  const prevService = () => {
    setCurrentService((prev) => (prev - 1 + services.length) % services.length);
  };

  return (
        <section id="home" className="bg-white pt-20 pb-12 sm:pb-14 lg:pt-24 lg:pb-20 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-10 sm:top-16 right-4 sm:right-8 w-24 h-24 sm:w-40 sm:h-40 lg:w-48 lg:h-48 text-accent-500/10">
        <svg width="192" height="192" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M12 2V22" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          <path d="M22 12L2 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          <path d="M19.071 4.929L4.929 19.071" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          <path d="M4.929 4.929L19.071 19.071" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      </div>
      <div className="absolute bottom-10 sm:bottom-16 left-4 sm:left-8 w-20 h-20 sm:w-32 sm:h-32 lg:w-40 lg:h-40 text-accent-500/8">
        <svg width="160" height="160" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M12 2V22" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          <path d="M22 12L2 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          <path d="M19.071 4.929L4.929 19.071" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          <path d="M4.929 4.929L19.071 19.071" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="min-h-[70vh] sm:min-h-[75vh] lg:min-h-[80vh] flex flex-col">
          {/* TOP GROUP - Heading and Happy Clients */}
          <div className="flex-1 flex items-start justify-between pt-2 sm:pt-4 pb-6 sm:pb-8">
            {/* Main Headline - Takes full space */}
            <div className="flex-1">
                  <h1 className="text-2xl sm:text-2xl lg:text-6xl xl:text-7xl font-black text-primary-600 leading-tight">
                    CLEARING THE WAY{' '}
                    <br/>
                    <span className="text-secondary-500 inline-flex items-center pl-17">
                      <svg width="70" height="70" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-2">
                        <path d="M12 2V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        <path d="M22 12L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        <path d="M19.071 4.929L4.929 19.071" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        <path d="M4.929 4.929L19.071 19.071" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                    </span>{' '}
                    <span className="text-primary-600">FOR</span>{' '}
                    <span className="text-secondary-500">SUCCESS</span>
                  </h1>
            </div>

          </div>

          {/* BOTTOM GROUP - Paragraph, CTA, Image, and Contacts */}
          <div className="flex-1 flex flex-col md:flex-row items-start gap-6 md:gap-8 -mt-8 sm:-mt-10 lg:-mt-16">
            {/* Left Side - Paragraph with I.O Header, CTA, and Pagination */}
            <div className="flex-1 space-y-5">
              {/* Paragraph with I.O HEADER to the left */}
              <div className="flex flex-col md:flex-row items-start gap-3 md:gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-8 bg-secondary-500 rounded-full"></div>
                    <p className="text-sm font-bold text-primary-600 uppercase whitespace-nowrap pt-2">{services[currentService].header}</p>
                </div>
                <div className="">
                    <p className="text-base sm:text-lg text-text-secondary leading-relaxed font-bold">
                      {services[currentService].description}
                    </p>
                    {/* CTA Button - Aligned with paragraph text */}

                <Link
                  href="#contact"
                  className="bg-secondary-500 mt-6 sm:mt-8 md:mt-10 text-white font-semibold py-1.5 px-4 rounded-full hover:bg-primary-600 transition-all duration-300 flex items-center gap-0 w-fit group relative"
                >
                      <span className="pr-4">Contact Us</span>
                  <div className="bg-accent-500 rounded-full w-12 h-12 flex items-center justify-center group-hover:bg-accent-600 transition-colors duration-300 -mr-2">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
                    </svg>
                  </div>
                </Link>
              </div>
              </div>


            </div>

            {/* Pagination Controls - Responsive position */}
            <div className="absolute bottom-2 sm:bottom-0 left-1/2 -translate-x-1/2 md:left-1/4 md:translate-x-0 flex items-center gap-3 sm:gap-4">
              <button
                onClick={prevService}
                className="w-10 h-10 rounded-full border border-text-secondary text-text-secondary flex items-center justify-center hover:bg-secondary-500 hover:text-white transition-colors duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
              </button>
              <span className="text-lg font-semibold text-primary-600">{currentService + 1}/{services.length}</span>
              <button
                onClick={nextService}
                className="w-10 h-10 rounded-full border border-text-secondary text-text-secondary flex items-center justify-center hover:bg-secondary-500 hover:text-white transition-colors duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
              </button>
            </div>

                {/* Right Side - Empty space for hanging container */}
                <div className="flex-1 block">
                  {/* Hanging Container - Absolute positioned from top of page */}
                  <div className="absolute sm:top-[-20%] top-[10%] right-[-20%] sm:right-[-20%] md:right-3 lg:right-12 xl:right-12 z-20">
                    {/* Hanging line from top */}
                    <div className="w-1 h-56 sm:h-60 lg:h-64 bg-primary-600 ml-40 lg:ml-64"></div>
                    {/* Container image */}
                    <div className="relative">
                      {/* Phone-only centered hanging line to connect to image */}
                      <div className="block sm:hidden absolute -top-56 left-1/2 -translate-x-1/2 w-1 h-56 bg-primary-600"></div>
                      {/* Desktop-only centered hanging line (does not affect layout) */}
                      <div className="hidden lg:block absolute -top-64 left-1/2 -translate-x-1/2 w-1 h-64 bg-primary-600 pointer-events-none"></div>
                      <Image
                        src="/hanging-container.png"
                        alt="Hanging shipping container"
                        width={450}
                        height={337}
                        className="w-56 sm:w-64 md:w-80 lg:w-[28rem] xl:w-[32rem] h-auto"
                        priority
                      />
                    </div>
                  </div>
                </div>
          </div>
        </div>

      </div>
    </section>
  );
}
