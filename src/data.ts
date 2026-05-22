/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { JobPost, StudyMaterial, AffiliateProduct } from './types';

export const INITIAL_JOBS: JobPost[] = [
  {
    id: '1',
    title: 'TNPSC Group 4 Miscellaneous Posts Recruitment 2026',
    category: 'Tamil Nadu Government',
    department: 'Tamil Nadu Public Service Commission (TNPSC)',
    postName: 'Junior Assistant, Typist, VAO & Bill Collector',
    qualification: '10th Pass / SSLC with Typewriting proficiency',
    lastDate: '2026-06-30',
    applyLink: 'https://www.tnpsc.gov.in/english/apply_online.html',
    notificationLink: 'https://www.tnpsc.gov.in/static_pdf/document/english/Group-IV-2026.pdf',
    salary: 'Rs. 19,500 - Rs. 71,900 / Month',
    vacancies: 6244,
    youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'This is the official Tamil Nadu Government Group 4 Recruitment. Excellent opportunity for freshers after school education. Selection is based purely on the Written Examination with standard reservation benefits. Paper includes General Tamil/English and General Studies (Aptitude & Mental Ability).',
    featured: true,
    createdAt: '2026-05-20'
  },
  {
    id: '2',
    title: 'SSC CGL Tier 1 Examination 2026 for Officer Posts',
    category: 'Central Government',
    department: 'Staff Selection Commission (SSC)',
    postName: 'Assistant Section Officer (ASO), Inspector & Assistant',
    qualification: 'Any Bachelor Degree from a recognized University',
    lastDate: '2026-07-15',
    applyLink: 'https://ssc.gov.in/',
    notificationLink: 'https://ssc.gov.in/notice-board/cgl-2026-notif.pdf',
    salary: 'Rs. 44,900 - Rs. 1,42,400 / Month',
    vacancies: 8400,
    youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'Staff Selection Commission combined graduate level exam for high tier Central Government administration, tax inspection, excise, external affairs, and auditing. Selection comprises Tier-1 and Tier-2 Computer Based Examinations.',
    featured: true,
    createdAt: '2026-05-18'
  },
  {
    id: '3',
    title: 'SBI PO Recruitment 2026 - 2000 Probationary Officer Posts',
    category: 'Banking',
    department: 'State Bank of India (SBI)',
    postName: 'Probationary Officer (PO)',
    qualification: 'Graduation in any discipline',
    lastDate: '2026-06-12',
    applyLink: 'https://bank.sbi/careers',
    notificationLink: 'https://sbi.co.in/documents/po_recruitment_2026.pdf',
    salary: 'Rs. 41,960 - Rs. 63,840 / Month (Plus Allowances)',
    vacancies: 2000,
    youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'The State Bank of India invites online applications from Indian citizens for appointment of Probationary Officers. Highly competitive recruitment process involving Prelims, Mains, Psychometric test, and Group Exercise & Interview.',
    featured: true,
    createdAt: '2026-05-22'
  },
  {
    id: '4',
    title: 'Cognizant Off Campus Drive - Assistant Software Engineer',
    category: 'Private',
    department: 'Cognizant Technology Solutions (CTS)',
    postName: 'Programmer Analyst Trainee / Software Engineer',
    qualification: 'B.E / B.Tech / M.C.A / M.Sc (CS/IT) - 2025/2026 Batch',
    lastDate: '2026-06-25',
    applyLink: 'https://www.cognizant.com/careers',
    notificationLink: 'https://www.cognizant.com/careers',
    salary: 'Rs. 4.5 Lakhs - Rs. 5.2 Lakhs / Annum',
    vacancies: 450,
    description: 'Cognizant is hiring engineering brains with solid logical reasoning and basic programming skills (Java/Python/C++). Selection includes cognitive assessments, technical coding challenges, and professional panel interviews.',
    featured: false,
    createdAt: '2026-05-21'
  },
  {
    id: '5',
    title: 'TNPSC Group 2 Preliminary Examination Results 2026',
    category: 'Result',
    department: 'Tamil Nadu Public Service Commission',
    postName: 'Group II & IIA Services Answer Keys & Prelims Results',
    qualification: 'Degree Qualified candidates',
    lastDate: 'N/A',
    applyLink: 'https://www.tnpsc.gov.in/english/results.html',
    notificationLink: 'https://www.tnpsc.gov.in/static_pdf/document/result_group2_prelims2026.pdf',
    description: 'Check your shortlisting status for Group 2 Mains Exam. Cut-offs, merit lists, and marks of the preliminary candidates have been successfully released. Enter your register number to access your report card.',
    featured: false,
    createdAt: '2026-05-19'
  },
  {
    id: '6',
    title: 'Admit Card released for UPSC Civil Services Prelims 2026',
    category: 'Admit Card',
    department: 'Union Public Service Commission (UPSC)',
    postName: 'Civil Services Premium & Forest Services (Prelims) General Studies',
    qualification: 'Degree Candidates who applied',
    lastDate: '2026-06-05',
    applyLink: 'https://upsconline.nic.in/',
    notificationLink: 'https://upsconline.nic.in/admitcard/upsc_ias_prelims_2026.pdf',
    description: 'Candidates can now download their e-Admit card for UPSC Prelims 2026 using their Registration ID or Roll Number. Make sure to print the instruction guidelines and reach the centers by 8:30 AM.',
    featured: false,
    createdAt: '2026-05-15'
  },
  {
    id: '7',
    title: 'TNEB TANGEDCO Field Assistant & AE Vacancies',
    category: 'Tamil Nadu Government',
    department: 'Tamil Nadu Generation and Distribution Corporation Ltd',
    postName: 'Assistant Engineer (Electrical/Civil) & Field Assistant',
    qualification: 'Diploma or Degree in Electrical/Civil Engineering',
    lastDate: '2026-08-01',
    applyLink: 'https://www.tangedco.gov.in/',
    notificationLink: 'https://www.tangedco.gov.in/notif_AE2026.pdf',
    salary: 'Rs. 39,800 - Rs. 1,26,000 / Month',
    vacancies: 850,
    description: 'TNEB recruitment drives are starting again for technical posts in thermal, hydro stations, and regional electrical grids. Objective examination followed by document checking.',
    featured: true,
    createdAt: '2026-05-22'
  }
];

