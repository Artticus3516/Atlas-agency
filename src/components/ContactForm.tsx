'use client';

import React, { useState } from 'react';
import { contactFormSchema, ContactFormData } from '@/utils/validation';
import { ZodError } from 'zod';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    companyEmail: '',
    businessSize: '1-10',
    description: '',
  });

  const [errors, setErrors] = useState<{ [key in keyof ContactFormData]?: string }>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [sanitizedPreview, setSanitizedPreview] = useState<ContactFormData | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when editing
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    try {
      // Parse & Sanitize inputs using Zod
      const parsedData = contactFormSchema.parse(formData);

      // Simulate API Submission
      await new Promise((resolve) => setTimeout(resolve, 800));

      setSanitizedPreview(parsedData);
      setSuccess(true);
      setFormData({
        name: '',
        companyEmail: '',
        businessSize: '1-10',
        description: '',
      });
    } catch (err) {
      if (err instanceof ZodError) {
        const formattedErrors: { [key in keyof ContactFormData]?: string } = {};
        err.issues.forEach((zodErr) => {
          if (zodErr.path[0]) {
            formattedErrors[zodErr.path[0] as keyof ContactFormData] = zodErr.message;
          }
        });
        setErrors(formattedErrors);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact-form" className="py-20 bg-[#070a11] border-t border-slate-900">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Book a B2B Consultation
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Submit your project details. All inputs are validated via Zod and sanitized against XSS injections.
          </p>
        </div>

        {success ? (
          <div className="rounded-lg bg-slate-900 border border-slate-800 p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-900/30 text-blue-500 mb-4">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Request Processed Safely!</h3>
            <p className="text-sm text-slate-400 mb-6">
              Our engineering team will review your business specifications and reply within 24 hours.
            </p>

            {sanitizedPreview && (
              <div className="text-left bg-[#111726] border border-slate-800 rounded p-4 text-xs font-mono">
                <div className="text-blue-400 font-semibold mb-2">🔒 XSS Sanitization Log:</div>
                <div><span className="text-slate-500">Name:</span> {sanitizedPreview.name}</div>
                <div><span className="text-slate-500">Email:</span> {sanitizedPreview.companyEmail}</div>
                <div><span className="text-slate-500">Company Size:</span> {sanitizedPreview.businessSize}</div>
                <div><span className="text-slate-500">Details:</span> {sanitizedPreview.description}</div>
              </div>
            )}

            <button
              onClick={() => {
                setSuccess(false);
                setSanitizedPreview(null);
              }}
              className="mt-6 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm font-semibold transition-colors"
            >
              Submit Another Request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 bg-[#111726] border border-slate-800 rounded-lg p-8">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-300">
                Contact Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="mt-2 block w-full rounded-md border border-slate-800 bg-[#0b0f19] px-4 py-2.5 text-slate-200 placeholder-slate-600 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 focus:outline-none transition-colors"
                placeholder="e.g. Rohan Deshmukh"
              />
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="companyEmail" className="block text-sm font-medium text-slate-300">
                Company Email Address
              </label>
              <input
                type="text"
                id="companyEmail"
                name="companyEmail"
                value={formData.companyEmail}
                onChange={handleChange}
                className="mt-2 block w-full rounded-md border border-slate-800 bg-[#0b0f19] px-4 py-2.5 text-slate-200 placeholder-slate-600 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 focus:outline-none transition-colors"
                placeholder="e.g. rohan@apexfintech.com"
              />
              {errors.companyEmail && <p className="mt-1 text-xs text-red-500">{errors.companyEmail}</p>}
            </div>

            {/* Company Size */}
            <div>
              <label htmlFor="businessSize" className="block text-sm font-medium text-slate-300">
                Company Size
              </label>
              <select
                id="businessSize"
                name="businessSize"
                value={formData.businessSize}
                onChange={handleChange}
                className="mt-2 block w-full rounded-md border border-slate-800 bg-[#0b0f19] px-4 py-2.5 text-slate-200 focus:border-blue-600 focus:outline-none transition-colors"
              >
                <option value="1-10">1-10 employees</option>
                <option value="11-50">11-50 employees</option>
                <option value="51-200">51-200 employees</option>
                <option value="201+">201+ employees</option>
              </select>
              {errors.businessSize && <p className="mt-1 text-xs text-red-500">{errors.businessSize}</p>}
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-slate-300">
                Project Requirements
              </label>
              <textarea
                id="description"
                name="description"
                rows={4}
                value={formData.description}
                onChange={handleChange}
                className="mt-2 block w-full rounded-md border border-slate-800 bg-[#0b0f19] px-4 py-2.5 text-slate-200 placeholder-slate-600 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 focus:outline-none transition-colors"
                placeholder="Briefly describe your requirements (e.g. migration, compliance audit)..."
              />
              {errors.description && <p className="mt-1 text-xs text-red-500">{errors.description}</p>}
            </div>

            {/* Submit */}
            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 disabled:opacity-50 transition-all duration-200 hover:shadow-[0_0_15px_rgba(37,99,235,0.4)]"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Processing Request...
                  </>
                ) : (
                  'Submit Request'
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
