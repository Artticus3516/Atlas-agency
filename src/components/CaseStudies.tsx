'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import caseStudiesData from '@/data/case-studies.json';
import { CaseStudy } from '@/types';

export default function CaseStudies() {
  const caseStudies: CaseStudy[] = caseStudiesData;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Dynamically compile categories
  const categories = ['All', ...Array.from(new Set(caseStudies.map((cs) => cs.category)))];

  const filteredCaseStudies = selectedCategory === 'All'
    ? caseStudies
    : caseStudies.filter((cs) => cs.category === selectedCategory);

  return (
    <section id="case-studies" className="py-20 bg-[#0b0f19] border-t border-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Engineered Client Success
            </h2>
            <p className="mt-4 text-base text-slate-400">
              Explore how we have resolved operational barriers, deployed microservices, and secured telemetry nodes for industry partners.
            </p>
          </div>

          {/* Dynamic Tabs/Filters */}
          <div className="mt-8 md:mt-0 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-md text-xs font-semibold tracking-wider uppercase transition-all duration-200 border ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-[#111726] text-slate-400 border-slate-800 hover:text-white hover:border-slate-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredCaseStudies.map((cs) => (
            <div
              key={cs.id}
              className="bg-[#111726] border border-slate-800 rounded-lg p-6 flex flex-col justify-between transition-all duration-300 hover:border-slate-700"
            >
              <div>
                <span className="text-xs font-semibold text-blue-400 tracking-wide uppercase">
                  {cs.category}
                </span>
                <h3 className="text-xl font-bold text-white mt-2 mb-4 leading-snug">
                  {cs.title}
                </h3>
                <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                  {cs.summary}
                </p>

                {/* Key Metrics Display */}
                <div className="border-t border-slate-800 pt-4 mb-6">
                  <span className="text-xs text-slate-500 uppercase tracking-wide">Key Impact</span>
                  <div className="mt-2 text-base font-semibold text-slate-200">
                    📈 {cs.metrics.performance}
                  </div>
                  <div className="mt-1 text-sm text-slate-400">
                    💰 {cs.metrics.costSavings}
                  </div>
                </div>
              </div>

              <Link
                href={`/case-studies/${cs.id}`}
                className="inline-flex items-center text-sm font-semibold text-blue-500 hover:text-blue-400 transition-colors mt-auto"
              >
                Read Case Study
                <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
