import React from 'react';
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import CaseStudies from "@/components/CaseStudies";
import ContactForm from "@/components/ContactForm";
import testimonialsData from "@/data/testimonials.json";
import { Testimonial } from "@/types";

export default function Home() {
  const testimonials: Testimonial[] = testimonialsData;

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <Services />
      <CaseStudies />

      {/* Testimonials Section */}
      <section className="py-20 bg-[#070a11] border-t border-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Trusted by B2B Innovators
            </h2>
            <p className="mt-4 text-base text-slate-400">
              Read how our IT infrastructure and cybersecurity operations help leading enterprises maintain performance and security compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-[#111726] border border-slate-800 rounded-lg p-6 flex flex-col justify-between"
              >
                <p className="text-sm text-slate-300 italic leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 border-t border-slate-800 pt-4">
                  <div className="font-semibold text-white text-sm">{t.author}</div>
                  <div className="text-xs text-slate-500">{t.role}, {t.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactForm />
    </div>
  );
}
