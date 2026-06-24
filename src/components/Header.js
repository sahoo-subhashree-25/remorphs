"use client";

import { useState, useEffect, useRef } from "react";

const Header = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const timeoutRef = useRef(null);

  const handleMouseEnter = (name) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(name);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#fbfbfd]/90 backdrop-blur-md border-b border-zinc-100 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between relative">
        <div className="flex items-center gap-2">
          <img src="/Header.svg" alt="remorphs" className="h-8 md:h-10 w-auto object-contain" />
        </div>

        <nav className="hidden lg:flex items-center gap-8">
          {/* About Us Nav */}
          <div
            onMouseEnter={() => handleMouseEnter("about")}
            onMouseLeave={handleMouseLeave}
            className="py-2"
          >
            <button className={`flex items-center gap-1.5 text-base select-none cursor-pointer transition-colors ${activeDropdown === "about" ? "text-primary" : "text-secondary hover:text-primary"}`}>
              <span>About Us</span>
              <svg className={`h-3 w-3 stroke-[3] transition-transform duration-300 ${activeDropdown === "about" ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Services Nav */}
          <div
            onMouseEnter={() => handleMouseEnter("services")}
            onMouseLeave={handleMouseLeave}
            className="py-2"
          >
            <button className={`flex items-center gap-1.5 text-base select-none cursor-pointer transition-colors ${activeDropdown === "services" ? "text-primary" : "text-secondary hover:text-primary"}`}>
              <span>Services</span>
              <svg className={`h-3 w-3 stroke-[3] transition-transform duration-300 ${activeDropdown === "services" ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Our Works Nav */}
          <div
            onMouseEnter={() => handleMouseEnter("works")}
            onMouseLeave={handleMouseLeave}
            className="py-2"
          >
            <button className={`flex items-center gap-1.5 text-base select-none cursor-pointer transition-colors ${activeDropdown === "works" ? "text-primary" : "text-secondary hover:text-primary"}`}>
              <span>Our Works</span>
              <svg className={`h-3 w-3 stroke-[3] transition-transform duration-300 ${activeDropdown === "works" ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Case Study Nav */}
          <div
            onMouseEnter={() => handleMouseEnter("case-study")}
            onMouseLeave={handleMouseLeave}
            className="py-2"
          >
            <button className={`flex items-center gap-1.5 text-base select-none cursor-pointer transition-colors ${activeDropdown === "case-study" ? "text-primary" : "text-secondary hover:text-primary"}`}>
              <span>Case Study</span>
              <svg className={`h-3 w-3 stroke-[3] transition-transform duration-300 ${activeDropdown === "case-study" ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="hidden sm:inline-block px-6 py-2.5 rounded-full bg-primary hover:bg-[#4A189D] text-white font-bold text-sm transition-all select-none active:scale-95 shadow-sm text-center"
          >
            Contact Us
          </a>

          {/* Mobile/Tablet Menu Button */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden p-2 text-primary hover:bg-primary/10 rounded-full transition-colors focus:outline-none cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isMobileOpen ? (
              // Cross (X) Icon
              <svg className="w-6 h-6 stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              // Hamburger Icon
              <svg className="w-6 h-6 stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Absolute mega dropdown container for desktop */}
      {activeDropdown && !isMobileOpen && (
        <div
          onMouseEnter={() => handleMouseEnter(activeDropdown)}
          onMouseLeave={handleMouseLeave}
          className="absolute left-1/2 -translate-x-1/2 w-[95vw] max-w-7xl mt-4 bg-[#F8FCDE] rounded-[32px] p-6 md:p-8 text-black shadow-2xl border border-[#C6FF34]/30 z-50 transition-all duration-300 ease-out"
        >
          {activeDropdown === "about" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 bg-[#C6FF34] rounded-[24px] aspect-[4/3] w-full min-h-[200px]" />
              <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <div className="space-y-4">
                  <div>
                    <a href="#about" className="text-xl text-primary hover:opacity-85 transition-opacity flex items-center gap-1.5">
                      About Us <span className="text-3xl">→</span>
                    </a>
                    <p className="text-base text-[#505050] leading-[16px]">
                      AI brings speed. Human intelligence brings refinement, and creative thinking.
                    </p>
                  </div>
                  <div>
                    <a href="#testimonials" className="text-xl text-primary hover:opacity-85 transition-opacity flex items-center gap-1.5">
                      Our Customer <span className="text-3xl">→</span>
                    </a>
                    <p className="text-base text-[#505050] leading-[16px]">
                      AI brings speed. Human intelligence brings refinement, and creative thinking.
                    </p>
                  </div>
                  <div>
                    <a href="#testimonials" className="text-xl text-primary hover:opacity-85 transition-opacity flex items-center gap-1.5">
                      Testimonials <span className="text-3xl">→</span>
                    </a>
                    <p className="text-base text-[#505050] leading-[16px]">
                      AI brings speed. Human intelligence brings refinement, and creative thinking.
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <a href="#about" className="text-xl text-primary hover:opacity-85 transition-opacity flex items-center gap-1.5">
                      Partner with Remorphs <span className="text-3xl">→</span>
                    </a>
                    <p className="text-base text-[#505050] leading-[16px]">
                      AI brings speed. Human intelligence brings refinement, and creative thinking.
                    </p>
                  </div>
                  <div>
                    <a href="#contact" className="text-xl text-primary hover:opacity-85 transition-opacity flex items-center gap-1.5">
                      Contact Us <span className="text-3xl">→</span>
                    </a>
                    <p className="text-base text-[#505050] leading-[16px]">
                      AI brings speed. Human intelligence brings refinement, and creative thinking.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeDropdown === "services" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 bg-[#C6FF34] rounded-[24px] aspect-[4/3] w-full min-h-[200px]" />
              <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <div className="space-y-4">
                  <div>
                    <a href="#services" className="text-xl text-primary hover:opacity-85 transition-opacity flex items-center gap-1.5">
                      Brand Identity Design <span className="text-3xl">→</span>
                    </a>
                    <ul className="mt-1.5 space-y-1 text-base text-[#505050]">
                      <li>Logo Design</li>
                      <li>Color & Typography System</li>
                      <li>Brand Guidebook</li>
                      <li>Real-world Mockups & File Delivery</li>
                    </ul>
                  </div>
                  <div>
                    <a href="#services" className="text-xl text-primary hover:opacity-85 transition-opacity flex items-center gap-1.5">
                      Motion & Content Production <span className="text-3xl">→</span>
                    </a>
                    <ul className="mt-1.5 space-y-1 text-base text-[#505050]">
                      <li>Story-based Motion & Animation Videos</li>
                      <li>Custom AI Ad Videos & Images</li>
                      <li>3D Product Mockups</li>
                    </ul>
                  </div>
                  <div>
                    <a href="#services" className="text-sm font-black text-primary hover:opacity-85 transition-opacity flex items-center gap-1.5 pt-1 block">
                      See All Our Unique Services <span className="text-3xl">→</span>
                    </a>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <a href="#services" className="text-xl text-primary hover:opacity-85 transition-opacity flex items-center gap-1.5">
                      Creative & Marketing Design <span className="text-3xl">→</span>
                    </a>
                    <ul className="mt-1.5 space-y-1 text-base text-[#505050]">
                      <li>Graphic Design (Collaterals, Print, Presentations)</li>
                      <li>Social Media Management & Visual Identity</li>
                      <li>Product Packaging Design</li>
                    </ul>
                  </div>
                  <div>
                    <a href="#services" className="text-xl text-primary hover:opacity-85 transition-opacity flex items-center gap-1.5">
                      Digital Design <span className="text-3xl">→</span>
                    </a>
                    <ul className="mt-1.5 space-y-1 text-base text-[#505050]">
                      <li>UI/UX Design (Apps, Platforms, Dashboards)</li>
                      <li>E-commerce Product Page Design</li>
                      <li>Web UX Design Direction</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeDropdown === "works" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 bg-[#C6FF34] rounded-[24px] aspect-[4/3] w-full min-h-[200px]" />
              <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <div className="space-y-4">
                  <div>
                    <a href="#services" className="text-xl text-primary hover:opacity-85 transition-opacity flex items-center gap-1.5">
                      Brand Identity Design <span className="text-3xl">→</span>
                    </a>
                    <ul className="mt-1.5 space-y-1 text-base text-[#505050]">
                      <li>Logo Design</li>
                      <li>Brand Designs</li>
                      <li>Brand Guidebook</li>
                    </ul>
                  </div>
                  <div>
                    <a href="#services" className="text-xl text-primary hover:opacity-85 transition-opacity flex items-center gap-1.5">
                      Motion & Content Production <span className="text-3xl">→</span>
                    </a>
                    <ul className="mt-1.5 space-y-1 text-base text-[#505050]">
                      <li>Creative Story-Based Animation</li>
                      <li>AI Advertisement Videos</li>
                      <li>3D Product Mockups</li>
                    </ul>
                  </div>
                  <div>
                    <a href="#services" className="text-sm font-black text-primary hover:opacity-85 transition-opacity flex items-center gap-1.5 pt-1 block">
                      See All Our Works <span className="text-3xl">→</span>
                    </a>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <a href="#services" className="text-xl text-primary hover:opacity-85 transition-opacity flex items-center gap-1.5">
                      Creative & Marketing Design <span className="text-3xl">→</span>
                    </a>
                    <ul className="mt-1.5 space-y-1 text-base text-[#505050]">
                      <li>Print Materials (Brochures, Leaflets & Corporate Branding)</li>
                      <li>Social Media Designs & Creative Posters</li>
                      <li>Product Packaging Design</li>
                    </ul>
                  </div>
                  <div>
                    <a href="#services" className="text-xl text-primary hover:opacity-85 transition-opacity flex items-center gap-1.5">
                      Digital Design <span className="text-3xl">→</span>
                    </a>
                    <ul className="mt-1.5 space-y-1 text-base text-[#505050]">
                      <li>UI/UX Design (Apps, Platforms, Dashboards)</li>
                      <li>E-commerce Product Page Design</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeDropdown === "case-study" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left">
                {[1, 2, 3].map((num) => (
                  <div key={num} className="bg-[#F8FCDE] p-4 rounded-[28px] space-y-4 flex flex-col justify-between shadow-sm">
                    <div className="bg-[#C6FF34] rounded-[20px] aspect-[4/3] w-full" />
                    <div className="flex items-center justify-between gap-3 pt-2">
                      <button className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#B080FF] to-[#4A189D] text-white text-2xl hover:shadow-lg transition-all active:scale-95 cursor-pointer shadow-md">
                        <span>Download Now</span>
                        <span className="h-10 w-10 rounded-full bg-white text-primary flex items-center justify-center flex-shrink-0">
                          <img src="/blackarrow.svg" className="md:h-6 md:w-6 w-4 h-4 object-contain rotate-90 brightness-0" alt="arrow" />
                        </span>
                      </button>
                      <button className="h-14 w-14 rounded-full bg-[#C6FF34] flex items-center justify-center text-black border border-black/10 hover:scale-105 transition-all flex-shrink-0 cursor-pointer shadow-sm">
                        <svg className="md:w-8 md:h-8 w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <a href="#case-studies" className="text-2xl text-primary inline-flex items-center gap-1.5">
                  Read & Download All Our Case studies <span className="text-3xl">→</span>
                </a>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Mobile/Tablet Drawer Menu */}
      {isMobileOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#F8FCDE] border-b border-[#C6FF34]/30 shadow-2xl z-40 overflow-y-auto max-h-[85vh] transition-all duration-300 ease-in-out">
          <div className="p-6 space-y-4">
            {/* About Us Menu Item */}
            <div className="border-b border-[#C6FF34]/20 pb-3">
              <button
                onClick={() => setActiveDropdown(activeDropdown === "about" ? null : "about")}
                className="w-full flex items-center justify-between py-2 text-left text-lg font-bold text-secondary hover:text-primary transition-colors cursor-pointer focus:outline-none"
              >
                <span className={activeDropdown === "about" ? "text-primary" : ""}>About Us</span>
                <svg className={`h-5 w-5 text-primary stroke-[2.5] transition-transform duration-300 ${activeDropdown === "about" ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {activeDropdown === "about" && (
                <div className="mt-2 pl-2 space-y-3 animate-slide-from-left">
                  {[
                    { label: "About Us", desc: "AI brings speed. Human refinement.", href: "#about" },
                    { label: "Our Customer", desc: "AI brings speed. Human refinement.", href: "#testimonials" },
                    { label: "Testimonials", desc: "AI brings speed. Human refinement.", href: "#testimonials" },
                    { label: "Partner with Remorphs", desc: "AI brings speed. Human refinement.", href: "#about" },
                    { label: "Contact Us", desc: "AI brings speed. Human refinement.", href: "#contact" }
                  ].map((item, index) => (
                    <a
                      key={index}
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="block p-3 rounded-2xl bg-white/50 border border-[#C6FF34]/10 hover:border-[#7E3BED]/20 hover:bg-primary/5 transition-all"
                    >
                      <div className="text-sm font-bold text-primary flex items-center gap-1">
                        {item.label} <span>→</span>
                      </div>
                      <p className="text-[10px] text-secondary mt-0.5 font-medium">{item.desc}</p>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Services Menu Item */}
            <div className="border-b border-[#C6FF34]/20 pb-3">
              <button
                onClick={() => setActiveDropdown(activeDropdown === "services" ? null : "services")}
                className="w-full flex items-center justify-between py-2 text-left text-lg font-bold text-secondary hover:text-primary transition-colors cursor-pointer focus:outline-none"
              >
                <span className={activeDropdown === "services" ? "text-primary" : ""}>Services</span>
                <svg className={`h-5 w-5 text-primary stroke-[2.5] transition-transform duration-300 ${activeDropdown === "services" ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {activeDropdown === "services" && (
                <div className="mt-2 pl-2 space-y-3 animate-slide-from-left">
                  {[
                    {
                      label: "Brand Identity Design",
                      items: ["Logo Design", "Color & Typography", "Brand Guidebook"]
                    },
                    {
                      label: "Motion & Content Production",
                      items: ["Motion & Animation Videos", "Custom AI Ad Content", "3D Product Mockups"]
                    },
                    {
                      label: "Creative & Marketing Design",
                      items: ["Graphic Design (Print)", "Social Media Management", "Product Packaging Design"]
                    },
                    {
                      label: "Digital Design",
                      items: ["UI/UX Design", "E-commerce Product Pages", "Web UX Design Direction"]
                    }
                  ].map((service, index) => (
                    <div key={index} className="p-3 rounded-2xl bg-white/50 border border-[#C6FF34]/10">
                      <div className="text-sm font-bold text-primary">{service.label}</div>
                      <ul className="mt-1 pl-2 list-disc list-inside text-[11px] text-secondary space-y-0.5 font-medium">
                        {service.items.map((it, i) => <li key={i}>{it}</li>)}
                      </ul>
                    </div>
                  ))}
                  <a
                    href="#services"
                    onClick={() => setIsMobileOpen(false)}
                    className="block text-xs font-bold text-primary pt-1 text-center hover:underline"
                  >
                    See All Our Unique Services →
                  </a>
                </div>
              )}
            </div>

            {/* Our Works Menu Item */}
            <div className="border-b border-[#C6FF34]/20 pb-3">
              <button
                onClick={() => setActiveDropdown(activeDropdown === "works" ? null : "works")}
                className="w-full flex items-center justify-between py-2 text-left text-lg font-bold text-secondary hover:text-primary transition-colors cursor-pointer focus:outline-none"
              >
                <span className={activeDropdown === "works" ? "text-primary" : ""}>Our Works</span>
                <svg className={`h-5 w-5 text-primary stroke-[2.5] transition-transform duration-300 ${activeDropdown === "works" ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {activeDropdown === "works" && (
                <div className="mt-2 pl-2 space-y-3 animate-slide-from-left">
                  {[
                    {
                      label: "Brand Identity Design",
                      items: ["Logo Design", "Brand Designs", "Brand Guidebook"]
                    },
                    {
                      label: "Motion & Content Production",
                      items: ["Creative Animation", "AI Advertisement Videos", "3D Product Mockups"]
                    },
                    {
                      label: "Creative & Marketing Design",
                      items: ["Print Materials", "Social Media Designs", "Product Packaging Design"]
                    },
                    {
                      label: "Digital Design",
                      items: ["UI/UX Design", "E-commerce Product Pages"]
                    }
                  ].map((work, index) => (
                    <div key={index} className="p-3 rounded-2xl bg-white/50 border border-[#C6FF34]/10">
                      <div className="text-sm font-bold text-primary">{work.label}</div>
                      <ul className="mt-1 pl-2 list-disc list-inside text-[11px] text-secondary space-y-0.5 font-medium">
                        {work.items.map((it, i) => <li key={i}>{it}</li>)}
                      </ul>
                    </div>
                  ))}
                  <a
                    href="#services"
                    onClick={() => setIsMobileOpen(false)}
                    className="block text-xs font-bold text-primary pt-1 text-center hover:underline"
                  >
                    See All Our Works →
                  </a>
                </div>
              )}
            </div>

            {/* Case Study Menu Item */}
            <div className="pb-2">
              <button
                onClick={() => setActiveDropdown(activeDropdown === "case-study" ? null : "case-study")}
                className="w-full flex items-center justify-between py-2 text-left text-lg font-bold text-secondary hover:text-primary transition-colors cursor-pointer focus:outline-none"
              >
                <span className={activeDropdown === "case-study" ? "text-primary" : ""}>Case Study</span>
                <svg className={`h-5 w-5 text-primary stroke-[2.5] transition-transform duration-300 ${activeDropdown === "case-study" ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {activeDropdown === "case-study" && (
                <div className="mt-2 pl-2 space-y-4 animate-slide-from-left">
                  <div className="flex overflow-x-auto gap-4 pb-3 pt-1 no-scrollbar scroll-smooth">
                    {[1, 2, 3].map((num) => (
                      <div
                        key={num}
                        className="bg-[#FCFFE6] p-4 rounded-[24px] border border-[#C6FF34]/30 space-y-3 flex flex-col justify-between shadow-sm min-w-[240px] max-w-[240px]"
                      >
                        <div className="bg-[#C6FF34] rounded-[16px] aspect-[4/3] w-full" />
                        <div className="flex items-center justify-between gap-2 pt-1">
                          <button className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-gradient-to-r from-[#B080FF] to-[#4A189D] text-white font-extrabold text-[10px] hover:shadow-lg transition-all active:scale-95 cursor-pointer shadow-md">
                            <span>Download Now</span>
                            <span className="h-3.5 w-3.5 rounded-full bg-white text-primary flex items-center justify-center text-[9px] flex-shrink-0">
                              →
                            </span>
                          </button>
                          <button className="h-7 w-7 rounded-full bg-[#C6FF34] flex items-center justify-center text-black border border-black/10 hover:scale-105 transition-all flex-shrink-0 cursor-pointer shadow-sm">
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="text-center">
                    <a
                      href="#case-studies"
                      onClick={() => setIsMobileOpen(false)}
                      className="text-sm font-bold text-primary hover:underline inline-flex items-center gap-1.5"
                    >
                      Read & Download All Our Case studies →
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Contact Us Button */}
            <div className="pt-4 border-t border-[#C6FF34]/20 flex justify-center">
              <a
                href="#contact"
                onClick={() => setIsMobileOpen(false)}
                className="w-full max-w-[280px] px-6 py-3 rounded-full bg-primary text-white font-bold text-sm text-center shadow-md active:scale-95 transition-all block"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
