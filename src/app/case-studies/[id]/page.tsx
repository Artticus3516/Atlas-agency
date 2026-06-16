import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import caseStudiesData from '@/data/case-studies.json';
import { CaseStudy } from '@/types';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { id } = await params;
  const study = (caseStudiesData as CaseStudy[]).find((cs) => cs.id === id);

  if (!study) {
    notFound();
  }

  return (
    <div className="py-16 bg-[#0b0f19]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center text-sm font-semibold text-blue-500 hover:text-blue-400 mb-8 transition-colors"
        >
          <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to Home
        </Link>

        {/* Header */}
        <div className="border-b border-slate-800 pb-8">
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">
            {study.category} Case Study | {study.client}
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl mt-2 leading-tight">
            {study.title}
          </h1>
          <p className="mt-4 text-lg text-slate-400 leading-relaxed">
            {study.summary}
          </p>
        </div>

        {/* Content Body */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Copy */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-xl font-bold text-white mb-3">The Challenge</h2>
              <p className="text-slate-300 leading-relaxed">{study.challenge}</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">Our Solution</h2>
              <p className="text-slate-300 leading-relaxed">{study.solution}</p>
            </div>
          </div>

          {/* Sidebar Metrics */}
          <div>
            <div className="bg-[#111726] border border-slate-800 rounded-lg p-6 space-y-6 sticky top-24">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-3">
                Key Performance Indicators
              </h3>
              
              <div>
                <span className="text-xs text-slate-500 uppercase tracking-wider block">Efficiency Impact</span>
                <span className="text-lg font-semibold text-white mt-1 block">📈 {study.metrics.performance}</span>
              </div>

              <div>
                <span className="text-xs text-slate-500 uppercase tracking-wider block">Financial Savings</span>
                <span className="text-lg font-semibold text-white mt-1 block">💰 {study.metrics.costSavings}</span>
              </div>

              <div>
                <span className="text-xs text-slate-500 uppercase tracking-wider block">Operational Uptime</span>
                <span className="text-lg font-semibold text-white mt-1 block">⚙️ {study.metrics.uptime}</span>
              </div>

              <Link
                href="/#contact-form"
                className="w-full inline-block py-2.5 rounded bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-all duration-200 text-center"
              >
                Apply Solution for Your Business
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
