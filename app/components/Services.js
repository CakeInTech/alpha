'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Services() {
  const services = [
    {
      id: "01",
      title: "RAIL SHIPPING",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      heading: "BUILD A LOGISTICS BRAND THAT DELIVERS TRUST, SPEED, AND RELIABILITY WITH SAFETY RIGHT WHERE YOUR CUSTOMERS NEED IT.",
      subheading: "DELIVERY",
      description: "At our logistics agency, we combine precision, innovation, and years of industry expertise to deliver solutions that go far beyond of transportation. We specialize in rail freight services that connect your cargo across continental networks.",
      buttonColor: "bg-accent-500"
    },
    {
      id: "02",
      title: "WATER SHIPPING",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      heading: "BUILD A LOGISTICS BRAND THAT DELIVERS TRUST, SPEED, AND RELIABILITY WITH SAFETY RIGHT WHERE YOUR CUSTOMERS NEED IT.",
      subheading: "DELIVERY",
      description: "At our logistics agency, we combine precision, innovation, and years of industry expertise to deliver solutions that go far beyond of transportation. We specialize in ocean freight services for global cargo movement.",
      buttonColor: "bg-primary-600"
    },
    {
      id: "03",
      title: "AIR SHIPPING",
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      heading: "BUILD A LOGISTICS BRAND THAT DELIVERS TRUST, SPEED, AND RELIABILITY WITH SAFETY RIGHT WHERE YOUR CUSTOMERS NEED IT.",
      subheading: "DELIVERY",
      description: "At our logistics agency, we combine precision, innovation, and years of industry expertise to deliver solutions that go far beyond of transportation. We specialize in air cargo services for time-sensitive shipments.",
      buttonColor: "bg-primary-600"
    }
  ];

  return (
    <section id="services" className="bg-white py-16 lg:py-20 relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute left-10 top-20 w-32 h-32 text-accent-500/10">
        <svg width="128" height="128" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M12 2V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M22 12L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M19.071 4.929L4.929 19.071" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M4.929 4.929L19.071 19.071" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Bordered wrapper for table-like feel */}
        <div className="border-2 border-dashed border-gray-300/60 rounded-none p-6 sm:p-8 bg-white">
          {/* Header Section */}
          <div className="pb-4 sm:pb-6">
            <div className="flex flex-col gap-2 sm:flex-row items-start justify-between">
              <h2 className="text-lg font-bold text-primary-600 uppercase tracking-wide">
                04.OUR SERVICES
              </h2>
              <div className="max-w-2xl w-full">
                <p className="text-2xl sm:text-3xl lg:text-4xl font-black text-primary-600 leading-tight">
                  WE HELP YOU TRANSFER YOUR VALUABLE PACKAGES FROM ANY LOCAL POINT TO GLOBAL DESTINATIONS WITH SAFETY
                </p>
              </div>
            </div>
          </div>

          {/* Services List with dashed dividers between items */}
          <div className="divide-y-2 divide-gray-300/60 divide-dashed">
            {services.map((service, index) => (
              <div key={service.id} className="py-6">
                <div className="flex flex-col lg:flex-row gap-6 items-center">
                  {/* Left Side - Service Info */}
                  <div className="lg:w-1/2 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl font-black text-primary-600">{service.id}</span>
                      <h3 className="text-xl font-bold text-primary-600 uppercase">{service.title}</h3>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-lg sm:text-xl font-bold text-primary-600 leading-tight">
                        {service.heading}
                      </h4>

                      <div className="space-y-2">
                        <h5 className="text-base font-bold text-primary-600 uppercase">
                          {service.subheading}
                        </h5>
                        <p className="text-text-secondary leading-relaxed text-sm">
                          {service.description}
                        </p>
                      </div>

                      <div className="pt-3">
                        <Link
                          href="#contact"
                          className={`${service.buttonColor} text-white font-semibold py-1.5 px-4 rounded-full hover:bg-opacity-80 transition-all duration-300 flex items-center gap-0 w-fit group relative`}
                        >
                          <span className="pr-4">Learn More</span>
                          <div className="bg-white/20 rounded-full w-10 h-10 flex items-center justify-center group-hover:bg-white/30 transition-colors duration-300 -mr-2">
                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
                            </svg>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Right Side - Service Image */}
                  <div className="lg:w-1/2">
                    <div className="relative rounded-lg overflow-hidden shadow-medium">
                      <Image
                        src={service.image}
                        alt={`${service.title} service`}
                        width={600}
                        height={400}
                        className="w-full h-[240px] object-cover"
                        priority={index === 0}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
