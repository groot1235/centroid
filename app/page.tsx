'use client';

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { 
  UgcIcon, 
  MetaAdsIcon, 
  WebDevIcon, 
  StrategyIcon, 
  OptimizeIcon, 
  ArrowUpRight, 
  CheckIcon, 
  MenuIcon, 
  CloseIcon, 
  ChevronLeft, 
  ChevronRight, 
  XIcon, 
  LinkedInIcon, 
  DribbbleIcon 
} from "./components/Icons";

const CalendlyWidget = dynamic(() => import("./components/CalendlyWidget"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[650px] flex items-center justify-center border border-[#1f1f24] bg-[#0a0a0c]">
      <div className="flex flex-col items-center gap-3 font-mono text-xs text-zinc-400">
        <span className="w-6 h-6 border-2 border-brand-blue/30 border-t-brand-blue rounded-full animate-spin"></span>
        LOADING_STRATEGY_SCHEDULER...
      </div>
    </div>
  ),
});


// Realistic agency metrics and portfolio projects data
const PORTFOLIO_PROJECTS = [
  {
    id: 1,
    title: "AeroFit Performance Marketing",
    category: "ads-ugc",
    categoryLabel: "UGC & META ADS",
    metric: "+324% ROAS Scale",
    statLabel: "Return on Ad Spend",
    description: "Designed a high-impact creative loop with 14 custom UGC hooks, combined with structured Meta Ads CBO campaigns targeting performance athletes.",
    metrics: [
      { label: "Ad Spend", value: "$180K" },
      { label: "Revenue", value: "$580K" },
      { label: "CPA Reduction", value: "-28%" }
    ],
    technicalVibe: "CAMPAIGN_ID: AF_PERF_04"
  },
  {
    id: 2,
    title: "StellarOS SaaS Architecture",
    category: "web-dev",
    categoryLabel: "WEB DEVELOPMENT",
    metric: "1.2s LCP / 99% Score",
    statLabel: "Page Performance",
    description: "Re-engineered a slow WordPress setup into a blazing-fast, static Next.js application, integrating headless Stripe checkouts to reduce drop-offs.",
    metrics: [
      { label: "Conversion Lift", value: "+42.5%" },
      { label: "Load Time", value: "0.8s" },
      { label: "SEO Health", value: "100/100" }
    ],
    technicalVibe: "REPO_SIZE: 14.2MB // SSR"
  },
  {
    id: 3,
    title: "PureGlow E-Commerce Scale",
    category: "ads-ugc",
    categoryLabel: "UGC & META ADS",
    metric: "-35% CPA Drop",
    statLabel: "Cost Per Acquisition",
    description: "Deployed authentic lifestyle UGC angles across Instagram Reels and TikTok. Scaled monthly budget from $5K to $60K with strict target CPA controls.",
    metrics: [
      { label: "Managed Spend", value: "$240K" },
      { label: "UGC Deliverables", value: "24 videos" },
      { label: "CTR Increase", value: "+180%" }
    ],
    technicalVibe: "METRICS: VOL_SCALE_V3"
  },
  {
    id: 4,
    title: "FinScale Trading Engine",
    category: "web-dev",
    categoryLabel: "WEB DEVELOPMENT",
    metric: "0ms UI Response",
    statLabel: "Interactive Dashboard",
    description: "Coded a low-latency web platform featuring real-time financial charts, utilizing WebSockets and advanced client-side state caching for institutional traders.",
    metrics: [
      { label: "Interactive FPS", value: "60fps" },
      { label: "Sign-Up Rate", value: "+38%" },
      { label: "API Latency", value: "<15ms" }
    ],
    technicalVibe: "FRAMEWORK: NEXTJS_16_CANARY"
  }
];