export const INITIAL_STUDY_MATERIALS: StudyMaterial[] = [
  {
    id: 'm1',
    title: 'TNPSC Group 4 Samacheer Kalvi Tamil Grammar & Literature Master Class PDF',
    description: 'Complete syllabus with interactive chapter-wise notes (Class 6th to 12th) containing 4500+ standard MCQ questions in Tamil. Curated by India 360 Education Experts.',
    price: 199,
    durationDays: 30,
    pdfUrl: 'https://www.example.com/mock-tnpsc-tamil.pdf',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=300',
    category: 'Tamil Nadu Exams'
  },
  {
    id: 'm2',
    title: 'SSC CGL Arithmetic, Tricks & Reasoning Mega Pack (3 Months Pass)',
    description: 'Boost your score in Tier-1 and Tier-2 tests. Shortcuts for Quantitative Aptitude, logical reasoning models, formula worksheets, and previous 5 years solved mock exams.',
    price: 299,
    durationDays: 90,
    pdfUrl: 'https://www.example.com/mock-ssc-math.pdf',
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=300',
    category: 'Central Govt Exams'
  },
  {
    id: 'm3',
    title: 'Banking Awareness & Industry Current Affairs PDF for SBI/IBPS 2026',
    description: 'Comprehensive static banking concept workbook, digital payment architectures, RBI monetary tools, and monthly current affairs with concise point-by-point tables.',
    price: 249,
    durationDays: 60,
    pdfUrl: 'https://www.example.com/mock-banking-aware.pdf',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=300',
    category: 'Banking Exams'
  }
];

export const INITIAL_AFFILIATE_PRODUCTS: AffiliateProduct[] = [
  {
    id: 'p1',
    title: 'Quantitative Aptitude for Competitive Examinations by Dr. R.S. Aggarwal (S. Chand Publisher)',
    image: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&q=80&w=300',
    price: 'Rs. 512',
    rating: 4.6,
    affiliateLink: 'https://www.amazon.in/Quantitative-Aptitude-Competitive-Examinations-Aggarwal/dp/9352530966',
    store: 'Amazon'
  },
  {
    id: 'p2',
    title: 'A Modern Approach to Verbal & Non-Verbal Reasoning by R.S. Aggarwal',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=300',
    price: 'Rs. 620',
    rating: 4.5,
    affiliateLink: 'https://www.flipkart.com/modern-approach-verbal-non-verbal-reasoning/p/itmdv9yexayz4fgh',
    store: 'Flipkart'
  },
  {
    id: 'p3',
    title: 'India 360 Jobs Special Group 4 General Tamil Objective Practice Workbook',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=300',
    price: 'Rs. 240',
    rating: 4.8,
    affiliateLink: 'https://www.amazon.in/',
    store: 'Amazon'
  }
];
