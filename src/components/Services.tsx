'use client';

import React from 'react';
import Link from 'next/link';
import servicesData from '@/data/services.json';
import { Service } from '@/types';

// Simple SVG icon selector matching services.json schema
function renderIcon(iconName: string) {
  const baseClass = "h-8 w-8 text-blue-500";
  switch (iconName) {
    case 'cloud':
      return (
        <svg className={baseClass} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
        </svg>
      );
    case 'shield':
      return (
        <svg className={baseClass} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      );
    case 'integration':
      return (
        <svg className={baseClass} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75L16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
        </svg>
      );
    case 'consulting':
    default:
      return (
        <svg className={baseClass} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
        </svg>
      );
  }
}

export default function Services() {
  const services: Service[] = servicesData;

  return (
    <section id="services" className="py-20 bg-[#070a11] border-t border-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            IT Solutions Built for Scaling
          </h2>
          <p className="mt-4 text-base text-slate-400">
            We architect robust systems, secure client data under strict protection regulations, and integrate custom endpoints.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div
              key={service.slug}
              className="bg-[#111726] border border-slate-800 rounded-lg p-6 flex flex-col justify-between transition-all duration-300 hover:border-blue-600 hover:-translate-y-1"
            >
              <div>
                <div className="mb-4 inline-block p-3 rounded-lg bg-blue-950/40">
                  {renderIcon(service.icon)}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
                <p className="text-sm text-slate-400 mb-6 line-clamp-3">{service.description}</p>
              </div>
              <Link
                href={`/services/${service.slug}`}
                className="text-sm font-semibold text-blue-500 hover:text-blue-400 flex items-center group transition-colors"
              >
                Learn More
                <svg
                  className="ml-1 h-4 w-4 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                >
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
