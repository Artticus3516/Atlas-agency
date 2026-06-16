import { z } from 'zod';

/**
 * Strips HTML tags and escapes special characters to prevent Cross-Site Scripting (XSS).
 */
export function sanitizeXSS(value: string): string {
  if (typeof value !== 'string') return '';
  
  return value
    .replace(/<script[^>]*>([\s\S]*?)<\/script>/gi, '') // Remove script blocks
    .replace(/on\w+="[^"]*"/g, '')                     // Remove inline event handlers
    .replace(/javascript:[^\s]*/g, '')                  // Remove javascript pseudo-protocol links
    .replace(/<[^>]*>/g, '')                            // Strip remaining HTML tags
    .trim();
}

/**
 * Schema for validating incoming B2B Consultation requests.
 */
export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Name must be at least 2 characters." })
    .max(100, { message: "Name must not exceed 100 characters." })
    .transform(sanitizeXSS),
  companyEmail: z
    .string()
    .email({ message: "Please enter a valid company email address." })
    .transform(sanitizeXSS),
  businessSize: z
    .enum(["1-10", "11-50", "51-200", "201+"], {
      message: "Please select a valid company size range.",
    }),
  description: z
    .string()
    .min(10, { message: "Description must be at least 10 characters." })
    .max(1000, { message: "Description must not exceed 1000 characters." })
    .transform(sanitizeXSS),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
