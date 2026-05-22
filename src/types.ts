/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type JobCategory = 
  | 'Tamil Nadu Government' 
  | 'Central Government' 
  | 'Banking' 
  | 'Private' 
  | 'Result' 
  | 'Admit Card';

export interface JobPost {
  id: string;
  title: string;
  category: JobCategory;
  department: string;
  postName: string;
  qualification: string;
  lastDate: string;
  applyLink: string;
  notificationLink: string;
  salary?: string;
  vacancies?: number;
  youtubeUrl?: string; // e.g. "https://www.youtube.com/embed/dQw4w9WgXcQ"
  description: string;
  featured: boolean;
  createdAt: string;
}

export interface StudyMaterial {
  id: string;
  title: string;
  description: string;
  price: number;
  durationDays: 30 | 60 | 90;
  pdfUrl: string;
  image: string;
  category: string;
}

export interface AffiliateProduct {
  id: string;
  title: string;
  image: string;
  price: string;
  rating: number;
  affiliateLink: string;
  store: 'Amazon' | 'Flipkart';
}

export interface Resume {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  title: string;
  education: Array<{
    school: string;
    degree: string;
    year: string;
    grade: string;
  }>;
  experience: Array<{
    company: string;
    role: string;
    duration: string;
    description: string;
  }>;
  skills: string[];
  template: 'Modern Minimal' | 'Classic Elegant' | 'Tech Professional';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
