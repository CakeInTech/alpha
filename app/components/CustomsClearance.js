'use client';

export default function CustomsClearance() {
  return (
    <section id="clearance" className="bg-white py-16 lg:py-20 relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-10 right-10 w-24 h-24 text-accent-500/10">
        <svg width="96" height="96" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M12 2V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M22 12L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M19.071 4.929L4.929 19.071" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M4.929 4.929L19.071 19.071" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Left Section - Text Cards */}
          <div className="lg:col-span-2 space-y-6">
            {/* Section Heading */}
            <h2 className="text-2xl font-bold text-primary-600 uppercase tracking-wide">
              Customs Clearance
            </h2>

            {/* Text Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* First Text Card */}
              <div className="bg-primary-600 text-white p-8 rounded-lg shadow-medium">
                <h3 className="text-xl font-bold uppercase mb-4">
                  DOCUMENTATION PROCESSING
                </h3>
                <p className="text-sm leading-relaxed opacity-90">
                  Streamlined customs documentation handling with automated verification systems. We process commercial invoices, packing lists, certificates of origin, and all required customs forms with precision and speed.
                </p>
              </div>

              {/* Second Text Card */}
              <div className="bg-secondary-500 text-white p-8 rounded-lg shadow-medium">
                <h3 className="text-xl font-bold uppercase mb-4">
                  REGULATORY COMPLIANCE & CLEARANCE
                </h3>
                <p className="text-sm leading-relaxed opacity-90">
                  Expert navigation of complex international trade regulations. Our team ensures full compliance with customs requirements, duty calculations, and tariff classifications across all major trade routes.
                </p>
              </div>
            </div>
          </div>

          {/* Right Section - Statistics */}
          <div className="mt-10 lg:mt-14 lg:col-span-1 relative min-h-[160px] sm:min-h-[180px]">
            <h3 className="text-base sm:text-lg font-bold text-primary-600 uppercase tracking-wide mb-6 sm:mb-8">
              02.OUR NUMBERS TELL MORE
            </h3>

            {/* First Statistic - Floating */}
            <div className="absolute top-10 sm:top-12 right-0">
              <div className="flex items-baseline gap-1 sm:gap-2">
                <span className="text-3xl sm:text-4xl font-black text-primary-600">48</span>
                <span className="text-2xl sm:text-4xl font-black text-accent-500">hrs</span>
              </div>
              <p className="text-xs sm:text-sm text-text-secondary font-medium mt-1 sm:mt-2">
                Average clearance time
              </p>
            </div>

            {/* Second Statistic - Floating */}
            <div className="absolute top-24 sm:top-28 left-1 sm:left-4">
              <div className="flex items-baseline gap-1 sm:gap-2">
                <span className="text-3xl sm:text-4xl font-black text-primary-600">15</span>
                <span className="text-2xl sm:text-4xl font-black text-accent-500">K</span>
              </div>
              <p className="text-xs sm:text-sm text-text-secondary font-medium mt-1 sm:mt-2">
                Successful clearances completed
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Tagline */}
        <div className="mt-14 sm:mt-16 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-primary-600 uppercase leading-tight">
            PRECISION{' '}
            <span className="text-secondary-500 inline-flex items-center">
              <svg width="50" height="50" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-2 sm:mx-3">
                <path d="M12 2V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M22 12L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M19.071 4.929L4.929 19.071" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M4.929 4.929L19.071 19.071" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </span>{' '}
            DELIVERED WITH CARE
          </h2>
        </div>
      </div>
    </section>
  );
}
