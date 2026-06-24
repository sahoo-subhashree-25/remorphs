"use client";

import { useState, useEffect, useRef } from "react";
import Button from "./Button";

const heroTextParts = [
  { text: "Every Brand Has a ", className: "font-sans font-normal" },
  { text: "Story.", className: "text-primary font-serif font-semibold" },
  { text: "\n", className: "", isNewline: true },
  { text: "We Make It ", className: "font-sans font-normal" },
  { text: "Visible.", className: "text-primary font-serif font-semibold" }
];

const heroChars = [];
heroTextParts.forEach((part) => {
  if (part.isNewline) {
    heroChars.push({ char: "\n", className: "", isNewline: true });
  } else {
    for (let i = 0; i < part.text.length; i++) {
      heroChars.push({ char: part.text[i], className: part.className });
    }
  }
});

export default function HomePage() {
  // --- States ---

  // 1. Typing Animation
  const [typedText, setTypedText] = useState("");
  const fullText = "The Future of Design 🎉";

  // 2. Scroll Trigger & Progress Bar States
  const [animatedProgress, setAnimatedProgress] = useState(false);
  const [progressLeft, setProgressLeft] = useState(0);
  const [progressRight, setProgressRight] = useState(0);
  const progressSectionRef = useRef(null);

  // 3. Staggered Left-Right Bullets
  const [visibleBullets, setVisibleBullets] = useState(0);

  // Hero section typing effect state
  const [visibleHeroCharsCount, setVisibleHeroCharsCount] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  // States for Motto / Works Section
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState("All Work");

  // 4.1 Required Services Selection state
  const [selectedServices, setSelectedServices] = useState(["Brand Identity Design"]);
  const handleServiceToggle = (service) => {
    if (selectedServices.includes(service)) {
      setSelectedServices(selectedServices.filter((s) => s !== service));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  // 5. Testimonials Carousel
  const carouselRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const testimonials = [
    {
      text: "Working with Remorphs was the first time a design agency actually listened before starting. The brand guidebook keeps everyone our team, vendors, agencies on the same page.",
      author: "Sumit Borana",
      role: "Founder & CEO, Dasher",
      stars: 5,
      isGreen: true
    },
    {
      text: "Working with Remorphs was the first time a design agency actually listened before starting. The brand guidebook keeps everyone our team, vendors, agencies on the same page.",
      author: "Sumit Borana",
      role: "Founder & CEO, Dasher",
      stars: 5,
      isGreen: false
    },
    {
      text: "Working with Remorphs was the first time a design agency actually listened before starting. The brand guidebook keeps everyone our team, vendors, agencies on the same page.",
      author: "Sumit Borana",
      role: "Founder & CEO, Dasher",
      stars: 5,
      isGreen: true
    },
    {
      text: "Working with Remorphs was the first time a design agency actually listened before starting. The brand guidebook keeps everyone our team, vendors, agencies on the same page.",
      author: "Sumit Borana",
      role: "Founder & CEO, Dasher",
      stars: 5,
      isGreen: false
    },
    {
      text: "Working with Remorphs was the first time a design agency actually listened before starting. The brand guidebook keeps everyone our team, vendors, agencies on the same page.",
      author: "Sumit Borana",
      role: "Founder & CEO, Dasher",
      stars: 5,
      isGreen: true
    },
    {
      text: "Working with Remorphs was the first time a design agency actually listened before starting. The brand guidebook keeps everyone our team, vendors, agencies on the same page.",
      author: "Sumit Borana",
      role: "Founder & CEO, Dasher",
      stars: 5,
      isGreen: false
    }
  ];

  // 6. Common Problems & Solutions Tabs
  const [activeTab, setActiveTab] = useState(0);
  const [prevTab, setPrevTab] = useState(0);
  const [slideDirection, setSlideDirection] = useState("right");

  const faqTabs = [
    {
      title: "If AI can generate designs in seconds Why we hire a human agency?",
      type: "A",
      problemTitle: "The Exact Problem?",
      problemText1: "Yes – AI can generate designs fast. But fast doesn't mean consistent, and consistent is what builds a brand.",
      problemText2: "When everyone uses AI, every brand starts looking the same – killing uniqueness, premium positioning, and customer trust.",
      solutionTitle: "What We Do Different?",
      solutionText: "We use Human+AI – humans think the concept and story, AI helps visualize it fast. Every output is professionally refined.",
      bannerText: "AI-generated designs need a human touch to earn customer trust.",
      footerText: "See this in action with real examples and discuss more with our expert.",
      buttonText: "Book a FREE 30min call"
    },
    {
      title: "Why does my brand look exactly like my competitors?",
      type: "A",
      problemTitle: "The Exact Problem?",
      problemText1: "Most design agencies use standard UI kits and templates. When templates dictate your style, you merge into the noise.",
      problemText2: "Your competitors look like you, and you look like them – killing individuality and brand authority in a crowded market.",
      solutionTitle: "What We Do Different?",
      solutionText: "We design custom vector libraries and bespoke layouts from scratch. No templates, no shortcuts. Only tailormade digital craft.",
      bannerText: "A carbon-copy brand is a silent killer of conversion. Dare to stand out.",
      footerText: "See how we build custom brand assets that competitors can't copy.",
      buttonText: "Book a FREE 30min call"
    },
    {
      title: "How to make a logo unique?",
      type: "A",
      problemTitle: "The Exact Problem?",
      problemText1: "A logo isn't just an icon; it's a visual hook. Standard logos are generic, overly complex, or generated by tools that lack concept.",
      problemText2: "Without a conceptual foundation, a logo fails to speak to the audience, adapt to different screens, or scale gracefully.",
      solutionTitle: "What We Do Different?",
      solutionText: "We sketch custom symbolics, matching typography, and test scaling at multiple resolutions so the logo remains clear from favicon to billboard.",
      bannerText: "Your logo is the front door of your brand. Make it unforgettable.",
      footerText: "See our vector logo creation process and download our guidelines.",
      buttonText: "Book a FREE 30min call"
    },
    {
      title: "Why is my website bounce rate so high?",
      type: "B",
      problemTitle: "The Exact Problem?",
      problemText1: "Slow loading speeds, overwhelming clutter, and lack of visual feedback make visitors leave in seconds.",
      problemText2: "If users don't understand your value proposition immediately, they will bounce to a competitor with a better user experience.",
      solutionTitle: "What We Do Different?",
      solutionText: "We optimize asset pipelines for ultra-fast load times and craft clear, interactive user journeys that guide visitors step-by-step.",
      listTitle: "Our Performance Metrics Include:",
      listItems: [
        "Sub-second load times on modern mobile devices",
        "Clear visual hierarchy and call-to-actions",
        "Interactive micro-animations that engage visitors",
        "SEO-optimized semantic HTML structures"
      ],
      bannerText: "Every microsecond of delay costs conversion. Speed is your silent salesman.",
      buttonText: "Optimize My Bounce Rate"
    },
    {
      title: "How to keep brand consistent across social media and print?",
      type: "B",
      problemTitle: "The Exact Problem?",
      problemText1: "Your brand was never built with a system. There is no brand guide book to guide your designers to design in a system.",
      problemText2: "Every new designer makes their own interpretation of your brand. Built without a brand system, your identity looks different everywhere – inconsistent brands appear unprofessional and become forgettable.",
      solutionTitle: "What We Do Different?",
      solutionText: "We deliver a complete Brand Guidebook – every color code, font rule, and usage standard so your brand looks identical everywhere.",
      listTitle: "What a Brand Guide Book Includes?",
      listItems: [
        "Brand Assets & Logo Rules",
        "Typographic System & Font Rules",
        "Social Layout Standards",
        "Print Material Guidelines"
      ],
      bannerText: "Inconsistency doesn't just look only unprofessional, it makes your brand invisible.",
      buttonText: "Build a brand that stays consistent everywhere"
    },
    {
      title: "Why do my social media video ads get skipped?",
      type: "B",
      problemTitle: "The Exact Problem?",
      problemText1: "Because they look and feel like ads. Audiences skip content that feels like it's selling to them.",
      problemText2: "What stops the scroll is content that feels native and earns attention in the first two seconds, not standard marketing copy.",
      solutionTitle: "What We Do Different?",
      solutionText: "We build story-first Ad content around your audience's behavior, platform specific, brand native, and designed to earn attention before the skip button appears.",
      listTitle: "Different Approach For Different Platform",
      listItems: [
        "For Instagram / What a Brand Guide Book includes?",
        "For Instagram / What a Brand Guide Book includes?",
        "For Instagram / What a Brand Guide Book includes?"
      ],
      bannerText: "You have 2 seconds before they skip. We think right hook for that.",
      buttonText: "Let's make your Ads worth watching"
    }
  ];

  const handleTabClick = (idx) => {
    if (idx === activeTab) return;
    const direction = idx > activeTab ? "right" : "left";
    setPrevTab(activeTab);
    setActiveTab(idx);
    setSlideDirection(direction);
  };

  // --- Effects ---

  // Typing effect on mount
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, index + 1));
      index++;
      if (index >= fullText.length) {
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  // Hero section character-by-character typing effect
  useEffect(() => {
    let current = 0;
    let timeoutId = null;
    const interval = setInterval(() => {
      current++;
      setVisibleHeroCharsCount(current);
      if (current >= heroChars.length) {
        clearInterval(interval);
        timeoutId = setTimeout(() => {
          setShowCursor(false);
        }, 1200);
      }
    }, 35); // Smooth 35ms per character typing speed (like ChatGPT)
    return () => {
      clearInterval(interval);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  // Intersection Observer for scroll triggers
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimatedProgress(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (progressSectionRef.current) {
      observer.observe(progressSectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  // Progress counter and Staggered bullet trigger
  useEffect(() => {
    if (animatedProgress) {
      // Circle 1 (70% in 20s)
      let leftVal = 0;
      const leftInterval = setInterval(() => {
        leftVal += 1;
        setProgressLeft(leftVal);
        if (leftVal >= 70) clearInterval(leftInterval);
      }, 286);

      // Circle 2 (30% in 20s)
      let rightVal = 0;
      const rightInterval = setInterval(() => {
        rightVal += 1;
        setProgressRight(rightVal);
        if (rightVal >= 30) clearInterval(rightInterval);
      }, 667);

      // Bullets (1 to 8)
      let bulletIdx = 0;
      const bulletInterval = setInterval(() => {
        bulletIdx += 1;
        setVisibleBullets(bulletIdx);
        if (bulletIdx >= 8) clearInterval(bulletInterval);
      }, 300);

      return () => {
        clearInterval(leftInterval);
        clearInterval(rightInterval);
        clearInterval(bulletInterval);
      };
    }
  }, [animatedProgress]);

  // Infinite scroll loop initialization
  const loopScrollInitialized = useRef(false);
  const scrollTimeoutRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (carouselRef.current) {
        const container = carouselRef.current;
        const singleBlockWidth = container.scrollWidth / 3;
        container.scrollLeft = singleBlockWidth;
      }
    }, 150);
    return () => {
      clearTimeout(timer);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  // Testimonials Auto-scroll (Pauses on Hover & Loops)
  useEffect(() => {
    if (isHovered) return;
    const autoScroll = setInterval(() => {
      if (carouselRef.current) {
        const container = carouselRef.current;
        const singleBlockWidth = container.scrollWidth / 3;

        // Wrap instantly before animating to prevent limit collision
        if (container.scrollLeft >= singleBlockWidth * 2 - 100) {
          container.scrollLeft = container.scrollLeft - singleBlockWidth;
        } else if (container.scrollLeft <= 100) {
          container.scrollLeft = container.scrollLeft + singleBlockWidth;
        }

        const firstCard = container.querySelector(".testimonial-card");
        const cardWidth = firstCard ? firstCard.clientWidth : 450;
        const gap = 32;
        container.scrollBy({ left: cardWidth + gap, behavior: "smooth" });
      }
    }, 3000);
    return () => clearInterval(autoScroll);
  }, [isHovered]);

  const handleCarouselScroll = (direction) => {
    if (carouselRef.current) {
      const container = carouselRef.current;
      const singleBlockWidth = container.scrollWidth / 3;

      // Wrap instantly before animating to prevent limit collision
      if (container.scrollLeft >= singleBlockWidth * 2 - 100) {
        container.scrollLeft = container.scrollLeft - singleBlockWidth;
      } else if (container.scrollLeft <= 100) {
        container.scrollLeft = container.scrollLeft + singleBlockWidth;
      }

      const firstCard = container.querySelector(".testimonial-card");
      const cardWidth = firstCard ? firstCard.clientWidth : 450;
      const gap = 32;
      const scrollAmt = direction === "left" ? -(cardWidth + gap) : (cardWidth + gap);
      container.scrollBy({ left: scrollAmt, behavior: "smooth" });
    }
  };

  const handleCarouselScrollEvent = () => {
    if (!carouselRef.current) return;

    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    scrollTimeoutRef.current = setTimeout(() => {
      const container = carouselRef.current;
      if (!container) return;
      const singleBlockWidth = container.scrollWidth / 3;

      // Wrap if scroll drifted too far out of the middle section
      if (container.scrollLeft >= singleBlockWidth * 2 - 50) {
        container.scrollLeft = container.scrollLeft - singleBlockWidth;
      } else if (container.scrollLeft <= 50) {
        container.scrollLeft = container.scrollLeft + singleBlockWidth;
      }
    }, 150);
  };

  return (
    <div className="flex-1">
      {/* 2. Top Hero Banner Container */}
      <div className="relative">
        <section className="relative bg-gradient-to-b from-[#E6FFA6]/10 via-white to-transparent pt-32 pb-44 px-6 overflow-hidden min-h-[600px] flex items-center">
          {/* Decorative Circle Backgrounds from public folder */}
          <img src="/Left Circle.svg" alt="arrow" className="absolute left-0 top-[-35%] w-[250px] md:w-[350px] h-auto pointer-events-none select-none z-0" />
          <img src="/Right Circle.svg" alt="arrow" className="absolute right-0 top-[-20%] w-[250px] md:w-[350px] h-auto pointer-events-none select-none z-0" />

          <div className="max-w-5xl mx-auto text-center relative z-10">
            <h1 className="text-4xl md:text-[64px] tracking-tight text-[#00000] mb-6 leading-tight min-h-[2.4em]">
              {heroChars.slice(0, visibleHeroCharsCount).map((item, idx) => {
                if (item.isNewline) {
                  return <br key={idx} />;
                }
                if (item.char === " ") {
                  return <span key={idx} className="inline font-sans"> </span>;
                }
                return (
                  <span key={idx} className={`${item.className} inline-block animate-char-in`}>
                    {item.char}
                  </span>
                );
              })}
              {showCursor && (
                <span className="inline-block w-[4px] md:w-[6px] h-[0.75em] bg-[#7E3BED] ml-1 md:ml-1.5 align-middle animate-pulse-fast" />
              )}
            </h1>
            <p className="text-[24px] text-secondary max-w-4xl mx-auto mb-10 leading-[22px]">
              Remorphs creates design identities that speak your brand's language visually, distinctly, and without a single
            </p>
            <div className="flex flex-wrap md:flex-row justify-center gap-4">
              <Button variant="yellowGrad">See Our Process</Button>
              <Button variant="purpleGrad">Make Your Brand Visible</Button>
            </div>
          </div>
        </section>

        {/* Lower Gradient - placed outside overflow-hidden to float down seamlessly */}
        {/* <img src="/Lower Gradient.svg" alt="arrow" className="absolute bottom-0 left-0 w-full pointer-events-none select-none z-10" /> */}
      </div>

      {/* Brands Section */}
      <section className="py-20 px-6 bg-white relative z-10 text-center">
        <h2 className="text-2xl md:text-3xl lg:text-[40px] font-black text-secondary mb-12 tracking-tight">
          Brands We've Rebuilt from the Inside Out
        </h2>
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {[
            { name: "dasher", file: "dasher.png" },
            { name: "nutramate", file: "nutra.png" },
            { name: "auraika", file: "auraika.png" },
            { name: "foam.ai", file: "foam.png" },
            { name: "itafe", file: "itafe.png" },
            { name: "vyomnex", file: "xvtomnex.png" }
          ].map((brand, idx) => (
            <div key={idx} className="flex items-center justify-center h-12 w-32 md:w-40 hover:scale-105 transition-transform duration-300">
              <img
                src={`/${brand.file}`}
                alt={brand.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 3. Hero Section 2 (The Future of Design) */}
      <section ref={progressSectionRef} className="relative py-10 px-6 max-w-7xl mx-auto border-t border-zinc-100 overflow-hidden">
        {/* Cursive serif "Design" background watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-0 opacity-80 w-full md:w-[110%] lg:w-full flex items-center justify-center">
          <img src="/design-bg.svg" alt="arrow" className="w-full h-auto object-contain" />
        </div>

        {/* Section Header */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-sm md:text-base uppercase tracking-widest text-secondary">THE FUTURE OF DESIGN</span>
            <h2 className="text-[24px] md:text-4xl text-primary leading-tight tracking-tight">
              The Future of Design Is <br /> Already Here <span className="text-primary font-semibold font-serif italic">Human Led+AI Powered</span>
            </h2>
          </div>
          <div className="lg:col-span-5 text-base md:text-[24px] font-sans text-secondary leading-[22px] md:leading-[27px] lg:pb-2">
            AI brings speed. Human intelligence brings refinement, and creative thinking. At Remorphs, we use both, so every deliverable is faster, sharper, and more original.
          </div>
        </div>

        {/* Desktop and Tablet Screen Design (Show on medium/large screens) */}
        <div className="hidden md:grid grid-cols-12 gap-0 items-center mt-12 relative z-10">
          {/* Left Column (70% Progress & Left Bullets) */}
          <div className="col-span-4 flex flex-col items-end space-y-10 z-20 md:translate-x-12 lg:translate-x-20">
            {/* 70% Circular Progress */}
            <div className="relative w-[220px] h-[220px] sm:w-[240px] sm:h-[240px] md:w-[260px] md:h-[260px] lg:w-[242px] lg:h-[280px] flex items-center justify-center">
              <svg className="w-full h-full transform rotate-[75deg]" viewBox="0 0 200 200">
                <defs>
                  <linearGradient id="purpleGradLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#B080FF" />
                    <stop offset="100%" stopColor="#4A189D" />
                  </linearGradient>
                </defs>
                <circle cx="100" cy="100" r="90" stroke="#F5F3FF" strokeWidth="25" fill="transparent" />
                <circle cx="100" cy="100" r="90" stroke="url(#purpleGradLeft)" strokeWidth="18" fill="transparent"
                  strokeDasharray={565.5}
                  strokeDashoffset={565.5 - (565.5 * progressLeft) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-300 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                <span className="text-4xl md:text-5xl font-serif font-bold italic bg-gradient-to-br from-[#B080FF] to-[#4A189D] bg-clip-text text-transparent">{progressLeft}%</span>
                <span className="italic text-[12px] md:text-[14px] lg:text-[16px] leading-[100%] text-[#4D4D4D] mt-2 px-2">
                  of the final output - refined, intentional, and professionally delivered.
                </span>
              </div>
            </div>

            {/* Left Bullets */}
            <div className="flex flex-col gap-4 w-full items-end">
              {[
                { id: 1, text: "Creative direction, strategy, and brand thinking", icon: "lightbulb", translateClass: "lg:translate-x-6" },
                { id: 3, text: "Refining, editing, and elevating every raw output", icon: "pen", translateClass: "lg:translate-x-0" },
                { id: 5, text: "Thinking in concepts — not just prompts", icon: "brain", translateClass: "lg:translate-x-12" },
                { id: 7, text: "Guiding AI toward outputs that actually serve the brand", icon: "ai", translateClass: "lg:translate-x-2" }
              ].map((bullet) => {
                const isVisible = visibleBullets >= bullet.id;
                return (
                  <div
                    key={bullet.id}
                    className={`w-full flex justify-end transition-all duration-700 ease-out ${isVisible
                      ? "opacity-100 translate-x-0 scale-100"
                      : "opacity-0 -translate-x-12 scale-95 pointer-events-none"
                      }`}
                  >
                    <div className={`${bullet.translateClass} w-[95%] max-w-sm px-3 py-3.5 bg-white/60 backdrop-blur-md border border-[#4D4D4D]/70 rounded-full flex items-center gap-3.5 shadow-md`}>
                      <div className="h-9 w-9 rounded-full bg-[#C6FF34] flex items-center justify-center flex-shrink-0 shadow-sm text-white">
                        {bullet.icon === "lightbulb" && (
                          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                        )}
                        {bullet.icon === "pen" && (
                          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                          </svg>
                        )}
                        {bullet.icon === "brain" && (
                          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548-.547" />
                          </svg>
                        )}
                        {bullet.icon === "ai" && (
                          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                          </svg>
                        )}
                      </div>
                      <span className="font-semibold text-xs md:text-sm text-[#4D4D4D] leading-tight pr-2">{bullet.text}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Center Column (Main Character Image) */}
          <div className="col-span-4 flex justify-center relative">
            <img src="/Main Image.png" alt="Remorphs Human and AI union" className="w-full max-w-sm h-auto object-contain z-10" />
          </div>

          {/* Right Column (30% Progress & Right Bullets) */}
          <div className="col-span-4 flex flex-col items-start space-y-10 z-20 md:-translate-x-12 lg:-translate-x-20">
            {/* 30% Circular Progress */}
            <div className="relative w-[220px] h-[220px] sm:w-[240px] sm:h-[240px] md:w-[260px] md:h-[260px] lg:w-[242px] lg:h-[280px] flex items-center justify-center">
              <svg className="w-full h-full transform rotate-[75deg]" viewBox="0 0 200 200">
                <defs>
                  <linearGradient id="purpleGradRight" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#B080FF" />
                    <stop offset="100%" stopColor="#4A189D" />
                  </linearGradient>
                </defs>
                <circle cx="100" cy="100" r="90" stroke="#F5F3FF" strokeWidth="25" fill="transparent" />
                <circle cx="100" cy="100" r="90" stroke="url(#purpleGradRight)" strokeWidth="18" fill="transparent"
                  strokeDasharray={565.5}
                  strokeDashoffset={565.5 - (565.5 * progressRight) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-300 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                <span className="text-4xl md:text-5xl font-serif font-bold italic bg-gradient-to-br from-[#B080FF] to-[#4A189D] bg-clip-text text-transparent">{progressRight}%</span>
                <span className="italic text-[12px] md:text-[14px] lg:text-[16px] leading-[100%] text-[#4D4D4D] mt-2 px-2">
                  of the raw output - fast, wide, and full of possibility.
                </span>
              </div>
            </div>

            {/* Right Bullets */}
            <div className="flex flex-col gap-4 w-full items-start">
              {[
                { id: 2, text: "Rapid concept generation and exploration", icon: "lightning", translateClass: "lg:-translate-x-6" },
                { id: 4, text: "Mass production at a fraction of the time", icon: "clock", translateClass: "lg:-translate-x-0" },
                { id: 6, text: "High-quality visual outputs without heavy production costs", icon: "dollar", translateClass: "lg:-translate-x-12" },
                { id: 8, text: "Complex concept art executed at speed", icon: "palette", translateClass: "lg:-translate-x-2" }
              ].map((bullet) => {
                const isVisible = visibleBullets >= bullet.id;
                return (
                  <div
                    key={bullet.id}
                    className={`w-full flex justify-start transition-all duration-700 ease-out ${isVisible
                      ? "opacity-100 translate-x-0 scale-100"
                      : "opacity-0 translate-x-12 scale-95 pointer-events-none"
                      }`}
                  >
                    <div className={`${bullet.translateClass} w-[95%] max-w-sm px-3 py-3.5 bg-white/60 backdrop-blur-md border border-[#4D4D4D]/70 rounded-full flex items-center justify-between gap-3.5 shadow-md font-serif italic`}>
                      <span className="font-semibold text-xs md:text-sm text-[#4D4D4D] leading-tight">{bullet.text}</span>
                      <div className="h-9 w-9 rounded-full bg-[#C6FF34] flex items-center justify-center flex-shrink-0 shadow-sm text-white">
                        {bullet.icon === "lightning" && (
                          <svg className="h-4.5 w-4.5 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        )}
                        {bullet.icon === "clock" && (
                          <svg className="h-4.5 w-4.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        )}
                        {bullet.icon === "dollar" && (
                          <svg className="h-4.5 w-4.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        )}
                        {bullet.icon === "palette" && (
                          <svg className="h-4.5 w-4.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                          </svg>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Small Screen Layout (Show on mobile screens) */}
        <div className="block md:hidden relative z-10 mt-8 space-y-12">
          {/* AI Section */}
          <div className="flex flex-col items-center space-y-6">
            {/* Row container for Heading and Circle */}
            <div className="flex flex-row items-center justify-between w-full gap-2 px-2">
              <h3 className="text-2xl xs:text-3xl bg-gradient-to-r from-[#B080FF] to-[#4A189D] bg-clip-text text-transparent font-serif italic text-left flex-1 leading-tight">
                What AI <br />Does During <br />a Design <br />Process?
              </h3>

              {/* 30% Circular Progress */}
              <div className="relative w-[140px] h-[140px] xs:w-[160px] xs:h-[160px] flex-shrink-0 flex items-center justify-center">
                <svg className="w-full h-full transform rotate-[75deg]" viewBox="0 0 200 200">
                  <defs>
                    <linearGradient id="purpleGradRightMobile" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#B080FF" />
                      <stop offset="100%" stopColor="#4A189D" />
                    </linearGradient>
                  </defs>
                  <circle cx="100" cy="100" r="90" stroke="#F5F3FF" strokeWidth="25" fill="transparent" />
                  <circle cx="100" cy="100" r="90" stroke="url(#purpleGradRightMobile)" strokeWidth="18" fill="transparent"
                    strokeDasharray={565.5}
                    strokeDashoffset={565.5 - (565.5 * progressRight) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-300 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                  <span className="text-2xl font-serif font-bold italic bg-gradient-to-br from-[#B080FF] to-[#4A189D] bg-clip-text text-transparent">{progressRight}%</span>
                  <span className="italic text-[8px] xs:text-[9px] leading-tight text-[#4D4D4D] mt-1 px-1">
                    of the raw output - fast, wide, and full of possibility.
                  </span>
                </div>
              </div>
            </div>

            {/* AI Bullets */}
            <div className="flex flex-col gap-4 w-full md:px-2">
              {[
                { id: 2, text: "Rapid concept generation and exploration", icon: "lightning" },
                { id: 4, text: "Mass production at a fraction of the time", icon: "clock" },
                { id: 6, text: "High-quality visual outputs without heavy production costs", icon: "dollar" },
                { id: 8, text: "Complex concept art executed at speed", icon: "palette" }
              ].map((bullet) => {
                const isVisible = visibleBullets >= bullet.id;
                return (
                  <div
                    key={bullet.id}
                    className={`w-full transition-all duration-700 ease-out ${isVisible
                      ? "opacity-100 translate-x-0 scale-100"
                      : "opacity-0 translate-y-4 scale-95 pointer-events-none"
                      }`}
                  >
                    <div className="w-full px-3 py-3.5 bg-white/60 backdrop-blur-md border border-[#4D4D4D]/70 rounded-full flex items-center gap-3.5 shadow-md">
                      <div className="h-9 w-9 rounded-full bg-[#C6FF34] flex items-center justify-center flex-shrink-0 shadow-sm text-white">
                        {bullet.icon === "lightning" && (
                          <svg className="h-4.5 w-4.5 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        )}
                        {bullet.icon === "clock" && (
                          <svg className="h-4.5 w-4.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        )}
                        {bullet.icon === "dollar" && (
                          <svg className="h-4.5 w-4.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        )}
                        {bullet.icon === "palette" && (
                          <svg className="h-4.5 w-4.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                          </svg>
                        )}
                      </div>
                      <span className="font-bold text-xs text-[#4D4D4D] leading-tight pr-2">{bullet.text}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Human Section */}
          <div className="flex flex-col items-center space-y-6">
            {/* Row container for Heading and Circle */}
            <div className="flex flex-row items-center justify-between w-full gap-4 px-2">
              <h3 className="text-2xl xs:text-3xl bg-gradient-to-r from-[#B080FF] to-[#4A189D] bg-clip-text text-transparent font-serif italic text-left flex-1 leading-tight">
                What A <br />Human Does <br />With The <br />Help Of AI?
              </h3>

              {/* 70% Circular Progress */}
              <div className="relative w-[140px] h-[140px] xs:w-[160px] xs:h-[160px] flex-shrink-0 flex items-center justify-center">
                <svg className="w-full h-full transform rotate-[75deg]" viewBox="0 0 200 200">
                  <defs>
                    <linearGradient id="purpleGradLeftMobile" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#B080FF" />
                      <stop offset="100%" stopColor="#4A189D" />
                    </linearGradient>
                  </defs>
                  <circle cx="100" cy="100" r="90" stroke="#F5F3FF" strokeWidth="25" fill="transparent" />
                  <circle cx="100" cy="100" r="90" stroke="url(#purpleGradLeftMobile)" strokeWidth="18" fill="transparent"
                    strokeDasharray={565.5}
                    strokeDashoffset={565.5 - (565.5 * progressLeft) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-300 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-5">
                  <span className="text-2xl font-serif font-bold italic bg-gradient-to-br from-[#B080FF] to-[#4A189D] bg-clip-text text-transparent">{progressLeft}%</span>
                  <span className="italic text-[8px] xs:text-[9px] leading-tight text-[#4D4D4D] mt-1 px-1">
                    of the final output - refined, intentional, and professionally delivered.
                  </span>
                </div>
              </div>
            </div>

            {/* Human Bullets */}
            <div className="flex flex-col gap-4 w-full md:px-2">
              {[
                { id: 1, text: "Creative direction, strategy, and brand thinking", icon: "lightbulb" },
                { id: 3, text: "Refining, editing, and elevating every raw output", icon: "pen" },
                { id: 5, text: "Thinking in concepts — not just prompts", icon: "brain" },
                { id: 7, text: "Guiding AI toward outputs that actually serve the brand", icon: "ai" }
              ].map((bullet) => {
                const isVisible = visibleBullets >= bullet.id;
                return (
                  <div
                    key={bullet.id}
                    className={`w-full transition-all duration-700 ease-out ${isVisible
                      ? "opacity-100 translate-x-0 scale-100"
                      : "opacity-0 translate-y-4 scale-95 pointer-events-none"
                      }`}
                  >
                    <div className="w-full px-3 py-3.5 bg-white/60 backdrop-blur-md border border-[#4D4D4D]/70 rounded-full flex items-center gap-3.5 shadow-md">
                      <div className="h-9 w-9 rounded-full bg-[#C6FF34] flex items-center justify-center flex-shrink-0 shadow-sm text-white">
                        {bullet.icon === "lightbulb" && (
                          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                        )}
                        {bullet.icon === "pen" && (
                          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                          </svg>
                        )}
                        {bullet.icon === "brain" && (
                          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548-.547" />
                          </svg>
                        )}
                        {bullet.icon === "ai" && (
                          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                          </svg>
                        )}
                      </div>
                      <span className="font-bold text-xs text-[#4D4D4D] leading-tight pr-2">{bullet.text}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Center Column (Main Character Image) */}
          <div className="flex justify-center relative pt-4">
            <img src="/Main Image.png" alt="Remorphs Human and AI union" className="w-full max-w-sm h-auto object-contain z-10" />
          </div>
        </div>

        {/* Buttons Row */}
        <div className="relative z-10 flex flex-wrap justify-center gap-4 mt-16">
          <Button variant="yellowGrad">Start a Project</Button>
          <Button variant="outlinePurple">See Our Work Flow Using Human+AI</Button>
        </div>
      </section>

      {/* 3.5. How We Refine AI Outputs Section */}
      <section className="py-10 px-6 max-w-7xl mx-auto border-t border-zinc-100">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 md:gap-8 gap-4 items-end md:mb-16 mb-6">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-sm md:text-base uppercase tracking-widest text-secondary">HOW WE REFINE AI OUTPUTS</span>
            <h2 className="text-[24px] md:text-4xl text-primary leading-tight tracking-tight">
              This Is How We Refine RAW <br /> AI Outputs
            </h2>
          </div>
          <div className="lg:col-span-5 text-base md:text-[24px] font-sans text-secondary leading-[22px] md:leading-[27px] lg:pb-2">
            AI gets us there faster. Our team makes sure what arrives is worth delivering.
          </div>
        </div>

        {/* 2 Compare Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: AI-Generated Output */}
          <div className="relative overflow-hidden md:rounded-[32px] rounded-2xl p-4 md:p-8 bg-gradient-to-br from-[#C6FF34] to-[#E6FFA6]/85 text-black shadow-lg flex flex-col justify-between min-h-[300px] md:min-h-[400px] group">
            {/* Spacer */}
            <div></div>

            {/* Play Button Overlay (Centered Video Icon) */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <button className="h-16 w-16 md:h-20 md:h-20 rounded-full bg-white/95 shadow-2xl flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 active:scale-95 text-primary pointer-events-auto border border-primary/10 hover:bg-white">
                <svg className="h-6 w-6 fill-[#7E3BED] ml-1" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            </div>

            {/* Content Text bottom */}
            <div className="relative z-10">
              <h3 className="text-base md:text-2xl font-semibold text-black">
                AI-Generated Output
              </h3>
              <p className="text-base md:text-2xl font-serif font-semibold leading-[100%] text-black italic mt-1">
                Raw, unpolished, directionally promising.
              </p>
            </div>
          </div>

          {/* Card 2: Remorphs-Refined Output */}
          <div className="relative overflow-hidden md:rounded-[32px] rounded-2xl p-4 md:p-8 bg-gradient-to-br from-[#B080FF] to-[#4A189D] text-white shadow-lg flex flex-col justify-between min-h-[300px] md:min-h-[400px] group">
            {/* Spacer */}
            <div></div>

            {/* Play Button Overlay (Centered Video Icon) */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <button className="h-16 w-16 md:h-20 md:h-20 rounded-full bg-[#C6FF34] shadow-2xl flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 active:scale-95 text-primary pointer-events-auto hover:bg-[#E6FFA6]">
                <svg className="h-6 w-6 fill-primary ml-1" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            </div>

            {/* Content Text bottom */}
            <div className="relative z-10">
              <h3 className="text-base md:text-2xl font-semibold text-white">
                Remorphs-Refined Output
              </h3>
              <p className="text-base md:text-2xl font-serif leading-[100%] font-semibold text-white italic mt-1">
                Corrected, crafted, and professionally finished.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Button badge */}
        <div className="flex justify-center mt-12">
          <Button className="text-base md:text-2xl" variant="yellowGrad"><span className="font-serif font-semibold">Let’s See Our Process Live </span> <span className="font-normal">- Book A Meeting With A Expert</span></Button>
        </div>
      </section>


      {/* 5. Services Section */}
      <section id="services" className="py-10 px-6 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-8 mb-16">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-sm md:text-base uppercase tracking-widest text-secondary">OUR SERVICES</span>
            <h2 className="text-[24px] md:text-4xl text-primary leading-tight tracking-tight mb-0 md:max-w-[620px]">
              Everything Your Brand Needs, Organised Around You
            </h2>
            <div className="hidden md:block">
              <div className="flex flex-wrap gap-4 pt-2">
                <Button variant="yellowGrad">Start a Project</Button>
                <Button variant="outlinePurple">Not Sure Where to Start? Let's Talk</Button>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 text-base md:text-[24px] font-sans text-secondary leading-[22px] md:leading-[27px]">
            Structured around real brand needs, not agency convenience. Four categories covering every visual discipline. Pick exactly what your brand needs right now. We build from scratch, for you alone.
          </div>
        </div>

        {/* 4 Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Left Column */}
          <div className="flex flex-col gap-8 w-full">
            {/* Card 1: Brand Identity Design */}
            <div className="relative overflow-hidden rounded-[32px] p-5 md:p-10 bg-gradient-to-br from-[#C6FF34] to-[#E6FFA6] text-black shadow-lg flex flex-col justify-between group">
              {/* Top-Right White Circle Arrow Container */}
              <div className="absolute md:top-8 right-[20px] md:right-8 md:h-16 md:w-16 h-12 w-12 rounded-full bg-white flex items-center justify-center text-black shadow-md flex-shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                <svg width="24" height="24" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M53.9523 47.7468C51.4967 45.2912 49.7766 39.6775 48.6695 34.629C47.2319 28.1238 46.7947 21.631 47.6218 15.5154C48.2423 10.9302 49.4946 5.87195 52.0337 3.33285M52.0337 3.33285C49.4946 5.87195 44.4337 7.12695 39.8512 7.74476C33.7322 8.56852 27.2394 8.1313 20.7409 6.70034C15.6891 5.58995 10.0687 3.86325 7.61971 1.41424M52.0337 3.33285L1.4142 53.9524" stroke="#000000" strokeWidth="4" />
                </svg>
              </div>
              <div>
                <h3 className="text-[32px] md:text-5xl text-black leading-tight md:max-w-[350px]">
                  Brand Identity <br /> Design
                </h3>
                <ul className="space-y-3 my-8 text-sm md:text-2xl text-black">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-black flex-shrink-0" />
                    <span>Logo Design</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-black flex-shrink-0" />
                    <span>Color & Typography System</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-black flex-shrink-0" />
                    <span>Brand Guidebook</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-black flex-shrink-0" />
                    <span>Real-world Mockups & File Delivery</span>
                  </li>
                </ul>
              </div>
              <p className="text-xs font-semibold text-black/60 max-w-[340px] z-10">
                Your complete visual identity logo, color system, typography, and brand guidebook. Built once. Built right. Built to last.
              </p>
              {/* Absolute Decorative Circle Background */}
              <div className="absolute -bottom-20 -right-20 w-64 h-64 opacity-60 pointer-events-none z-0">
                <img src="/yellow-circle.svg" alt="arrow" className="w-full h-full object-contain" />
              </div>
            </div>

            {/* Card 3: Creative & Marketing Design */}
            <div className="relative overflow-hidden rounded-[32px] p-8 md:p-10 bg-gradient-to-br from-[#B080FF] to-[#4A189D] text-white shadow-lg flex flex-col justify-between min-h-[400px] md:min-h-[540px] group">
              <div className="absolute md:top-8 right-[20px] md:right-8 md:h-16 md:w-16 h-12 w-12 rounded-full bg-white flex items-center justify-center text-primary shadow-md flex-shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                <svg width="24" height="24" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M53.9523 47.7468C51.4967 45.2912 49.7766 39.6775 48.6695 34.629C47.2319 28.1238 46.7947 21.631 47.6218 15.5154C48.2423 10.9302 49.4946 5.87195 52.0337 3.33285M52.0337 3.33285C49.4946 5.87195 44.4337 7.12695 39.8512 7.74476C33.7322 8.56852 27.2394 8.1313 20.7409 6.70034C15.6891 5.58995 10.0687 3.86325 7.61971 1.41424M52.0337 3.33285L1.4142 53.9524" stroke="currentColor" strokeWidth="4" />
                </svg>
              </div>
              <div>
                <h3 className="text-[32px] md:text-5xl text-white leading-tight max-w-[280px]">
                  Creative & <br /> Marketing <br /> Design
                </h3>
                <ul className="space-y-3 my-8 text-sm md:text-2xl text-white">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-white flex-shrink-0" />
                    <span>Graphic Design (Collaterals, Print, Presentations)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-white flex-shrink-0" />
                    <span>Social Media Management & Visual Identity</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-white flex-shrink-0" />
                    <span>Product Packaging Design</span>
                  </li>
                </ul>
              </div>
              <p className="text-xs font-semibold text-white/60 max-w-[340px] z-10">
                From product interfaces to e-commerce pages; we design digital touchpoints that look sharp, feel intuitive, and convert.
              </p>
              <div className="absolute -bottom-20 -right-20 w-64 h-64 opacity-60 pointer-events-none z-0">
                <img src="/purple-circle.svg" alt="arrow" className="w-full h-full object-contain" />
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-8 w-full">
            {/* Card 2: Motion & Content Production */}
            <div className="relative overflow-hidden rounded-[32px] p-8 md:p-10 bg-gradient-to-br from-[#B080FF] to-[#4A189D] text-white shadow-lg flex flex-col justify-between min-h-[400px] md:min-h-[540px] group order-2 md:order-1">
              <div className="absolute md:top-8 right-[20px] md:right-8 md:h-16 md:w-16 h-12 w-12 rounded-full bg-white flex items-center justify-center text-primary shadow-md flex-shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                <svg width="24" height="24" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M53.9523 47.7468C51.4967 45.2912 49.7766 39.6775 48.6695 34.629C47.2319 28.1238 46.7947 21.631 47.6218 15.5154C48.2423 10.9302 49.4946 5.87195 52.0337 3.33285M52.0337 3.33285C49.4946 5.87195 44.4337 7.12695 39.8512 7.74476C33.7322 8.56852 27.2394 8.1313 20.7409 6.70034C15.6891 5.58995 10.0687 3.86325 7.61971 1.41424M52.0337 3.33285L1.4142 53.9524" stroke="currentColor" strokeWidth="4" />
                </svg>
              </div>
              <div>
                <h3 className="text-[32px] md:text-5xl text-white leading-tight max-w-[280px]">
                  Motion & <br /> Content <br /> Production
                </h3>
                <ul className="space-y-3 my-8 text-sm md:text-2xl text-white">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-white flex-shrink-0" />
                    <span>Story-based Motion & Animation Videos</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-white flex-shrink-0" />
                    <span>Custom AI Ad Videos & Images</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-white flex-shrink-0" />
                    <span>3D Product Mockups</span>
                  </li>
                </ul>
              </div>
              <p className="text-xs font-semibold text-white/60 max-w-[340px] z-10">
                Your complete visual identity logo, color system, typography, and brand guidebook. Built once. Built right. Built to last.
              </p>
              <div className="absolute -bottom-20 -right-20 w-64 h-64 opacity-60 pointer-events-none z-0">
                <img src="/purple-circle.svg" alt="arrow" className="w-full h-full object-contain" />
              </div>
            </div>

            {/* Card 4: Digital Design */}
            <div className="relative overflow-hidden rounded-[32px] p-8 md:p-10 bg-gradient-to-br from-[#C6FF34] to-[#E6FFA6] text-black shadow-lg flex flex-col justify-between group  order-1 md:order-2">
              <div className="absolute md:top-8 right-[20px] md:right-8 md:h-16 md:w-16 h-12 w-12 rounded-full bg-white flex items-center justify-center text-black shadow-md flex-shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                <svg width="24" height="24" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M53.9523 47.7468C51.4967 45.2912 49.7766 39.6775 48.6695 34.629C47.2319 28.1238 46.7947 21.631 47.6218 15.5154C48.2423 10.9302 49.4946 5.87195 52.0337 3.33285M52.0337 3.33285C49.4946 5.87195 44.4337 7.12695 39.8512 7.74476C33.7322 8.56852 27.2394 8.1313 20.7409 6.70034C15.6891 5.58995 10.0687 3.86325 7.61971 1.41424M52.0337 3.33285L1.4142 53.9524" stroke="#000000" strokeWidth="4" />
                </svg>
              </div>
              <div>
                <h3 className="text-[32px] md:text-5xl text-black leading-tight max-w-[280px]">
                  Digital <br /> Design
                </h3>
                <ul className="space-y-3 my-8 text-sm md:text-2xl text-black">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-black flex-shrink-0" />
                    <span>UI/UX Design (Apps, Platforms, Dashboards)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-black flex-shrink-0" />
                    <span>E-commerce Product Page Design</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-black flex-shrink-0" />
                    <span>Web UX Design Direction</span>
                  </li>
                </ul>
              </div>
              <p className="text-xs font-semibold text-black/60 max-w-[340px] z-10">
                From product interfaces to e-commerce pages; we design digital touchpoints that look sharp, feel intuitive, and convert.
              </p>
              {/* Absolute Decorative Circle Background */}
              <div className="absolute -bottom-20 -right-20 w-64 h-64 opacity-60 pointer-events-none z-0">
                <img src="/yellow-circle.svg" alt="arrow" className="w-full h-full object-contain" />
              </div>
            </div>
          </div>
        </div>
        <div className="block md:hidden">
          <div className="flex flex-col items-center gap-4 justify-center mt-2">
            <Button variant="yellowGrad">Start a Project</Button>
            <Button variant="outlinePurple">Not Sure Where to Start? Let's Talk</Button>
          </div>
        </div>
      </section>

      {/* 6. Motto / Works Section (Lime Green Layout Blocks Grid) */}
      <section className="py-10 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Row 1 */}
          <div className="col-span-12 lg:col-span-3 aspect-[4/3] bg-[#C6FF34] rounded-[32px] shadow-sm min-h-[150px] md:block hidden" />
          <div className="col-span-12 lg:col-span-9 bg-[#C6FF34] rounded-[32px] shadow-sm min-h-[150px] md:block hidden" />

          {/* Row 2 */}
          {/* Column 1 (two vertical boxes side-by-side) */}
          <div className="col-span-12 lg:col-span-3 grid grid-cols-2 gap-4">
            <div className="bg-[#C6FF34] rounded-[32px] min-h-[300px] shadow-sm  md:block hidden" />
            <div className="bg-[#C6FF34] rounded-[32px] min-h-[300px] shadow-sm md:block hidden" />
          </div>

          {/* Column 2 (Middle Content block) */}
          <div className="col-span-12 lg:col-span-6 flex flex-col justify-center items-center text-center px-4 py-8 bg-white z-10 relative gap-4">
            <span className="text-sm md:text-base uppercase tracking-widest text-secondary">OUR WORKS</span>
            <h2 className="text-[24px] md:text-4xl font-black text-primary leading-tight tracking-tight mb-0">
              Work That Speaks <br /> Before We Do
            </h2>
            <p className="lg:col-span-5 text-base font-sans text-secondary leading-[22px]">
              A glimpse into what we build across branding, motion, content, and digital design. Every project below started from zero.
            </p>

            {/* Buttons Row */}
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="yellowGrad">See Full Portfolio</Button>

              <div className="relative">
                <Button className="w-[100%]"
                  variant="purpleGrad"
                  onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
                  customArrow={
                    <svg className="h-6 w-6 stroke-[3] text-white group-hover:text-white transition-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d={categoryDropdownOpen ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"} />
                    </svg>
                  }
                >
                  <span className="py-4">Choose Your Category</span>
                </Button>

                {/* Category Dropdown */}
                {categoryDropdownOpen && (
                  <div className="absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2 w-[320px] md:w-[277px] border border-[#7E3BED] rounded-[32px] p-2 bg-white shadow-[0_20px_50px_rgba(126,59,237,0.25)] grid grid-cols-2 gap-3 transition-all z-30">
                    {[
                      { name: "All Work", span: "col-span-1" },
                      { name: "Branding", span: "col-span-1" },
                      { name: "Creative Story Based Animation", span: "col-span-2" },
                      { name: "AI Advertisement Videos", span: "col-span-2" },
                      { name: "3D Mockups", span: "col-span-1" },
                      { name: "UI/UX Design", span: "col-span-1" },
                      { name: "Product Packaging Design", span: "col-span-2" },
                      { name: "E-Commerce Product Page", span: "col-span-2" },
                      { name: "Creative Social Media Graphics", span: "col-span-2" }
                    ].map((cat) => {
                      const isActive = activeCategoryFilter === cat.name;
                      return (
                        <button
                          key={cat.name}
                          onClick={() => {
                            setActiveCategoryFilter(cat.name);
                            // We can choose to close the dropdown or keep it open. The original kept it open.
                          }}
                          className={`relative overflow-hidden w-full text-left rounded-full transition-all duration-300 flex items-center justify-between px-4 py-2.5 md:px-2 md:py-2 select-none cursor-pointer border ${cat.span} ${isActive
                            ? "border-transparent text-white bg-gradient-to-br from-[#B080FF] to-[#4A189D]"
                            : "border-[#7E3BED] bg-[#F8FCDE] text-[#7E3BED] hover:bg-[#FCFFE6]/95 hover:border-[#7E3BED]"
                            } group`}
                        >
                          <span className="text-xs md:text-xs font-sans leading-tight pr-2">{cat.name}</span>
                          {isActive ? (
                            <span className="h-6 w-6 rounded-full bg-white text-[#7E3BED] flex items-center justify-center shadow-sm flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
                              <svg className="h-4 w-4 stroke-[3] transition-transform rotate-[50deg]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9M17 7V15" />
                              </svg>
                            </span>
                          ) : (
                            <span className="h-6 w-6 rounded-full bg-[#7E3BED] text-white flex items-center justify-center shadow-sm flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
                              <svg className="h-4 w-4 stroke-[3] transition-transform rotate-[50deg]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9M17 7V15" />
                              </svg>
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Column 3 (two vertical boxes side-by-side) */}
          <div className="col-span-12 lg:col-span-3 grid grid-cols-2 gap-4">
            <div className="bg-[#C6FF34] rounded-[32px] min-h-[188px] md:min-h-[300px] shadow-sm" />
            <div className="bg-[#C6FF34] rounded-[32px] min-h-[188px] md:min-h-[300px] shadow-sm" />
          </div>

          {/* Row 3 */}
          {/* Column 1 (2 horizontal stacked boxes) */}
          <div className="col-span-12 lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-4">
            <div className="bg-[#C6FF34] rounded-[32px] min-h-[255px] md:min-h-[100px] shadow-sm" />
            <div className="bg-[#C6FF34] rounded-[32px] min-h-[255px] md:min-h-[100px] shadow-sm" />
          </div>

          {/* Wrapper for Columns 2 & 3 */}
          <div className="col-span-12 lg:col-span-9 grid grid-cols-2 lg:grid-cols-9 gap-6">
            {/* Column 2 (wide green box) */}
            <div className="col-span-1 lg:col-span-5 bg-[#C6FF34] rounded-[32px] min-h-[95px] md:min-h-[220px] shadow-sm" />

            {/* Column 3 (wide green box) */}
            <div className="col-span-1 lg:col-span-4 bg-[#C6FF34] rounded-[32px] min-h-[95px] md:min-h-[220px] shadow-sm" />
          </div>
        </div>
      </section>

      {/* 7. Testimonials Section */}
      <section className="py-10 px-6 max-w-7xl mx-auto overflow-hidden">
        {/* Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-4">
            <span className="text-sm md:text-base uppercase tracking-widest text-secondary">CUSTOMER REVIEWS</span>
            <h2 className="text-[24px] md:text-4xl text-primary leading-tight tracking-tight">
              What Happens After <br /> Working With Remorphs
            </h2>
            <div className="pt-2">
              <Button className="w-full md:w-auto" variant="yellowGrad">View all our Customers</Button>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-between gap-6">

            {/* Carousel Arrow Controls */}
            <div className="hidden lg:flex gap-4">
              <button
                onClick={() => handleCarouselScroll("left")}
                className="h-16 w-16 rounded-full bg-[#D8FF73] flex items-center justify-center text-black hover:scale-105 active:scale-95 transition-all shadow-md select-none cursor-pointer"
              >
                <img src="/blackarrow.svg" className="h-6 w-6 object-contain rotate-180 brightness-0" alt="Left" />
              </button>
              <button
                onClick={() => handleCarouselScroll("right")}
                className="h-16 w-16 rounded-full bg-[#D8FF73] flex items-center justify-center text-black hover:scale-105 active:scale-95 transition-all shadow-md select-none cursor-pointer"
              >
                <img src="/blackarrow.svg" className="h-6 w-6 object-contain brightness-0" alt="Right" />
              </button>
            </div>
          </div>
        </div>

        <div className="relative">
          {/* Testimonial slider */}
          <div
            ref={carouselRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onScroll={handleCarouselScrollEvent}
            className="flex gap-8 overflow-x-auto no-scrollbar snap-x snap-mandatory"
          >
            {[...testimonials, ...testimonials, ...testimonials].map((t, idx) => {
              const isGreen = t.isGreen;
              return (
                <div
                  key={idx}
                  className={`w-full md:w-[40%] rounded-[32px] p-8 md:p-10 snap-start flex flex-col justify-between flex-shrink-0 transition-all duration-300 testimonial-card ${isGreen ? "bg-[#F8FCDE]" : "bg-[#F3EFFF]"
                    }`}
                >
                  <div>
                    {/* Top Row: Accent Circle and Stars */}
                    <div className="flex items-center justify-between mb-8">
                      {/* Large accent circle */}
                      <div
                        className={`h-16 w-16 rounded-full ${isGreen ? "bg-[#C6FF34]" : "bg-primary"
                          }`}
                      />
                      {/* 5 Stars */}
                      <div className="flex gap-1">
                        {[...Array(t.stars)].map((_, i) => (
                          <svg
                            key={i}
                            className={`h-5 w-5 ${isGreen ? "text-[#C6FF34]" : "text-primary"}`}
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.787 1.4 8.168L12 18.896l-7.334 3.857 1.4-8.168L.132 9.209l8.2-1.191L12 .587z" />
                          </svg>
                        ))}
                      </div>
                    </div>

                    {/* Text */}
                    <p className="text-xs md:text-lg text-black leading-relaxed font-sans font-medium">
                      "{t.text}"
                    </p>
                  </div>

                  {/* Bottom Row: Profile & Logo */}
                  <div className="flex items-end justify-between md:mt-10 pt-6 border-t border-black/5">
                    <div>
                      <h5 className="text-lg font-black text-black tracking-tight">{t.author}</h5>
                      <span className="text-xs text-black/60 font-semibold">{t.role}</span>
                    </div>

                    {/* Dasher Logo Placeholder */}
                    <div className="flex items-center gap-1 text-black font-extrabold tracking-tighter text-xl">
                      <span>dasher</span>
                      <span className="h-2 w-2 rounded-full bg-black" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Carousel Arrow Controls for Mobile */}
          <div className="flex lg:hidden items-center justify-between w-full mt-4 px-2">
            <button
              onClick={() => handleCarouselScroll("left")}
              className="md:h-16 md:w-16 w-10 h-10 rounded-full bg-[#C6FF34] flex items-center justify-center text-black hover:scale-105 active:scale-95 transition-all shadow-md select-none cursor-pointer"
            >
              <img src="/blackarrow.svg" className="md:h-6 md:w-6 h-4 w-4 object-contain rotate-180" alt="Left" />
            </button>
            <button
              onClick={() => handleCarouselScroll("right")}
              className="md:h-16 md:w-16 w-10 h-10 rounded-full bg-[#C6FF34] flex items-center justify-center text-black hover:scale-105 active:scale-95 transition-all shadow-md select-none cursor-pointer"
            >
              <img src="/blackarrow.svg" className="md:h-6 md:w-6 h-4 w-4 object-contain" alt="Right" />
            </button>
          </div>
        </div>
      </section>

      {/* 8. Common Problems & Solution Section (Tab Switcher) */}
      <section id="faq" className="py-10 px-6 bg-white border-t border-b border-zinc-100">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 mb-16">
            {/* Left side */}
            <div className="lg:col-span-7 space-y-4">
              <span className="text-sm lg:text-base uppercase tracking-widest text-secondary">COMMON PROBLEMS & SOLUTION</span>
              <h2 className="text-[24px] lg:text-4xl text-primary leading-tight tracking-tight">
                Common Questions <br /> Every Brand Owner Asks
              </h2>
              <div className="pt-2 hidden lg:block">
                <button className="inline-flex items-center gap-3.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#C6FF34] to-[#E6FFA6] text-[#0F0F0F] text-base hover:shadow-[0_8px_25px_rgba(198,255,52,0.4)] transition-all active:scale-95 cursor-pointer shadow-sm">
                  <span>Have a different question? Let's talk directly</span>
                  <span className="h-6 w-6 rounded-full bg-white text-black flex items-center justify-center shadow-sm flex-shrink-0">
                    <img src="/blackarrow.svg" className="h-3 w-3 object-contain" alt="arrow" />
                  </span>
                </button>
              </div>
            </div>
            {/* Right side */}
            <div className="lg:col-span-5 text-base lg:text-[24px] font-sans text-secondary leading-[22px] lg:leading-[27px]">
              Every brand owner asks these questions. Most never get a straight answer. Here's ours honest, specific, and backed by exactly how we solve it.
            </div>
          </div>

          <div className="hidden lg:grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Tabs Column */}
            <div className="lg:col-span-5 space-y-4">
              {faqTabs.map((tab, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleTabClick(idx)}
                    className={`relative overflow-hidden w-full text-left rounded-full transition-all duration-500 flex items-center justify-between border pr-2 pl-8 py-2 select-none cursor-pointer origin-left group ${isActive
                      ? "border-transparent text-black font-medium scale-[1.04] min-h-[84px]"
                      : "border-[#9AD700] bg-white text-black hover:border-transparent hover:scale-[1.04] scale-100 min-h-[80px]"
                      }`}
                  >
                    {/* Smooth transition gradient background overlay */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br from-[#C6FF34] to-[#E6FFA6] transition-opacity duration-500 -z-10 ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                        }`}
                    />
                    <span className="text-sm md:text-base leading-tight pr-4 font-sans z-10">{tab.title}</span>

                    {/* Arrow indicator selection */}
                    <span className={`relative h-20 w-20 rounded-full flex items-center justify-center bg-white flex-shrink-0 shadow-sm z-10 transition-all duration-300 ${isActive
                      ? "border-transparent"
                      : "border border-[#9AD700] group-hover:border-transparent"
                      }`}>
                      {/* Active Arrow Image */}
                      <img
                        src="/blackarrow.svg"
                        alt="arrow"
                        className={`absolute inset-0 m-auto h-10 w-10 object-contain transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                          }`}
                      />
                      {/* Inactive Arrow Image */}
                      <img
                        src="/yellowarrow.svg"
                        alt="arrow"
                        className={`absolute inset-0 m-auto h-10 w-10 object-contain transition-opacity duration-300 ${isActive ? "opacity-0" : "opacity-100 group-hover:opacity-0"
                          }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Details Panel */}
            <div className="lg:col-span-7 bg-[#FCFFE6] rounded-[40px] p-8 md:p-6 border border-[#9AD700] shadow-xl">
              <h4 className="text-2xl md:text-3xl text-primary leading-tight">
                {faqTabs[activeTab].problemTitle}
              </h4>

              <p className="text-sm md:text-xl text-black leading-[22px] mb-4">
                {faqTabs[activeTab].problemText1}
              </p>

              <p className="text-sm md:text-xl text-[#4D4D4D] leading-[22px] mb-6">
                {faqTabs[activeTab].problemText2}
              </p>

              {/* Layout Content Switch */}
              {faqTabs[activeTab].type === "A" ? (
                <>
                  {/* Three green boxes side-by-side (key-driven to restart animations) */}
                  <div key={activeTab} className="grid grid-cols-3 gap-4 my-8">
                    <div className="aspect-[4/3] bg-[#C6FF34] rounded-2xl shadow-sm animate-box-left" />
                    <div className="aspect-[4/3] bg-[#C6FF34] rounded-2xl shadow-sm animate-box-up" />
                    <div className="aspect-[4/3] bg-[#C6FF34] rounded-2xl shadow-sm animate-box-right" />
                  </div>

                  <h4 className="text-2xl md:text-3xl text-primary mb-2 leading-tight">
                    {faqTabs[activeTab].solutionTitle}
                  </h4>

                  <p className="text-sm md:text-xl text-[#4D4D4D] leading-[22px]">
                    {faqTabs[activeTab].solutionText}
                  </p>

                  {/* Banner */}
                  <div className="bg-[#E8FFAE] text-[#4D4D4D] rounded-[18px] p-4 text-sm md:text-xl mb-6 leading-[22px] mt-5">
                    <span className="font-semibold">AI-generated</span> designs need a <span className="font-semibold">human touch</span> to earn <span className="font-semibold ">customer trust</span>.
                  </div>

                  {/* Footer Action Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <p className="text-xs md:text-sm font-semibold text-black/60 max-w-[280px] leading-relaxed">
                      {faqTabs[activeTab].footerText}
                    </p>
                    <button className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-br from-[#B080FF] to-[#4A189D] text-white font-bold text-sm hover:shadow-[0_8px_25px_rgba(74,24,157,0.3)] transition-all active:scale-95 cursor-pointer shadow-md select-none">
                      <span>{faqTabs[activeTab].buttonText}</span>
                      <span className="h-6 w-6 rounded-full bg-white text-primary flex items-center justify-center shadow-sm flex-shrink-0">
                        <svg className="h-3 w-3 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </span>
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h4 className="text-2xl md:text-3xl font-black text-primary mb-6 leading-tight">
                    {faqTabs[activeTab].solutionTitle}
                  </h4>

                  <p className="text-sm md:text-base text-black/80 font-medium leading-relaxed mb-6">
                    {faqTabs[activeTab].solutionText}
                  </p>

                  {/* List and Green box side by side */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-8 items-center">
                    <div className="space-y-4">
                      <h5 className="text-xs uppercase font-extrabold tracking-widest text-primary">
                        {faqTabs[activeTab].listTitle}
                      </h5>
                      <div className="space-y-3">
                        {faqTabs[activeTab].listItems.map((item, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-xs md:text-sm font-semibold text-black/85">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    {/* Animated Box container linked to activeTab key */}
                    <div key={activeTab} className="h-full w-full">
                      {activeTab === 5 ? (
                        /* Tab 6 has the 3 boxes */
                        <div className="grid grid-cols-2 gap-2 h-full min-h-[140px] flex-shrink-0">
                          <div className="bg-[#C6FF34] rounded-2xl h-full shadow-sm animate-box-left" />
                          <div className="grid grid-rows-2 gap-2 h-full">
                            <div className="bg-[#C6FF34] rounded-xl shadow-sm animate-box-up" />
                            <div className="bg-[#C6FF34] rounded-xl shadow-sm animate-box-right" />
                          </div>
                        </div>
                      ) : (
                        /* Tab 4 and 5 have one large green box */
                        <div className="h-full min-h-[140px] bg-[#C6FF34] rounded-2xl shadow-sm flex-shrink-0 animate-box-up" />
                      )}
                    </div>
                  </div>

                  {/* Banner */}
                  <div className="bg-[#F8FCDE] rounded-2xl p-5 text-sm md:text-base font-bold text-black mb-8 border border-[#E6FFA6]/30 leading-relaxed">
                    {faqTabs[activeTab].bannerText}
                  </div>

                  {/* Footer Center Button */}
                  <div className="pt-8 border-t border-black/5 text-center">
                    <button className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-br from-[#B080FF] to-[#4A189D] text-white font-bold text-sm hover:shadow-[0_8px_25px_rgba(74,24,157,0.3)] transition-all active:scale-95 cursor-pointer shadow-md select-none">
                      <span>{faqTabs[activeTab].buttonText}</span>
                      <span className="h-6 w-6 rounded-full bg-white text-primary flex items-center justify-center shadow-sm flex-shrink-0">
                        <svg className="h-3 w-3 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Mobile Accordion (Visible on small screens) */}
          <div className="block lg:hidden space-y-4">
            {faqTabs.map((tab, idx) => {
              const isActive = activeTab === idx;
              return (
                <div key={idx} className="space-y-3">
                  {/* Header Button */}
                  <button
                    onClick={() => setActiveTab(isActive ? -1 : idx)}
                    className={`w-full flex items-center justify-between px-4 py-4 rounded-[24px] transition-all duration-300 select-none cursor-pointer border text-left ${isActive
                      ? "bg-gradient-to-br from-[#E6FFA6] to-[#C6FF34] border-transparent text-black font-medium"
                      : "bg-white border-[#9AD700] text-black hover:bg-[#C6FF34]/5"
                      }`}
                  >
                    <span className="text-sm font-sans leading-tight pr-4">{tab.title}</span>
                    <img
                      src="/blackarrow.svg"
                      alt="arrow"
                      className={`h-5 w-5 object-contain transition-transform duration-300 flex-shrink-0 brightness-0 ${isActive ? "-rotate-90" : "rotate-90"}`}
                    />
                  </button>

                  {/* Accordion Content Panel */}
                  {isActive && (
                    <div className="bg-[#FCFDF7] rounded-[24px] p-6 border border-[#E6FFA6] shadow-md space-y-6">
                      <div>
                        <h4 className="text-lg font-black text-primary mb-2 leading-tight">
                          {tab.problemTitle}
                        </h4>
                        <p className="text-xs text-black/80 font-medium leading-relaxed mb-2">
                          {tab.problemText1}
                        </p>
                        <p className="text-xs text-black/80 font-medium leading-relaxed">
                          {tab.problemText2}
                        </p>
                      </div>

                      {/* Content Layout Switch */}
                      {tab.type === "A" ? (
                        <>
                          {/* Three green boxes side-by-side */}
                          <div className="grid grid-cols-3 gap-3 my-4">
                            <div className="aspect-[4/3] bg-[#C6FF34] rounded-xl shadow-sm" />
                            <div className="aspect-[4/3] bg-[#C6FF34] rounded-xl shadow-sm" />
                            <div className="aspect-[4/3] bg-[#C6FF34] rounded-xl shadow-sm" />
                          </div>

                          <div>
                            <h4 className="text-lg font-black text-primary mb-2 leading-tight">
                              {tab.solutionTitle}
                            </h4>
                            <p className="text-xs text-black/80 font-medium leading-relaxed">
                              {tab.solutionText}
                            </p>
                          </div>

                          {/* Banner */}
                          <div className="bg-[#F8FCDE] rounded-xl p-4 text-xs font-bold text-black border border-[#E6FFA6]/30 leading-relaxed">
                            AI-generated designs need a <span className="text-primary underline decoration-wavy decoration-[#C6FF34]">human touch</span> to earn <span className="text-primary">customer trust</span>.
                          </div>

                          {/* Footer Action Button */}
                          <div className="pt-4 border-t border-black/5 flex flex-col gap-4">
                            <p className="text-[10px] font-semibold text-black/60 leading-relaxed text-center">
                              {tab.footerText}
                            </p>
                            <button className="w-full inline-flex items-center justify-between gap-3 px-6 py-4 rounded-full bg-gradient-to-br from-[#B080FF] to-[#4A189D] text-white font-bold text-sm transition-all active:scale-95 cursor-pointer select-none">
                              <span>{tab.buttonText}</span>
                              <span className="h-8 w-8 rounded-full bg-white text-primary flex items-center justify-center shadow-sm flex-shrink-0">
                                <svg className="h-4 w-4 stroke-[3] text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                              </span>
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <div>
                            <h4 className="text-lg font-black text-primary mb-2 leading-tight">
                              {tab.solutionTitle}
                            </h4>
                            <p className="text-xs text-black/80 font-medium leading-relaxed">
                              {tab.solutionText}
                            </p>
                          </div>

                          {/* List and Green Box */}
                          <div className="space-y-4 my-4">
                            <div className="space-y-3">
                              <h5 className="text-[10px] uppercase font-extrabold tracking-widest text-primary">
                                {tab.listTitle}
                              </h5>
                              <div className="space-y-2">
                                {tab.listItems.map((item, i) => (
                                  <div key={i} className="flex items-start gap-2 text-xs font-semibold text-black/85">
                                    <span className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                                    <span>{item}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Green Box */}
                            <div className="h-28 w-full bg-[#C6FF34] rounded-xl shadow-sm flex-shrink-0" />
                          </div>

                          {/* Banner */}
                          <div className="bg-[#F8FCDE] rounded-xl p-4 text-xs font-bold text-black border border-[#E6FFA6]/30 leading-relaxed">
                            {tab.bannerText}
                          </div>

                          {/* Footer Action Button */}
                          <div className="pt-4 border-t border-black/5">
                            <button className="w-full inline-flex items-center justify-between gap-3 px-6 py-4 rounded-full bg-gradient-to-br from-[#B080FF] to-[#4A189D] text-white font-bold text-sm hover:shadow-md transition-all active:scale-95 cursor-pointer select-none">
                              <span>{tab.buttonText}</span>
                              <span className="h-8 w-8 rounded-full bg-white text-primary flex items-center justify-center shadow-sm flex-shrink-0">
                                <svg className="h-4 w-4 stroke-[3] text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                              </span>
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Have a different question? Let's talk directly Button for mobile */}
            <div className="pt-4">
              <button className="w-full flex items-center justify-between px-6 py-4 rounded-full bg-[#C6FF34] text-black font-bold text-xs transition-all active:scale-95 cursor-pointer shadow-sm">
                <span>Have a different question? Let's talk directly</span>
                <span className="h-8 w-8 rounded-full bg-white text-black flex items-center justify-center shadow-sm flex-shrink-0">
                  <img src="/blackarrow.svg" className="h-3.5 w-3.5 object-contain" alt="arrow" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Case Studies Download Section */}
      <section id="case-studies" className="py-10 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between md:mb-12 mb-8 gap-6">
          <div>
            <span className="text-sm md:text-base uppercase tracking-widest text-secondary">
              Case Studies Download
            </span>
            <h2 className="text-[24px] md:text-4xl text-primary leading-tight tracking-tight">
              The Proof Is in the Transformation
            </h2>
          </div>
          <Button variant="yellowGrad" onClick={() => window.location.href = '#'}>Read All Our Case Studies</Button>
        </div>

        {/* 3 Case Study Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:gap-8 gap-4">
          {[1, 2, 3].map((cardId) => (
            <div
              key={cardId}
              className="flex flex-col justify-between select-none p-2 bg-[#F8FCDE] rounded-3xl"
            >
              {/* Lime green visual placeholder */}
              <div className="w-full aspect-square bg-[#C6FF34]/70 rounded-2xl mb-6 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#C6FF34] to-[#E6FFA6] opacity-30 group-hover:opacity-40 transition-opacity" />
              </div>

              {/* Action row at bottom */}
              <div className="flex items-center gap-3">
                <button className="flex-1 py-3.5 lg:px-6 md:px-4 px-6 rounded-full bg-gradient-to-br from-[#B080FF] to-[#4A189D] text-white text-base md:text-sm lg:text-2xl font-bold font-sans flex items-center justify-center gap-2 hover:shadow-lg transition-all select-none shadow-[0_8px_20px_rgba(74,24,157,0.15)]">
                  <span>Download Now</span>
                  <span className="lg:h-10 lg:w-10 w-7 h-7 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                    <img src="/blackarrow.svg" className="lg:h-6 lg:w-6 w-4 h-4 object-contain rotate-90 brightness-0" alt="arrow" />
                  </span>
                </button>

                <button className="h-14 w-14 md:h-10 md:w-10 lg:h-14 lg:w-14  rounded-full bg-[#C6FF34] flex items-center justify-center hover:opacity-90 transition-all select-none border border-black/5 flex-shrink-0 shadow-sm">
                  <svg className="lg:w-8 lg:h-8 w-6 h-6 text-black/70" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Contact Us & Get Quote Section */}
      <section id="contact" className="py-10 px-6 bg-white border-t border-zinc-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Details column */}
          <div className="lg:col-span-6 space-y-4 text-left lg:pr-16">
            <div>
              <span className="text-sm md:text-base uppercase tracking-widest text-secondary">
                Contact Us & Get a Quick Quote
              </span>
              <h2 className="text-[24px] md:text-4xl text-primary leading-tight tracking-tight">
                Tell Us About Your Brand.<br />We'll Build the Quote.
              </h2>
            </div>

            <p className="text-sm md:text-2xl text-secondary leading-[16px] md:leading-[27px]">
              Every quote is specific to you no generic pricing, no hidden costs. Share your details and <span className="font-serif italic font-semibold text-[#484848]">we'll respond within 24 working hours.</span>
            </p>

            {/* Why choose us bullet list */}
            <div className="space-y-6 pt-2">
              <h3 className="text-2xl text-primary leading-[27px]">
                Why Brands Choose Remorphs
              </h3>

              <ul className="space-y-5">
                <li className="flex items-start gap-3.5">
                  <span className="h-8 w-8 rounded-[8px] bg-[#F0FFC8] flex items-center justify-center text-black flex-shrink-0 shadow-sm">
                    <svg className="w-6 h-6 text-[#608500]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                  </span>
                  <div>
                    <h5 className="font-semibold text-base md:text-xl text-[#3C3C3C] leading-[16px]">Human + AI Intelligence</h5>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="h-8 w-8 rounded-[8px] bg-[#F0FFC8] flex items-center justify-center text-black flex-shrink-0 shadow-sm">
                    <svg className="w-6 h-6 text-[#608500]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  </span>
                  <div>
                    <h5 className="font-semibold text-base md:text-xl text-[#3C3C3C] leading-[16px]">Every Deliverable Is Professionally Refined</h5>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="h-8 w-8 rounded-[8px] bg-[#F0FFC8] flex items-center justify-center text-black flex-shrink-0 shadow-sm">
                    <svg className="w-6 h-6 text-[#608500]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </span>
                  <div>
                    <h5 className="font-semibold text-base md:text-xl text-[#3C3C3C] leading-[16px]">Creative Inputs From Our Side During Work</h5>
                  </div>
                </li>

                <li className="flex items-center gap-3.5">
                  <span className="h-8 w-8 rounded-[8px] bg-[#F0FFC8] flex items-center justify-center text-black flex-shrink-0 shadow-sm">
                    <svg className="w-6 h-6 text-[#608500]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </span>
                  <div>
                    <h5 className="font-semibold text-base md:text-xl text-[#3C3C3C] leading-[16px]">Best Quality At Best Price.</h5>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="h-8 w-8 rounded-[8px] bg-[#F0FFC8] flex items-center justify-center text-black flex-shrink-0 shadow-sm">
                    <svg className="w-6 h-6 text-[#608500]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </span>
                  <div>
                    <h5 className="font-semibold text-base md:text-xl text-[#3C3C3C] leading-[16px]">FREE Revisions Even After Work Tenure Ended</h5>
                    <p className="text-[10px] text-[#4D4D4D] mt-0.5">
                      (T&C Applied. Read Our <a href="#" className="italic text-[#1B77F4]">Privacy policy</a>)
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-6 bg-gradient-to-br from-[#B080FF] to-[#4A189D] rounded-[32px] p-6 md:p-8 text-white shadow-2xl space-y-6">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">

              <div>
                <input
                  type="text"
                  required
                  placeholder="Your Name*"
                  className="w-full bg-white border border-transparent rounded-full px-6 py-4 text-sm text-[#1a1a1a] placeholder:text-[#4A189D]/40 font-sans focus:outline-none focus:ring-2 focus:ring-[#C6FF34]"
                />
              </div>

              <div>
                <input
                  type="text"
                  required
                  placeholder="Brand Name (or working title for new brands)"
                  className="w-full bg-white border border-transparent rounded-full px-6 py-4 text-sm text-[#1a1a1a] placeholder:text-[#4A189D]/40 font-sans focus:outline-none focus:ring-2 focus:ring-[#C6FF34]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="email"
                  required
                  placeholder="Email*"
                  className="w-full bg-white border border-transparent rounded-full px-6 py-4 text-sm text-[#1a1a1a] placeholder:text-[#4A189D]/40 font-sans focus:outline-none focus:ring-2 focus:ring-[#C6FF34]"
                />
                <input
                  type="tel"
                  placeholder="Phone No. (Optional)"
                  className="w-full bg-white border border-transparent rounded-full px-6 py-4 text-sm text-[#1a1a1a] placeholder:text-[#4A189D]/40 font-sans focus:outline-none focus:ring-2 focus:ring-[#C6FF34]"
                />
              </div>

              {/* Checkbox selector */}
              <div className="space-y-3">
                <label className="block text-base md:text-2xl">
                  Choose Your Required Service*
                </label>

                <div className="bg-white/10 rounded-2xl p-6 space-y-4">
                  {[
                    "Brand Identity Design",
                    "Motion & Content Production",
                    "Creative & Marketing Design",
                    "Digital Design"
                  ].map((service) => {
                    const isSelected = selectedServices.includes(service);
                    return (
                      <div
                        key={service}
                        onClick={() => handleServiceToggle(service)}
                        className="flex items-center gap-3.5 cursor-pointer select-none"
                      >
                        <span className={`h-5.5 w-5.5 rounded-[8px] border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200 ${isSelected ? "border-transparent bg-[#C6FF34]" : "border-white/40 hover:border-white"
                          }`}>
                          {isSelected && (
                            <span className="h-2 w-2 rounded-full bg-[#7e3bed]" />
                          )}
                        </span>
                        <span className="text-sm md:text-xl">{service}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action buttons row */}
              <div className="flex flex-col-reverse md:flex-row md:items-center justify-between pt-4 gap-4">
                <button
                  type="button"
                  className="w-full md:w-auto px-6 py-3.5 rounded-full border border-white text-[#F8FCDE] text-base md:text-2xl flex items-center justify-center gap-1.5 hover:bg-white/10 transition-colors select-none active:scale-95"
                >
                  Discard <span className="font-bold text-2xl md:text-3xl">✕</span>
                </button>

                <button
                  type="submit"
                  className="w-full md:w-auto inline-flex items-center justify-center gap-3 rounded-full leading-none transition-all duration-300 active:scale-95 select-none cursor-pointer bg-gradient-to-br from-[#E6FFA6] to-[#C6FF34] text-[#0F0F0F] hover:-translate-y-0.5 text-base px-6 py-3.5 md:text-xl md:px-8 md:py-4 lg:text-2xl lg:px-10 lg:py-[18px]"
                >
                  Submit
                  <span className="h-8 w-8 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                    <img src="/blackarrow.svg" className="h-6 w-6 object-contain brightness-0" alt="arrow" />
                  </span>
                </button>
              </div>

            </form>
          </div>

        </div>
      </section>

      {/* 11. Final CTA Banner (Let's Connect Section) */}
      <section className="px-6 pb-20 bg-white">
        <div className="max-w-7xl mx-auto relative overflow-hidden rounded-[20px] md:rounded-[40px] bg-gradient-to-b from-[#E6FFA6] to-[#C6FF34] p-6 md:p-10 text-center text-black shadow-xl  flex flex-col justify-center items-center">

          {/* Background circles (gradient-yellow-circle.svg) */}
          <img
            src="/gradient-yellow-circle.svg"
            alt="circle yellow"
            className="md:block hidden absolute left-[8%] top-[-43%] w-[300px] h-auto pointer-events-none select-none z-0 transform rotate-[12deg] opacity-90"
          />
          <img
            src="/gradient-yellow-circle.svg"
            alt="circle yellow"
            className="md:block hidden absolute right-[-7%] top-[-31%] w-[300px] h-auto pointer-events-none select-none z-0 transform rotate-[12deg] opacity-90"
          />

          {/* lets-onnect.svg watermark text spanning across the bottom */}
          <div className="absolute bottom-0 left-0 right-0 w-full pointer-events-none select-none z-0">
            <img src="/lets-onnect.svg" alt="arrow" className="w-full h-auto object-contain opacity-95" />
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-4xl mx-auto space-y-4">
            <h2 className="text-[24px] md:text-4xl text-primary leading-tight">
              Still Here? Your Brand Is Ready for This.
            </h2>

            <p className="text-sm md:text-base text-[#252525] leading-[18px] max-w-2xl mx-auto">
              <span className="font-serif font-semibold">You've seen what we do and how we think.</span> The next step is one conversation 30 minutes that gives your brand a clear direction forward.
            </p>

            <div className="flex justify-center">
              <button className="w-full md:w-auto flex md:inline-flex items-center justify-center gap-3.5 px-4 md:px-8 py-4 rounded-full bg-gradient-to-r from-[#B080FF] to-[#4A189D] text-white text-sm md:text-2xl hover:shadow-[0_8px_25px_rgba(74,24,157,0.3)] transition-all active:scale-95 cursor-pointer shadow-md select-none">
                <span>Book Your Free 30-Min Call</span>
                <span className="h-8 w-8 rounded-full bg-white text-primary flex items-center justify-center shadow-sm flex-shrink-0">
                  <img
                    src="/purple-arrow.svg"
                    className="h-[16px] w-[16px] object-contain rotate-45 transition-all duration-300"
                    alt="arrow"
                  />
                </span>
              </button>
            </div>

            <p className="text-[10px] md:text-xs text-[#252525]">
              *Free. No sign-up. Just the conversation your brand needs.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}