const TESTIMONIALS = [
  {
    id: 1,
    quote: "Centroid completely changed how we view development and marketing. They didn't just design a website; they coded a high-speed conversion funnel and backed it with UGC that lowered our CPA on day one.",
    author: "Elena Rostova",
    role: "VP of Growth",
    company: "AeroFit Co.",
    avatarText: "ER"
  },
  {
    id: 2,
    quote: "Most agencies treat Web Dev and Ads as separate silos. Centroid's integrated approach meant our Meta Ads landed on custom landing pages that loaded instantly. Our conversion rates rose by 40% in a month.",
    author: "Marcus Vance",
    role: "Founder & CEO",
    company: "StellarOS",
    avatarText: "MV"
  },
  {
    id: 3,
    quote: "Their communication is as clean as their code. They manage our entire UGC pipeline and Meta campaigns, maintaining a 3x+ ROAS on a six-figure ad spend. Extremely structured and metric-driven.",
    author: "Chloe Dubois",
    role: "Marketing Director",
    company: "PureGlow Wellness",
    avatarText: "CD"
  }
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annual">("monthly");

  // Filter projects based on state
  const filteredProjects = activeFilter === "all" 
    ? PORTFOLIO_PROJECTS 
    : PORTFOLIO_PROJECTS.filter(p => p.category === activeFilter);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const pricingValues = {
    growth: billingPeriod === "monthly" ? 3499 : 2999,
    scale: billingPeriod === "monthly" ? 5999 : 4999,
  };

  return (
    <div className="min-h-screen bg-[#030303] text-zinc-100 flex flex-col font-sans">
      
      {/* 1. Header / Navigation */}
      <header className="sticky top-0 z-50 bg-[#030303] border-b border-[#1f1f24] w-full">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 font-mono font-bold text-lg tracking-wider text-white">
            <span className="w-2.5 h-2.5 bg-brand-blue inline-block"></span>
            CENTROID<span className="text-brand-cyan">.</span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#portfolio" className="hover:text-white transition-colors">Case Studies</a>
            <a href="#process" className="hover:text-white transition-colors">Methodology</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Stats</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="#contact" 
              className="bg-brand-blue hover:bg-[#0055d4] text-white text-xs font-semibold px-4 py-2.5 rounded-none border border-brand-blue transition-colors flex items-center gap-1.5"
            >
              Let&apos;s Chat <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-zinc-400 hover:text-white p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden w-full bg-[#070709] border-b border-[#1f1f24] px-6 py-6 flex flex-col gap-6 animate-fade-in">
            <nav className="flex flex-col gap-4 text-zinc-300 font-medium">
              <a 
                href="#services" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-white transition-colors"
              >
                Services
              </a>
              <a 
                href="#portfolio" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-white transition-colors"
              >
                Case Studies
              </a>
              <a 
                href="#process" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-white transition-colors"
              >
                Methodology
              </a>
              <a 
                href="#testimonials" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-white transition-colors"
              >
                Stats & Testimonials
              </a>
              <a 
                href="#pricing" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-white transition-colors"
              >
                Pricing Plans
              </a>
            </nav>
            <div className="pt-2 border-t border-[#1f1f24]">
              <a 
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center bg-brand-blue hover:bg-[#0055d4] text-white font-semibold py-3 px-4 rounded-none block"
              >
                Book a Strategy Call
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Sections */}
      <main className="flex-1">
        
        {/* A. Hero Section */}
        <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center border-b border-[#1f1f24] overflow-hidden py-16 md:py-24 dashboard-grid">
          <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* Left Headline Column */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 border border-brand-blue bg-[#0066ff]/10 text-brand-cyan text-xs font-mono font-semibold px-3 py-1 uppercase tracking-wider self-start rounded-none">
                <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full animate-ping"></span>
                PERFORMANCE ENGINE ACTIVE
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Authentic UGC. <br />
                Precision Ads. <br />
                <span className="text-brand-blue">High-Speed Dev.</span>
              </h1>
              
              <p className="text-zinc-400 text-base md:text-lg max-w-xl leading-relaxed">
                We blend creative scale with software engineering. Centroid codes lightning-fast Next.js infrastructures, captures high-converting UGC, and manages data-driven Meta campaigns to scale your MRR.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-2">
                <a 
                  href="#contact"
                  className="bg-brand-blue hover:bg-[#0055d4] text-white text-sm font-semibold px-6 py-3.5 rounded-none transition-colors border border-brand-blue flex items-center gap-2"
                >
                  Book a Strategy Call <ArrowUpRight size={16} />
                </a>
                <a 
                  href="#portfolio"
                  className="bg-transparent hover:bg-zinc-900 text-zinc-300 hover:text-white text-sm font-semibold px-6 py-3.5 rounded-none border border-zinc-800 transition-colors"
                >
                  View Our Work
                </a>
              </div>
              
              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#1f1f24] max-w-md">
                <div>
                  <div className="text-2xl font-bold text-white">$12M+</div>
                  <div className="text-xs text-zinc-500 font-mono mt-0.5">AD SPEND CAP</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">100%</div>
                  <div className="text-xs text-zinc-500 font-mono mt-0.5">NEXTJS STACK</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">4.8★</div>
                  <div className="text-xs text-zinc-500 font-mono mt-0.5">CLIENT RATING</div>
                </div>
              </div>
            </div>

            {/* Right Dashboard Visual Column */}
            <div className="lg:col-span-5 w-full">
              <div className="bg-[#0a0a0c] border border-[#1f1f24] rounded-none p-4 font-mono text-[11px] text-zinc-400 relative shadow-2xl">
                
                {/* Dashboard Header Bar */}
                <div className="flex items-center justify-between pb-3 border-b border-[#1f1f24] mb-4">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500 inline-block"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block"></span>
                  </div>
                  <div className="text-zinc-600 select-none">CENTROID_METRICS.LOG</div>
                  <div className="text-brand-cyan">SECURE // LIVE</div>
                </div>

                {/* Dashboard Body Elements */}
                <div className="flex flex-col gap-4">
                  
                  {/* File Config Block */}
                  <div className="bg-[#030303] border border-[#1f1f24] p-3 rounded-none">
                    <span className="text-brand-cyan">const</span> agencyConfig = &#123;
                    <div className="pl-4 mt-1">
                      ugc: <span className="text-yellow-500">&quot;scripted_cpa_driven&quot;</span>,<br />
                      metaAds: <span className="text-brand-blue">&quot;roas_optimized_cbo&quot;</span>,<br />
                      webDev: <span className="text-green-500">&quot;nextjs_v16_edge&quot;</span>,<br />
                      performanceScore: <span className="text-white">99</span>
                    </div>
                    &#125;;
                  </div>

                  {/* Core Metrics Visual Panel */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-[#030303] border border-[#1f1f24] p-3 flex flex-col justify-between">
                      <span className="text-zinc-500">CONVERSION LIFT</span>
                      <span className="text-lg font-bold text-white mt-1">+42.8%</span>
                      <div className="h-1 w-full bg-zinc-800 mt-2">
                        <div className="h-full bg-brand-cyan w-[80%]"></div>
                      </div>
                    </div>
                    <div className="bg-[#030303] border border-[#1f1f24] p-3 flex flex-col justify-between">
                      <span className="text-zinc-500">AVERAGE ROAS</span>
                      <span className="text-lg font-bold text-brand-blue mt-1">3.4x Scale</span>
                      <div className="h-1 w-full bg-zinc-800 mt-2">
                        <div className="h-full bg-brand-blue w-[75%]"></div>
                      </div>
                    </div>
                  </div>

                  {/* Real-time Chart Vector representation */}
                  <div className="bg-[#030303] border border-[#1f1f24] p-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-zinc-500">ROAS SCALING LOGARITHM</span>
                      <span className="text-green-500 font-bold font-mono">3.48x</span>
                    </div>
                    <svg viewBox="0 0 300 80" className="w-full h-16 stroke-brand-blue fill-none" strokeWidth="2">
                      <path d="M 0,60 L 30,58 L 60,45 L 90,52 L 120,38 L 150,42 L 180,22 L 210,25 L 240,12 L 270,18 L 300,5" />
                      <circle cx="300" cy="5" r="3.5" fill="#00e5ff" className="animate-pulse" />
                      <path d="M 0,60 L 30,58 L 60,45 L 90,52 L 120,38 L 150,42 L 180,22 L 210,25 L 240,12 L 270,18 L 300,5 L 300,80 L 0,80 Z" fill="#0066ff/10" stroke="none" />
                    </svg>
                    <div className="flex justify-between text-[9px] text-zinc-600 mt-1 font-mono">
                      <span>WK 01</span>
                      <span>WK 02</span>
                      <span>WK 03</span>
                      <span>WK 04 (SCALE)</span>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </section>

        {/* B. Services Section */}
        <section id="services" className="py-20 md:py-28 border-b border-[#1f1f24]">
          <div className="max-w-7xl mx-auto px-6">
            
            {/* Header info */}
            <div className="flex flex-col gap-4 mb-16 max-w-2xl">
              <span className="text-brand-blue font-mono text-xs uppercase tracking-wider font-semibold">CORE CAPABILITIES</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                Engineered for High-Conversion & Performance Scale
              </h2>
              <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
                We reject standard template formulas. We optimize your acquisition funnel through structured UGC creative, high-fidelity ad systems, and bespoke Next.js architectures.
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Card 1: UGC Posts */}
              <div className="bg-[#0a0a0c] border border-[#1f1f24] hover:border-zinc-700 p-8 flex flex-col justify-between group transition-all duration-300">
                <div>
                  <div className="w-12 h-12 bg-[#0a0a0c] border border-[#1f1f24] group-hover:border-brand-blue flex items-center justify-center text-brand-blue mb-8 transition-colors">
                    <UgcIcon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">UGC Production</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    Authentic content that hooks and converts. We handle scripting, casting, shooting, and hook-variation testing for high-performance creative.
                  </p>
                </div>
                <ul className="space-y-2 border-t border-[#1f1f24] pt-6 text-xs text-zinc-400 font-mono">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-brand-cyan"></span>
                    Direct-Response Hook Testing
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-brand-cyan"></span>
                    9:16 Vertical Video Formats
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-brand-cyan"></span>
                    Creator Cast Sourcing
                  </li>
                </ul>
              </div>

              {/* Card 2: Meta Ads */}
              <div className="bg-[#0a0a0c] border border-[#1f1f24] hover:border-zinc-700 p-8 flex flex-col justify-between group transition-all duration-300">
                <div>
                  <div className="w-12 h-12 bg-[#0a0a0c] border border-[#1f1f24] group-hover:border-brand-blue flex items-center justify-center text-brand-blue mb-8 transition-colors">
                    <MetaAdsIcon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Meta Ads Management</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    Data-driven paid social campaigns. We execute targeting audits, CBO setup, audience segments, and budget allocation to maximize ROAS.
                  </p>
                </div>
                <ul className="space-y-2 border-t border-[#1f1f24] pt-6 text-xs text-zinc-400 font-mono">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-brand-blue"></span>
                    End-to-End Ad Spend Management
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-brand-blue"></span>
                    CBO & ABO Funnel Structures
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-brand-blue"></span>
                    Conversion API Integrations
                  </li>
                </ul>
              </div>

              {/* Card 3: Web Dev */}
              <div className="bg-[#0a0a0c] border border-[#1f1f24] hover:border-zinc-700 p-8 flex flex-col justify-between group transition-all duration-300">
                <div>
                  <div className="w-12 h-12 bg-[#0a0a0c] border border-[#1f1f24] group-hover:border-brand-blue flex items-center justify-center text-brand-blue mb-8 transition-colors">
                    <WebDevIcon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">High-Performance Dev</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    Custom-built code architectures. We engineer Next.js websites built for lightning-fast delivery, robust headless workflows, and optimal conversion rates.
                  </p>
                </div>
                <ul className="space-y-2 border-t border-[#1f1f24] pt-6 text-xs text-zinc-400 font-mono">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-brand-cyan"></span>
                    Next.js Server Side Rendering (SSR)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-brand-cyan"></span>
                    Headless Commerce & Stripe API
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-brand-cyan"></span>
                    Core Web Vitals Optimization
                  </li>
                </ul>
              </div>

            </div>
          </div>
        </section>

        {/* C. Portfolio Showcase */}
        <section id="portfolio" className="py-20 md:py-28 border-b border-[#1f1f24] bg-[#070709]">
          <div className="max-w-7xl mx-auto px-6">
            
            {/* Header with filters */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
              <div className="flex flex-col gap-4 max-w-xl">
                <span className="text-brand-cyan font-mono text-xs uppercase tracking-wider font-semibold">PORTFOLIO REGISTRY</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                  Verified Case Studies & Performance Log
                </h2>
              </div>
              
              {/* Category Filters */}
              <div className="flex flex-wrap gap-2 border border-[#1f1f24] p-1.5 bg-[#030303] self-start font-mono text-xs">
                <button
                  onClick={() => setActiveFilter("all")}
                  className={`px-4 py-2 uppercase transition-colors ${
                    activeFilter === "all" 
                      ? "bg-brand-blue text-white font-bold" 
                      : "text-zinc-500 hover:text-white"
                  }`}
                >
                  ALL_WORKS
                </button>
                <button
                  onClick={() => setActiveFilter("ads-ugc")}
                  className={`px-4 py-2 uppercase transition-colors ${
                    activeFilter === "ads-ugc" 
                      ? "bg-brand-blue text-white font-bold" 
                      : "text-zinc-500 hover:text-white"
                  }`}
                >
                  UGC_&_ADS
                </button>
                <button
                  onClick={() => setActiveFilter("web-dev")}
                  className={`px-4 py-2 uppercase transition-colors ${
                    activeFilter === "web-dev" 
                      ? "bg-brand-blue text-white font-bold" 
                      : "text-zinc-500 hover:text-white"
                  }`}
                >
                  WEB_DEV
                </button>
              </div>
            </div>

            {/* Case Studies Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredProjects.map((project) => (
                <div 
                  key={project.id} 
                  className="bg-[#0a0a0c] border border-[#1f1f24] flex flex-col justify-between h-full group hover:border-zinc-700 transition-all duration-300"
                >
                  {/* Card Top */}
                  <div className="p-6 md:p-8">
                    
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-zinc-600 font-mono text-[10px] uppercase tracking-wider">
                        {project.technicalVibe}
                      </span>
                      <span className="bg-zinc-950 text-brand-cyan border border-[#1f1f24] text-[10px] font-mono font-bold px-2.5 py-1 uppercase">
                        {project.categoryLabel}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-white group-hover:text-brand-blue transition-colors mb-3">
                      {project.title}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed mb-8">
                      {project.description}
                    </p>

                    {/* Dashboard-like Metrics Block */}
                    <div className="grid grid-cols-3 gap-4 border border-[#1f1f24] bg-[#030303] p-4 font-mono text-center">
                      {project.metrics.map((m, i) => (
                        <div key={i} className={i !== 2 ? "border-r border-[#1f1f24]" : ""}>
                          <div className="text-[9px] text-zinc-500 uppercase">{m.label}</div>
                          <div className="text-base font-bold text-white mt-1">{m.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Bottom - Highlight Banner */}
                  <div className="mt-auto border-t border-[#1f1f24] bg-[#0c0c0f] px-6 py-4 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-zinc-500 font-mono block uppercase">PRIMARY METRIC RESULT</span>
                      <span className="text-sm font-extrabold text-white">{project.metric}</span>
                    </div>
                    <span className="text-zinc-400 group-hover:text-white transition-colors flex items-center gap-1 text-xs font-mono uppercase">
                      CASE_REPORT <ArrowUpRight size={14} />
                    </span>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </section>

        {/* D. The Process */}
        <section id="process" className="py-20 md:py-28 border-b border-[#1f1f24]">
          <div className="max-w-7xl mx-auto px-6">
            
            {/* Header info */}
            <div className="flex flex-col gap-4 mb-20 max-w-2xl">
              <span className="text-brand-blue font-mono text-xs uppercase tracking-wider font-semibold">METHODOLOGY LOG</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                Our Three-Stage Growth Protocol
              </h2>
              <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
                We believe in structured execution. Our workflow operates as an engineering stack—predictable, transparent, and built for speed.
              </p>
            </div>

            {/* Timeline Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              
              {/* Connector line for desktop */}
              <div className="hidden md:block absolute top-[28px] left-[15%] right-[15%] h-[1px] bg-[#1f1f24] z-0"></div>

              {/* Step 1 */}
              <div className="relative z-10 flex flex-col gap-6 bg-[#0a0a0c] border border-[#1f1f24] p-8">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 bg-brand-blue text-white flex items-center justify-center font-mono font-bold text-sm">
                    01
                  </div>
                  <div className="text-brand-cyan">
                    <StrategyIcon size={20} />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white uppercase tracking-tight">1. Discovery & Audit</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  We run deep audits of your current ad account, landing page speed, and UGC data history. We outline specific cost-per-acquisition (CPA) targets and tech deliverables.
                </p>
              </div>

              {/* Step 2 */}
              <div className="relative z-10 flex flex-col gap-6 bg-[#0a0a0c] border border-[#1f1f24] p-8">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 bg-brand-blue text-white flex items-center justify-center font-mono font-bold text-sm">
                    02
                  </div>
                  <div className="text-yellow-500">
                    <UgcIcon size={20} />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white uppercase tracking-tight">2. Build & Produce</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  We write ad scripts, source cast talent, film high-retention hooks, design and code Next.js structures, and build conversion tracking matrices.
                </p>
              </div>

              {/* Step 3 */}
              <div className="relative z-10 flex flex-col gap-6 bg-[#0a0a0c] border border-[#1f1f24] p-8">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 bg-brand-blue text-white flex items-center justify-center font-mono font-bold text-sm">
                    03
                  </div>
                  <div className="text-green-500">
                    <OptimizeIcon size={20} />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white uppercase tracking-tight">3. Scale & Optimize</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  We activate CBO campaigns, split-test hook angles, and monitor web load speeds. Weekly audits identify key performers to funnel higher budgets.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* E. Social Proof (Stats & Testimonials) */}
        <section id="testimonials" className="py-20 md:py-28 border-b border-[#1f1f24] bg-[#070709]">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:items-center">
            
            {/* Left Stats Grid Column */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <span className="text-brand-blue font-mono text-xs uppercase tracking-wider font-semibold">METRICS LEDGER</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                  Calculated Agency Performance
                </h2>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Every decision we make is backed by a metric. We measure our success on your bottom-line ROAS and web loading metrics.
                </p>
              </div>

              {/* Stats Block */}
              <div className="grid grid-cols-2 gap-4">
                <div className="border border-[#1f1f24] bg-[#030303] p-6 text-center">
                  <div className="text-3xl md:text-4xl font-extrabold text-brand-blue font-mono">$10M+</div>
                  <div className="text-[10px] text-zinc-500 font-mono mt-2 uppercase">Ad Spend Managed</div>
                </div>
                <div className="border border-[#1f1f24] bg-[#030303] p-6 text-center">
                  <div className="text-3xl md:text-4xl font-extrabold text-brand-cyan font-mono">50+</div>
                  <div className="text-[10px] text-zinc-500 font-mono mt-2 uppercase">Websites Launched</div>
                </div>
                <div className="border border-[#1f1f24] bg-[#030303] p-6 text-center">
                  <div className="text-3xl md:text-4xl font-extrabold text-white font-mono">98%</div>
                  <div className="text-[10px] text-zinc-500 font-mono mt-2 uppercase">Client Retention</div>
                </div>
                <div className="border border-[#1f1f24] bg-[#030303] p-6 text-center">
                  <div className="text-3xl md:text-4xl font-extrabold text-yellow-500 font-mono">3.4x</div>
                  <div className="text-[10px] text-zinc-500 font-mono mt-2 uppercase">Average ROAS Target</div>
                </div>
              </div>
            </div>

            {/* Right Testimonials Slider Column */}
            <div className="lg:col-span-7 flex flex-col justify-between border border-[#1f1f24] bg-[#0a0a0c] p-8 md:p-10 min-h-[300px]">
              <div>
                {/* Visual quote icon indicator */}
                <div className="text-brand-blue font-serif text-5xl font-extrabold h-6 leading-none select-none mb-6">
                  &ldquo;
                </div>
                
                <p className="text-zinc-200 text-lg md:text-xl font-medium leading-relaxed italic mb-8">
                  {TESTIMONIALS[activeTestimonial].quote}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-[#1f1f24] pt-6">
                
                {/* Author Info */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-blue text-white flex items-center justify-center font-bold text-sm rounded-none">
                    {TESTIMONIALS[activeTestimonial].avatarText}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase">{TESTIMONIALS[activeTestimonial].author}</h4>
                    <p className="text-xs text-zinc-500 font-mono mt-0.5">
                      {TESTIMONIALS[activeTestimonial].role} at <span className="text-brand-cyan font-bold">{TESTIMONIALS[activeTestimonial].company}</span>
                    </p>
                  </div>
                </div>

                {/* Slider Controls */}
                <div className="flex items-center gap-2 self-end sm:self-auto font-mono text-xs">
                  <button 
                    onClick={prevTestimonial}
                    className="w-10 h-10 border border-[#1f1f24] bg-[#030303] text-zinc-400 hover:text-white flex items-center justify-center transition-colors"
                    aria-label="Previous Testimonial"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <span className="text-zinc-600 px-2 select-none">
                    0{activeTestimonial + 1} / 0{TESTIMONIALS.length}
                  </span>
                  <button 
                    onClick={nextTestimonial}
                    className="w-10 h-10 border border-[#1f1f24] bg-[#030303] text-zinc-400 hover:text-white flex items-center justify-center transition-colors"
                    aria-label="Next Testimonial"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* F. Pricing Section */}
        <section id="pricing" className="py-20 md:py-28 border-b border-[#1f1f24]">
          <div className="max-w-7xl mx-auto px-6">
            
            {/* Header & Toggle */}
            <div className="flex flex-col items-center text-center gap-4 mb-16">
              <span className="text-brand-cyan font-mono text-xs uppercase tracking-wider font-semibold">PRICING TIERS</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                Transparent Monthly Commitments
              </h2>
              <p className="text-zinc-400 text-sm md:text-base max-w-xl leading-relaxed mb-4">
                No hidden costs. No multi-month locking minimums. Select a plan suited for your current growth objectives.
              </p>

              {/* Monthly/Annual Toggle */}
              <div className="flex border border-[#1f1f24] p-1 bg-[#0a0a0c] font-mono text-xs">
                <button
                  onClick={() => setBillingPeriod("monthly")}
                  className={`px-4 py-2 uppercase transition-colors ${
                    billingPeriod === "monthly" 
                      ? "bg-brand-blue text-white font-bold" 
                      : "text-zinc-500 hover:text-white"
                  }`}
                >
                  MONTHLY_BILLING
                </button>
                <button
                  onClick={() => setBillingPeriod("annual")}
                  className={`px-4 py-2 uppercase transition-colors ${
                    billingPeriod === "annual" 
                      ? "bg-brand-blue text-white font-bold" 
                      : "text-zinc-500 hover:text-white"
                  }`}
                >
                  ANNUAL_SAVE_20%
                </button>
              </div>
            </div>

            {/* Plans cards grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
              
              {/* Plan 1: Growth */}
              <div className="bg-[#0a0a0c] border border-[#1f1f24] p-8 flex flex-col justify-between h-full relative">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-zinc-400 text-xs font-mono font-bold uppercase tracking-wider">GROWTH PLAN</span>
                  </div>
                  
                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-3xl md:text-4xl font-extrabold text-white font-mono">${pricingValues.growth}</span>
                    <span className="text-zinc-500 text-sm">/mo</span>
                  </div>
                  
                  <p className="text-zinc-400 text-xs leading-relaxed mb-8">
                    Tailored for brands starting to optimize paid acquisition and social creative funnels.
                  </p>

                  <ul className="space-y-4 border-t border-[#1f1f24] pt-8 text-xs text-zinc-300 font-mono">
                    <li className="flex items-center gap-3">
                      <CheckIcon size={14} className="text-brand-cyan" />
                      4 Custom UGC Assets / mo
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckIcon size={14} className="text-brand-cyan" />
                      Meta Ads Strategy & Execution
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckIcon size={14} className="text-brand-cyan" />
                      Up to $15K Monthly Spend Cap
                    </li>
                    <li className="flex items-center gap-3 text-zinc-600">
                      <span className="w-3.5 h-3.5 border border-[#1f1f24] inline-block"></span>
                      No Dedicated Web Dev Scope
                    </li>
                    <li className="flex items-center gap-3 text-zinc-600">
                      <span className="w-3.5 h-3.5 border border-[#1f1f24] inline-block"></span>
                      Weekly Sync Call
                    </li>
                  </ul>
                </div>

                <div className="mt-8">
                  <a 
                    href="#contact"
                    className="w-full text-center border border-zinc-800 hover:border-zinc-500 bg-transparent text-zinc-300 hover:text-white font-semibold py-3 px-4 rounded-none block text-xs tracking-wide uppercase transition-colors"
                  >
                    Select Plan
                  </a>
                </div>
              </div>

              {/* Plan 2: Scale (Recommended) */}
              <div className="bg-[#0a0a0c] border-2 border-brand-blue p-8 flex flex-col justify-between h-full relative">
                {/* Popular tag */}
                <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-brand-blue text-white text-[9px] font-mono font-bold tracking-widest px-3 py-1 uppercase">
                  RECOMMENDED_SCALE
                </div>

                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-brand-cyan text-xs font-mono font-bold uppercase tracking-wider">SCALE FUNNEL</span>
                  </div>
                  
                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-3xl md:text-4xl font-extrabold text-white font-mono">${pricingValues.scale}</span>
                    <span className="text-zinc-500 text-sm">/mo</span>
                  </div>
                  
                  <p className="text-zinc-400 text-xs leading-relaxed mb-8">
                    Designed for brands and startups scaling past $100K ARR looking to unify ads, creative, and web speed.
                  </p>

                  <ul className="space-y-4 border-t border-[#1f1f24] pt-8 text-xs text-zinc-300 font-mono">
                    <li className="flex items-center gap-3">
                      <CheckIcon size={14} className="text-brand-cyan" />
                      12 Custom UGC Assets / mo
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckIcon size={14} className="text-brand-cyan" />
                      Meta Ads Strategy & Management
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckIcon size={14} className="text-brand-cyan" />
                      Up to $75K Monthly Spend Cap
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckIcon size={14} className="text-brand-cyan" />
                      High-Performance Next.js Landing Page
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckIcon size={14} className="text-brand-cyan" />
                      Bi-Weekly Performance Audits
                    </li>
                  </ul>
                </div>

                <div className="mt-8">
                  <a 
                    href="#contact"
                    className="w-full text-center bg-brand-blue hover:bg-[#0055d4] text-white font-semibold py-3 px-4 rounded-none block text-xs tracking-wide uppercase transition-colors"
                  >
                    Select Scale Plan
                  </a>
                </div>
              </div>

              {/* Plan 3: Custom Enterprise */}
              <div className="bg-[#0a0a0c] border border-[#1f1f24] p-8 flex flex-col justify-between h-full relative">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-zinc-400 text-xs font-mono font-bold uppercase tracking-wider">ENTERPRISE</span>
                  </div>
                  
                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-3xl md:text-4xl font-extrabold text-white font-mono">Custom</span>
                  </div>
                  
                  <p className="text-zinc-400 text-xs leading-relaxed mb-8">
                    Bespoke integration. Custom code pipelines, extensive UGC packages, and unlimited managed ad spend.
                  </p>

                  <ul className="space-y-4 border-t border-[#1f1f24] pt-8 text-xs text-zinc-300 font-mono">
                    <li className="flex items-center gap-3">
                      <CheckIcon size={14} className="text-brand-cyan" />
                      Unlimited UGC Assets / Cap
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckIcon size={14} className="text-brand-cyan" />
                      Dedicated Media Buyer & Strategist
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckIcon size={14} className="text-brand-cyan" />
                      Bespoke Web Application & APIs
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckIcon size={14} className="text-brand-cyan" />
                      Headless Commerce & Stripe integrations
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckIcon size={14} className="text-brand-cyan" />
                      Dedicated Slack & Priority Tech Support
                    </li>
                  </ul>
                </div>

                <div className="mt-8">
                  <a 
                    href="#contact"
                    className="w-full text-center border border-zinc-800 hover:border-zinc-500 bg-transparent text-zinc-300 hover:text-white font-semibold py-3 px-4 rounded-none block text-xs tracking-wide uppercase transition-colors"
                  >
                    Contact Enterprise
                  </a>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* G. Contact Form Section */}
        <section id="contact" className="py-20 md:py-28 border-b border-[#1f1f24] bg-[#070709] dashboard-grid">
          <div className="max-w-4xl mx-auto px-6 relative z-10">
            
            <div className="border border-[#1f1f24] bg-[#030303] p-8 md:p-12">
              
              {/* Form header */}
              <div className="flex flex-col gap-4 mb-10 text-center items-center">
                <span className="text-brand-blue font-mono text-xs uppercase tracking-wider font-semibold">STRATEGY PROTOCOL</span>
                <h2 className="text-3xl font-extrabold text-white tracking-tight">
                  Book a Strategy Call
                </h2>
                <p className="text-zinc-400 text-sm max-w-lg leading-relaxed">
                  Select a time slot below to schedule a session with our engineering and performance team to compile a custom proposal.
                </p>
              </div>

              <CalendlyWidget url="https://calendly.com/atharvaludbe2/centroid-strategy-call" />

            </div>
          </div>
        </section>

      </main>

      {/* Footer & Details */}
      <footer className="border-t border-[#1f1f24] bg-[#030303] py-16 text-zinc-500 text-xs">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Logo & Info column */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <a href="#" className="flex items-center gap-2 font-mono font-bold text-base tracking-wider text-white">
              <span className="w-2 h-2 bg-brand-blue inline-block"></span>
              CENTROID<span className="text-brand-cyan">.</span>
            </a>
            <p className="text-zinc-500 max-w-sm leading-relaxed">
              Centroid scales brand metrics through unified UGC production, quantitative paid ads media buying, and high-performance React architectures.
            </p>
            <div className="flex items-center gap-3 mt-2 text-zinc-400">
              <a href="#" className="hover:text-white transition-colors" aria-label="Follow Centroid on X">
                <XIcon size={18} />
              </a>
              <a href="#" className="hover:text-white transition-colors" aria-label="Connect with Centroid on LinkedIn">
                <LinkedInIcon size={18} />
              </a>
              <a href="#" className="hover:text-white transition-colors" aria-label="View Centroid projects on Dribbble">
                <DribbbleIcon size={18} />
              </a>
            </div>
          </div>

          {/* Nav Directory */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="font-bold text-white uppercase tracking-wider font-mono">DIRECTORY</h4>
            <nav className="flex flex-col gap-2">
              <a href="#services" className="hover:text-white transition-colors">capabilities</a>
              <a href="#portfolio" className="hover:text-white transition-colors">case_studies</a>
              <a href="#process" className="hover:text-white transition-colors">methodology</a>
              <a href="#testimonials" className="hover:text-white transition-colors">testimonial_log</a>
              <a href="#pricing" className="hover:text-white transition-colors">subscription_plans</a>
            </nav>
          </div>

          {/* Legal / Parameters */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <h4 className="font-bold text-white uppercase tracking-wider font-mono">OPERATIONS</h4>
            <div className="flex flex-col gap-2 font-mono">
              <p>RESPONSE_SLA: &lt; 4 HOURS</p>
              <p>TECH_STACK: NEXTJS_16_CANARY // TAILWIND_V4</p>
              <p>EMAIL: growth@centroidagency.co</p>
            </div>
            <div className="pt-4 border-t border-[#1f1f24] flex items-center justify-between text-[10px]">
              <span>© {new Date().getFullYear()} Centroid LLC.</span>
              <a href="#" className="hover:underline">privacy_policy</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
