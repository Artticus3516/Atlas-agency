export interface Service {
  slug: string;
  title: string;
  icon: string;
  description: string;
  longDescription: string;
  benefits: string[];
  techStack: string[];
}

export interface CaseStudy {
  id: string;
  client: string;
  title: string;
  category: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: {
    costSavings: string;
    performance: string;
    uptime: string;
  };
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface AgencyInfo {
  agencyName: string;
  tagline: string;
  metaDescription: string;
  contactEmail: string;
  phone: string;
  address: string;
  foundedYear: number;
}
