'use client';

import React from 'react';
import otherData from "@/data/others.json";

export default function Hero() {
  const handleScrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden py-24 lg:py-32 bg-[#0b0f19]">
      {/* Decorative Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-900/0 to-slate-900/0 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Tagline pill */}
          <div className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold bg-blue-950/50 text-blue-400 border border-blue-800/50 mb-6">
            B2B IT Solutions & Consulting
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl max-w-4xl mx-auto leading-tight">
            Deploy Scalable Infrastructure. <br />
            <span className="text-blue-500">Secure Enterprise Assets.</span>
          </h1>

          <p className="mt-6 text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {otherData.tagline}
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <button
              onClick={() => handleScrollToSection('contact-form')}
              className="px-6 py-3 rounded-md text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all duration-200 hover:shadow-[0_0_20px_rgba(37,99,235,0.5)]"
            >
              Schedule Consultation
            </button>
            <button
              onClick={() => handleScrollToSection('case-studies')}
              className="px-6 py-3 rounded-md text-sm font-semibold border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 transition-all"
            >
              Explore Case Studies
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
