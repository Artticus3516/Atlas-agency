import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import servicesData from '@/data/services.json';
import { Service } from '@/types';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = (servicesData as Service[]).find((s) => s.slug === slug);

  if (!service) {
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
            Atlas solutions | services
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl mt-2">
            {service.title}
          </h1>
          <p className="mt-4 text-lg text-slate-400 leading-relaxed">
            {service.description}
          </p>
        </div>

        {/* Content Body */}
        <div className="mt-8 space-y-8">
          <div>
            <h2 className="text-xl font-bold text-white mb-3">Service Overview</h2>
            <p className="text-slate-300 leading-relaxed">{service.longDescription}</p>
          </div>

          {/* Key Benefits */}
          <div>
            <h2 className="text-xl font-bold text-white mb-3">Key Business Benefits</h2>
            <ul className="space-y-3">
              {service.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start text-slate-300">
                  <span className="flex-shrink-0 h-5 w-5 text-blue-500 mr-3">✔️</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h2 className="text-xl font-bold text-white mb-3">Technologies Leveraged</h2>
            <div className="flex flex-wrap gap-2">
              {service.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded bg-[#111726] border border-slate-800 text-xs font-semibold text-slate-300 tracking-wide"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <div className="rounded-lg bg-gradient-to-r from-blue-950/20 to-slate-900 border border-slate-850 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-12">
            <div>
              <h3 className="text-lg font-bold text-white">Ready to scale your systems?</h3>
              <p className="text-xs text-slate-400 mt-1">Book an architectural consultation review with our specialists.</p>
            </div>
            <Link
              href="/#contact-form"
              className="inline-block px-5 py-2.5 rounded bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-all duration-200 text-center"
            >
              Request Call
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
