/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, ChevronLeft, ChevronRight, Quote, CheckCircle2 } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  achievement: string;
  quote: string;
  image: string;
  year: string;
}

const SUCCESS_STORIES: Testimonial[] = [
  {
    id: 1,
    name: "Karthik Rajan",
    role: "Village Administrative Officer (VAO)",
    achievement: "Cleared TNPSC Group 4 EXAM",
    year: "Batch of 2025",
    quote: "India 360 Jobs notifications were extremely on-time! The official Tamil Nadu government links and syllabus helper saved me weeks of manual search. Today I am proudly serving as a VAO!",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Assistant Section Officer (ASO)",
    achievement: "Cracked SSC CGL Officer Post",
    year: "Batch of 2026",
    quote: "Finding authentic updates for Central Government jobs is a big challenge. India 360 Jobs kept me on track with real syllabus PDFs and clear advice videos. Highly helpful platform!",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: 3,
    name: "Anjali Nair",
    role: "Probationary Officer (PO)",
    achievement: "Cleared State Bank of India (SBI) Exam",
    year: "Batch of 2025",
    quote: "The focused banking-specific materials in India 360 store are handpicked. I scored exceptionally well in my Mains, and the free CV builder helped me design my interview portfolio in minutes!",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: 4,
    name: "Rahul Verma",
    role: "Programmer Analyst",
    achievement: "Placed via Cognizant Off-Campus Drive",
    year: "Batch of 2026",
    quote: "I was looking for private technical career routes as well as government posts. This portal acts as a true bridge. I checked out the verified links here and cracked my recruitment rounds!",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200"
  }
];

export default function StudentQuotes() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('right');

  // Smooth auto scroll interval of 6.5s
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6500);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    setDirection('right');
    setCurrentIndex((prev) => (prev + 1) % SUCCESS_STORIES.length);
  };

  const handlePrev = () => {
    setDirection('left');
    setCurrentIndex((prev) => (prev - 1 + SUCCESS_STORIES.length) % SUCCESS_STORIES.length);
  };

  const active = SUCCESS_STORIES[currentIndex];

  return (
    <div className="w-full h-full flex flex-col justify-between p-5 bg-slate-900/60 rounded-2xl border border-white/10 select-none relative group overflow-hidden" id="student-quotes-panel">
      {/* Dynamic Saffron/Emerald Ambient glow in background */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/10 rounded-full filter blur-xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-emerald-500/10 rounded-full filter blur-xl pointer-events-none" />

      {/* Header section with badge */}
      <div className="flex items-center justify-between border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-orange-400" />
          <span className="text-xs sm:text-sm font-black text-slate-100 uppercase tracking-widest font-sans">
            Success Stories 🇮🇳
          </span>
        </div>
        <div className="text-[10px] sm:text-xs font-black text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5" /> Verified Placement
        </div>
      </div>

      {/* Slide Carousel section with high-contrast text */}
      <div className="relative flex-1 flex flex-col justify-center py-4 min-h-[140px] overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={{ opacity: 0, x: direction === 'right' ? 30 : -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction === 'right' ? -30 : 30 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="space-y-3.5 flex flex-col justify-between h-full"
          >
            {/* Quote body text - larger, highly readable */}
            <div className="relative">
              <Quote className="w-6 h-6 text-orange-400/20 absolute -top-2.5 -left-2.5" />
              <p className="text-sm sm:text-base text-slate-150 leading-relaxed font-semibold italic text-justify pl-3 pt-1">
                &ldquo;{active.quote}&rdquo;
              </p>
            </div>

            {/* Candidate Info Footer */}
            <div className="flex items-center gap-3.5 pt-2 border-t border-white/5">
              <img
                src={active.image}
                alt={active.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-orange-500 shadow-md flex-shrink-0"
              />
              <div className="min-w-0">
                <h4 className="text-sm sm:text-base font-black text-[#ffffff] tracking-wide truncate">
                  {active.name}
                </h4>
                <p className="text-xs font-black text-orange-400 uppercase tracking-widest truncate font-mono">
                  {active.achievement}
                </p>
                <p className="text-[11px] font-bold text-slate-400 tracking-wider truncate">
                  {active.role} &bull; <span className="text-[10px] font-mono text-emerald-400">{active.year}</span>
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Manual Controls Footer section */}
      <div className="flex items-center justify-between border-t border-white/5 pt-3">
        {/* Pagination Dots container */}
        <div className="flex gap-1.5">
          {SUCCESS_STORIES.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 'right' : 'left');
                setCurrentIndex(index);
              }}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                index === currentIndex ? 'w-5 bg-orange-500' : 'w-2 bg-slate-700 hover:bg-slate-500'
              }`}
              title={`View slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Carousel buttons */}
        <div className="flex gap-1">
          <button
            onClick={handlePrev}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer border border-white/5"
            title="Previous Success Story"
          >
            <ChevronLeft className="w-4.5 h-4.5" />
          </button>
          <button
            onClick={handleNext}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer border border-white/5"
            title="Next Success Story"
          >
            <ChevronRight className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
