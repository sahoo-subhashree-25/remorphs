"use client";

import React from "react";

const Footer = () => {
  return (
    <div className="px-2 md:px-6 md:pb-6 bg-white">
      <footer className="relative bg-gradient-to-br from-[#B080FF] to-[#4A189D] rounded-[20px] md:rounded-[40px] p-6 md:p-10 text-white overflow-hidden shadow-[0_20px_50px_rgba(74,24,157,0.2)]">

        {/* Footer background SVG illustration spanning across the bottom */}
        <div className="absolute bottom-0 left-0 right-0 w-full pointer-events-none select-none z-0">
          <img src="/Footer-background.svg" alt="arrow" className="w-full h-auto object-contain" />
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 pb-12">

          {/* Column 1: About Us info */}
          <div className="lg:col-span-5 md:space-y-4 space-y-2 text-left">
            <img src="/Footer-logo.svg" alt="remorphs" className="h-8 md:h-20 w-auto object-contain select-none" />
            <h3 className="text-4xl font-serif italic font-semibold text-white pt-2">
              About Us
            </h3>
            <p className="text-base md:text-2xl leading-[16px] md:leading-[22px]">
              Too many brands blend in because they were built from borrowed ideas. Remorphs exists to end that building identities from your story, your vision, and the space in your market that's entirely yours.
            </p>
            <div className="text-2xl md:text-2xl font-medium font-serif italic text-[#C6FF34] pt-2">
              Stand Apart. By Design.
            </div>
          </div>

          {/* Column 2 & 3: Our Services & Information Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Our Services list */}
            <div className="space-y-4">
              <h3 className="text-[32px] md:text-4xl font-serif italic text-white">Our Services</h3>
              <ul className="md:space-y-3.5 space-y-2 text-base text-white font-medium">
                <li><a href="#services" className="hover:text-[#C6FF34] transition-colors flex items-center gap-3.5">Brand Identity Design <span className="text-2xl md-text-xl">→</span></a></li>
                <li><a href="#services" className="hover:text-[#C6FF34] transition-colors flex items-center gap-3.5">Motion & Content Production <span className="text-2xl md-text-xl">→</span></a></li>
                <li><a href="#services" className="hover:text-[#C6FF34] transition-colors flex items-center gap-3.5">Creative & Marketing Design <span className="text-2xl md-text-xl">→</span></a></li>
                <li><a href="#services" className="hover:text-[#C6FF34] transition-colors flex items-center gap-3.5">Digital Designs <span className="text-2xl md-text-xl">→</span></a></li>
              </ul>


            </div>

            {/* Information list */}
            <div className="md:space-y-4">
              <h3 className="text-[32px] md:text-4xl font-serif italic text-white">Information</h3>
              <ul className="md:space-y-3.5 space-y-2 text-base text-white font-medium">
                <li><a href="#about" className="hover:text-[#C6FF34] transition-colors flex items-center gap-3.5">About Us <span className="text-2xl md-text-xl">→</span></a></li>
                <li><a href="#contact" className="hover:text-[#C6FF34] transition-colors flex items-center gap-3.5">Contact Us <span className="text-2xl md-text-xl">→</span></a></li>
                <li><a href="#portfolio" className="hover:text-[#C6FF34] transition-colors flex items-center gap-3.5">Our Works <span className="text-2xl md-text-xl">→</span></a></li>
                <li><a href="#portfolio" className="hover:text-[#C6FF34] transition-colors flex items-center gap-3.5">Case Study <span className="text-2xl md-text-xl">→</span></a></li>
              </ul>


            </div>

            {/* Spanning Address Row */}
            <div className="md:col-span-2">
              <div className="pt-2 md:flex-wrap flex flex-col md:items-center gap-4 md:gap-8 text-xs md:text-sm font-serif italic text-white">
                {/* Phone pill */}
                <div>
                  <a href="tel:+917893467435" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C6FF34] text-black font-serif font-medium md:text-xl text-base hover:shadow-lg transition-all select-none">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6.62 10.79a15.15 15.15 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.11-.27 11.36 11.36 0 0 0 3.58 1.1 1 1 0 0 1 .89 1V21a1 1 0 0 1-1 1A19 19 0 0 1 3 3a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 .89 11.36 11.36 0 0 0 1.1 3.58 1 1 0 0 1-.27 1.1l-2.21 2.22z" />
                    </svg>
                    <span>+91 78934 67435</span>
                    <span className="font-bold">→</span>
                  </a>
                </div>
                {/* Email pill */}
                <div>
                  <a href="mailto:sales@remorphs.com" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C6FF34] text-black font-serif font-medium md:text-xl text-base hover:shadow-lg transition-all select-none">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                    <span>sales@remorphs.com</span>
                    <span className="font-bold">→</span>
                  </a>
                </div>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=410,+Industrial+Estate,+Macheswer,+Bhubaneswar,+Odisha+-+754210"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 md:mt-2 inline-flex items-center gap-2 text-base md:text-[19px] font-serif font-medium italic text-white hover:text-[#C6FF34] transition-colors group select-none"
              >
                <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                <span>410, Industrial Estate, Macheswer, Bhubaneswar, Odisha - 754210</span>
                <svg className="h-[16px] w-[16px] object-contain transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0" viewBox="0 0 20 18" fill="none">
                  <path d="M11.6049 18C11.6049 17.046 12.3741 15.6214 13.1528 14.4257C14.1539 12.8829 15.3502 11.5367 16.7217 10.5094C17.7501 9.73928 18.9968 9 20 9M20 9C18.9968 9 17.7491 8.26071 16.7217 7.49057C15.3502 6.462 14.1539 5.11586 13.1528 3.57557C12.3741 2.37857 11.6049 0.951428 11.6049 -5.07268e-07M20 9L-3.93402e-07 9" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </a>

            </div>

          </div>

          {/* Column 4: Rightmost stacked social links */}
          <div className="lg:col-span-1 flex lg:flex-col items-center justify-center lg:justify-start lg:items-end gap-5">
            <a href="#" className="h-9 w-9 rounded-lg border border-white/20 flex items-center justify-center text-white hover:bg-white/10 hover:border-white transition-all select-none">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            <a href="#" className="h-9 w-9 rounded-lg border border-white/20 flex items-center justify-center text-white hover:bg-white/10 hover:border-white transition-all select-none">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z" />
              </svg>
            </a>
            <a href="#" className="h-9 w-9 rounded-lg border border-white/20 flex items-center justify-center text-white hover:bg-white/10 hover:border-white transition-all select-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="#" className="h-9 w-9 rounded-lg border border-white/20 flex items-center justify-center text-white hover:bg-white/10 hover:border-white transition-all select-none">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967-.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>

        </div>

        {/* Bottom copyright & policy bar */}
        <div className="relative z-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-medium">
          <span>© 2025-2026 Remorphs. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#C6FF34] italic transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#C6FF34] italic transition-colors">Terms & Conditions</a>
          </div>
        </div>

      </footer>
    </div>
  );
};

export default Footer;

