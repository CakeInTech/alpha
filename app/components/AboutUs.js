'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function AboutUs() {
  return (
    <section id="about" className="bg-white py-8 lg:py-12 relative overflow-hidden ">
      {/* Background Decorative Elements */}
      <div className="absolute top-10 right-10 w-24 h-24 text-accent-500/10">
        <svg width="96" height="96" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M12 2V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M22 12L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M19.071 4.929L4.929 19.071" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M4.929 4.929L19.071 19.071" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Content */}
          <div className="space-y-8">
            {/* Section Number */}
            <h2 className="text-lg font-bold text-primary-600 uppercase tracking-wide">
              03. ABOUT US
            </h2>

            {/* Main Title */}
            <h1 className="text-1xl sm:text-2xl lg:text-3xl font-black text-primary-600 uppercase leading-tight">
              WE REDEFINE LOGISTICS WITH PRECISION AND INNOVATION
            </h1>

            {/* CTA Button */}
            <div className="pt-4">
              <Link
                href="#contact"
                className="bg-primary-600 text-white font-semibold py-1.5 px-4 rounded-full hover:bg-secondary-500 transition-all duration-300 flex items-center gap-0 w-fit group relative"
              >
                <span className="pr-4">Contact Us</span>
                <div className="bg-accent-500 rounded-full w-12 h-12 flex items-center justify-center group-hover:bg-accent-600 transition-colors duration-300 -mr-2">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
                  </svg>
                </div>
              </Link>
            </div>

            {/* Selected Work Section */}
            <div className="pt-8">
              <h3 className="text-lg font-bold text-primary-600 uppercase tracking-wide mb-4">
                OUR EXPERTISE
              </h3>
              <p className="text-lg text-text-secondary leading-relaxed">
                With over a decade of experience in international trade, we deliver comprehensive logistics solutions that streamline your supply chain operations. Our team combines cutting-edge technology with deep industry knowledge to ensure your cargo moves efficiently across global markets.
              </p>
            </div>
          </div>

          {/* Right Column - Ship Image */}
          <div className="relative flex justify-center">
            <div className="absolute right-[-20rem] bottom-[-40rem] ">
              <Image
                src="/ship.png"
                alt="Container ship at port"
                width={800}
                height={600}
                className="w-full h-[600px] object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
