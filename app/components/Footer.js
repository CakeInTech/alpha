'use client';

import Link from 'next/link';

export default function Footer() {
  const columns = [
    {
      heading: 'ABOUT',
      links: [
        { label: 'About Us', href: '#about' },
        { label: 'Press & Media', href: '#about' },
        { label: 'Careers', href: '#about' },
        { label: 'Services', href: '#services' },
      ],
    },
    {
      heading: 'SITE MAP',
      links: [
        { label: 'New Arrivals', href: '#services' },
        { label: 'Member Offers', href: '#services' },
        { label: 'Best Sellers', href: '#services' },
        { label: 'Seasonal Highlights', href: '#services' },
      ],
    },
    {
      heading: 'OTHERS',
      links: [
        { label: 'Blog', href: '#home' },
        { label: 'Guides', href: '#home' },
        { label: 'Look Book', href: '#home' },
        { label: 'Reviews', href: '#home' },
      ],
    },
    {
      heading: 'SUPPORT',
      links: [
        { label: 'Help Center', href: '#contact' },
        { label: 'Size Guide', href: '#contact' },
        { label: 'Tracking', href: '#contact' },
        { label: 'FAQs', href: '#contact' },
      ],
    },
  ];

  const socials = [
    {
      label: 'Twitter',
      href: '#contact',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.26 4.26 0 001.86-2.35 8.48 8.48 0 01-2.7 1.03 4.24 4.24 0 00-7.22 3.87A12.04 12.04 0 013 4.79a4.24 4.24 0 001.31 5.66 4.2 4.2 0 01-1.92-.53v.05a4.24 4.24 0 003.4 4.16 4.28 4.28 0 01-1.92.07 4.24 4.24 0 003.96 2.94A8.5 8.5 0 012 19.54a12.01 12.01 0 006.5 1.9c7.81 0 12.08-6.48 12.08-12.1 0-.18-.01-.36-.02-.54A8.63 8.63 0 0022.46 6z" />
        </svg>
      ),
    },
    {
      label: 'Facebook',
      href: '#contact',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M22 12a10 10 0 10-11.5 9.9v-7h-2v-3h2v-2.3c0-2 1.2-3.1 3-3.1.9 0 1.8.16 1.8.16v2h-1c-1 0-1.3.62-1.3 1.25V12h2.3l-.37 3h-1.93v7A10 10 0 0022 12z" />
        </svg>
      ),
    },
    {
      label: 'Dribbble',
      href: '#contact',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm6.92 6.62a7.94 7.94 0 01-3.34.23 25.9 25.9 0 00-2.02-3.47 8.03 8.03 0 015.36 3.24zM12 4a8 8 0 015.06 1.86 23.9 23.9 0 012.3 3.32 8.02 8.02 0 01-3.3.32 26.7 26.7 0 00-2.22-3.8A8 8 0 0012 4zM9.84 5.12A25.6 25.6 0 0112 9.2a24.4 24.4 0 01-6.3.81A8.04 8.04 0 019.84 5.12zM4.06 12a7.94 7.94 0 01.12-1.4 27.5 27.5 0 007.71-.98c.17.33.33.66.49 1-3.72 1.13-6.12 3.64-7.36 6.4A7.96 7.96 0 014.06 12zm7.94 7.94a7.95 7.95 0 01-5.6-2.36c1.06-2.48 3.13-4.45 6.14-5.38a22.4 22.4 0 011.77 6.97 8.05 8.05 0 01-2.31.77zm4.56-1.64a24.3 24.3 0 00-1.6-6.24 7.98 7.98 0 004.08-.53 8.03 8.03 0 01-2.48 6.77z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="bg-[#0a0f16] text-white pt-16 pb-10 relative overflow-hidden">
      {/* Background decorative cross */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg className="w-[420px] h-[420px] text-white/5" viewBox="0 0 24 24" fill="none">
          <path d="M12 2V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M22 12L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M19.071 4.929L4.929 19.071" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M4.929 4.929L19.071 19.071" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-white/10 pb-10">
          {columns.map((col) => (
            <div key={col.heading}>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-4 text-white/80">
                {col.heading}
              </h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-white/70 hover:text-white transition-colors text-sm">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column */}
          <div className="lg:col-span-1 md:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-wider mb-4 text-white/80">CONTACT</h4>
            <Link href="#contact" className="inline-flex items-center gap-3 bg-accent-500 hover:bg-accent-600 text-white font-semibold py-3 px-6 rounded-full transition-colors">
              <span>Contact Us</span>
              <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
              </span>
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8">
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <Link key={s.label} href={s.href} className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors" aria-label={s.label}>
                {s.icon}
              </Link>
            ))}
          </div>

          <div className="text-white/60 text-xs">©2025 AlphacInc. All Rights Reserved.</div>

          <div className="flex items-center gap-6 text-white/70 text-sm">
            <Link href="#" className="hover:text-white">Terms & Condition</Link>
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-white">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}


