'use client';

import { useState } from 'react';

export default function FreightForwarding() {
  const [activeMode, setActiveMode] = useState('air');

  const transportModes = {
    air: {
      title: "AIR FREIGHT",
      description: "Express air cargo forwarding for urgent shipments worldwide. We coordinate with major airlines and cargo carriers to ensure your time-sensitive goods reach their destination with maximum speed and security.",
      icon: "✈️",
      stats: { time: "24-48hrs", coverage: "200+" }
    },
    sea: {
      title: "SEA FREIGHT",
      description: "Comprehensive ocean freight forwarding for cost-effective international shipping. We manage container bookings, port operations, and maritime logistics across all major global trade routes.",
      icon: "🚢",
      stats: { time: "7-21 days", coverage: "150+" }
    },
    land: {
      title: "LAND TRANSPORT",
      description: "Overland freight forwarding services including road and rail transportation. We handle cross-border logistics, customs clearance, and last-mile delivery across regional networks.",
      icon: "🚛",
      stats: { time: "1-5 days", coverage: "50+" }
    },
    rail: {
      title: "RAIL FREIGHT",
      description: "Intermodal rail freight forwarding for sustainable long-distance transport. We coordinate rail networks for bulk cargo, containers, and specialized freight across continental routes.",
      icon: "🚂",
      stats: { time: "3-7 days", coverage: "30+" }
    }
  };

  return (
    <section id="forwarding" className="bg-secondary-500 pt-16 pb-28 sm:pb-20 lg:py-20 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 text-secondary-500/20">
        <svg width="128" height="128" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M12 2V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M22 12L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M19.071 4.929L4.929 19.071" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M4.929 4.929L19.071 19.071" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>
      <div className="absolute bottom-20 right-10 w-24 h-24 text-accent-500/15">
        <svg width="96" height="96" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M12 2V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M22 12L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M19.071 4.929L4.929 19.071" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M4.929 4.929L19.071 19.071" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Quote Heading */}
        <div className="text-center mb-10">
          <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white/90 italic tracking-tight">
            "Connecting businesses across continents with seamless freight solutions"
          </p>
        </div>

        {/* Main Heading */}


        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Transport Modes */}
          <div className="space-y-8">
            {/* Transport Mode Tabs */}
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(transportModes).map(([mode, data]) => (
                <button
                  key={mode}
                  onClick={() => setActiveMode(mode)}
                  className={`p-6 rounded-lg border-2 transition-all duration-300 ${
                    activeMode === mode
                      ? 'border-white bg-white/20 text-white'
                      : 'border-white/30 hover:border-white/60 text-white/80 hover:text-white'
                  }`}
                >
                  <div className="text-4xl mb-3">{data.icon}</div>
                  <h3 className="text-lg font-bold uppercase">
                    {data.title}
                  </h3>
                </button>
              ))}
            </div>

            {/* Active Mode Details */}
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4">
                {transportModes[activeMode].title}
              </h3>
              <p className="text-white/90 leading-relaxed mb-6">
                {transportModes[activeMode].description}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-3xl font-black text-white">
                    {transportModes[activeMode].stats.time}
                  </div>
                  <p className="text-sm text-white/80 font-medium">
                    Delivery Time
                  </p>
                </div>
                <div>
                  <div className="text-3xl font-black text-white">
                    {transportModes[activeMode].stats.coverage}
                  </div>
                  <p className="text-sm text-white/80 font-medium">
                    Countries Covered
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Process Flow & Stats */}
          <div className="relative pb-28 sm:pb-12">
            {/* Process Flow */}
            <div className="bg-accent-500 backdrop-blur-sm p-8 rounded-lg border border-white/20 mb-8">
              <h3 className="text-xl font-bold text-white mb-6 uppercase">
                FREIGHT FORWARDING PROCESS
              </h3>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-secondary-500 font-bold text-sm">1</div>
                  <span className="text-white/90 font-medium">Cargo Collection & Booking</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-secondary-500 font-bold text-sm">2</div>
                  <span className="text-white/90 font-medium">Documentation & Customs</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-secondary-500 font-bold text-sm">3</div>
                  <span className="text-white/90 font-medium">Transportation & Tracking</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-secondary-500 font-bold text-sm">4</div>
                  <span className="text-white/90 font-medium">Final Delivery & Proof</span>
                </div>
              </div>
            </div>

            {/* Floating Statistics - Glowing Bubbles (Orange theme) */}
            <div className="relative">
              <div className="absolute top-0 right-0">
                <div className="w-32 h-32 rounded-full bg-accent-500 backdrop-blur-md border border-accent-500/40 flex flex-col items-center justify-center shadow-[0_10px_40px_rgba(247,136,47,0.35)] ring-4 ring-accent-500/30">
                  <div className="text-3xl font-black text-white drop-shadow">99%</div>
                  <p className="text-xs text-white/80 font-medium mt-1">Cargo Safety</p>
                </div>
              </div>

              <div className="absolute top-28 left-0">
                <div className="w-32 h-32 rounded-full bg-accent-500 backdrop-blur-md border border-accent-500/40 flex flex-col items-center justify-center shadow-[0_10px_40px_rgba(247,136,47,0.35)] ring-4 ring-accent-500/30">
                  <div className="text-3xl font-black text-white drop-shadow">500+</div>
                  <p className="text-xs text-white/80 font-medium mt-1">Global Routes</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Tagline */}

      </div>
    </section>
  );
}
