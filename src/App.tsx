/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, Search, Globe, Play, Youtube, Award, 
  MapPin, Clock, ExternalLink, Calendar, GraduationCap, 
  FileText, ShieldCheck, Heart, User, CheckCircle, Database,
  ArrowLeftRight
} from 'lucide-react';

import { JobPost, StudyMaterial, AffiliateProduct, Resume, JobCategory } from './types';
import { INITIAL_JOBS, INITIAL_STUDY_MATERIALS, INITIAL_AFFILIATE_PRODUCTS } from './data';

// Component Imports
import Logo from './components/Logo';
import StudentQuotes from './components/StudentQuotes';
import ResumeBuilder from './components/ResumeBuilder';
import StorePanel from './components/StorePanel';
import AdminPanel from './components/AdminPanel';
import Chatbot from './components/Chatbot';

export default function App() {
  // Navigation
  const [activeSegment, setActiveSegment] = useState<'home' | 'store' | 'resume' | 'admin' | 'dashboard'>('home');

  // Core Databases (Synced with LocalStorage for reactive administration)
  const [jobs, setJobs] = useState<JobPost[]>([]);
  const [materials, setMaterials] = useState<StudyMaterial[]>([]);
  const [affiliates, setAffiliates] = useState<AffiliateProduct[]>([]);

  // User Context / Flow switcher
  const [user, setUser] = useState({
    name: 'Arun Kumar',
    email: 'arunkumar@gmail.com',
    isAdmin: false,
    purchasedMaterials: [] as string[],
    savedResumes: [] as Resume[]
  });

  // Home Filters
  const [selectedCategory, setSelectedCategory] = useState<JobCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Selected Job for drawer details / YouTube modal
  const [selectedJob, setSelectedJob] = useState<JobPost | null>(null);
  const [activeYoutubeVideo, setActiveYoutubeVideo] = useState<string | null>(null);

  // Load and cache state from localStorage on init
  useEffect(() => {
    // 1. Jobs Cache
    const cachedJobs = localStorage.getItem('i360_jobs');
    if (cachedJobs) {
      try { setJobs(JSON.parse(cachedJobs)); } catch(e) { setJobs(INITIAL_JOBS); }
    } else {
      setJobs(INITIAL_JOBS);
      localStorage.setItem('i360_jobs', JSON.stringify(INITIAL_JOBS));
    }

    // 2. Materials Cache
    const cachedMaterials = localStorage.getItem('i360_materials');
    if (cachedMaterials) {
      try { setMaterials(JSON.parse(cachedMaterials)); } catch(e) { setMaterials(INITIAL_STUDY_MATERIALS); }
    } else {
      setMaterials(INITIAL_STUDY_MATERIALS);
      localStorage.setItem('i360_materials', JSON.stringify(INITIAL_STUDY_MATERIALS));
    }

    // 3. Affiliates Cache
    const cachedAffiliates = localStorage.getItem('i360_affiliates');
    if (cachedAffiliates) {
      try { setAffiliates(JSON.parse(cachedAffiliates)); } catch(e) { setAffiliates(INITIAL_AFFILIATE_PRODUCTS); }
    } else {
      setAffiliates(INITIAL_AFFILIATE_PRODUCTS);
      localStorage.setItem('i360_affiliates', JSON.stringify(INITIAL_AFFILIATE_PRODUCTS));
    }

    // 4. User Stats Cache
    const cachedUser = localStorage.getItem('i360_user_meta');
    if (cachedUser) {
      try { setUser(JSON.parse(cachedUser)); } catch (e) { /* fallback */ }
    }
  }, []);

  // Helper syncers
  const syncJobs = (newJobs: JobPost[]) => {
    setJobs(newJobs);
    localStorage.setItem('i360_jobs', JSON.stringify(newJobs));
  };
  const syncMaterials = (newMats: StudyMaterial[]) => {
    setMaterials(newMats);
    localStorage.setItem('i360_materials', JSON.stringify(newMats));
  };
  const syncAffiliates = (newAffs: AffiliateProduct[]) => {
    setAffiliates(newAffs);
    localStorage.setItem('i360_affiliates', JSON.stringify(newAffs));
  };
  const syncUser = (newUser: typeof user) => {
    setUser(newUser);
    localStorage.setItem('i360_user_meta', JSON.stringify(newUser));
  };

  // Admin Actions
  const handleAddJob = (job: JobPost) => syncJobs([job, ...jobs]);
  const handleUpdateJob = (updated: JobPost) => syncJobs(jobs.map(j => j.id === updated.id ? updated : j));
  const handleDeleteJob = (id: string) => syncJobs(jobs.filter(j => j.id !== id));
  
  const handleAddMaterial = (mat: StudyMaterial) => syncMaterials([mat, ...materials]);
  const handleDeleteMaterial = (id: string) => syncMaterials(materials.filter(m => m.id !== id));
  
  const handleAddAffiliate = (af: AffiliateProduct) => syncAffiliates([af, ...affiliates]);
  const handleDeleteAffiliate = (id: string) => syncAffiliates(affiliates.filter(a => a.id !== id));

  // Candidate Actions
  const handlePurchaseMaterial = (id: string) => {
    if (user.purchasedMaterials.includes(id)) return;
    const updated = {
      ...user,
      purchasedMaterials: [...user.purchasedMaterials, id]
    };
    syncUser(updated);
  };

  const handleSaveResume = (resume: Resume) => {
    const existsIdx = user.savedResumes.findIndex(r => r.id === resume.id);
    let newResumes = [...user.savedResumes];
    if (existsIdx >= 0) {
      newResumes[existsIdx] = resume;
    } else {
      newResumes = [resume, ...newResumes];
    }
    syncUser({ ...user, savedResumes: newResumes });
  };

  const toggleFlow = () => {
    const nextAdmin = !user.isAdmin;
    syncUser({ ...user, isAdmin: nextAdmin });
    if (nextAdmin) {
      setActiveSegment('admin');
    } else {
      setActiveSegment('home');
    }
  };

  // Category & search filtering computations
  const primaryFilteredJobs = jobs.filter(jb => {
    const matchesCat = selectedCategory === 'All' || jb.category === selectedCategory;
    const matchesSearch = 
      jb.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      jb.postName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      jb.department.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const featuredJobs = jobs.filter(jb => jb.featured).slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between font-sans text-slate-800 antialiased selection:bg-orange-500 selection:text-white pb-10">
      
      {/* 1. TOP DYNAMIC PREMIUM NAVIGATION HEADER */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-slate-200/80 z-30 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-2 cursor-pointer transition-transform hover:scale-[1.01] active:scale-[0.99]" onClick={() => setActiveSegment('home')}>
            <Logo showSlogan={false} />
          </div>

          {/* Core Navigation Links - Seamless responsive scroll with hidden scrollbar */}
          <nav className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-2xl w-full md:w-auto overflow-x-auto scrollbar-none animate-[fadeIn_0.3s_ease]">
            {[
              { id: 'home', label: 'Home board', icon: <Briefcase className="w-4 h-4" /> },
              { id: 'store', label: 'Study materials', icon: <GraduationCap className="w-4 h-4" /> },
              { id: 'resume', label: 'Resume Builder', icon: <FileText className="w-4 h-4" /> },
              ...(user.isAdmin 
                ? [{ id: 'admin', label: 'Admin Panel', icon: <ShieldCheck className="w-4 h-4 text-orange-400" /> }] 
                : [{ id: 'dashboard', label: 'My profile', icon: <User className="w-4 h-4" /> }])
            ].map(tab => {
              const isActive = activeSegment === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSegment(tab.id as any)}
                  className={`py-2 px-3.5 sm:px-4.5 text-xs sm:text-sm font-black rounded-xl transition-all duration-300 outline-none cursor-pointer flex items-center gap-2 shrink-0 ${
                    isActive
                      ? 'bg-[#102a71] text-white shadow-md shadow-blue-900/15 scale-[1.02]'
                      : 'text-slate-650 hover:bg-slate-200/70 hover:text-slate-900'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* User & Admin role switcher header widget with custom accents */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-end sm:justify-start">
            <div className="text-right hidden lg:block select-none">
              <span className="text-[10px] font-black text-slate-400 block uppercase font-mono tracking-wider">Access Tier</span>
              <span className={`text-xs font-black px-2.5 py-0.5 rounded-full inline-block mt-0.5 border ${
                user.isAdmin 
                  ? 'bg-orange-50 text-orange-600 border-orange-200 shadow-xs' 
                  : 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-xs'
              }`}>
                {user.isAdmin ? 'Admin Console' : 'Aspirant Mode'}
              </span>
            </div>

            <button
              onClick={toggleFlow}
              className={`py-2 px-4 text-xs sm:text-sm font-black rounded-xl flex items-center gap-2 shadow-md transition-all active:scale-[0.97] duration-300 cursor-pointer ${
                user.isAdmin 
                  ? 'bg-gradient-to-r from-orange-600 to-amber-500 text-white hover:from-orange-700 hover:to-amber-600 border border-transparent shadow-orange-500/10'
                  : 'bg-gradient-to-r from-[#102a71] to-[#183c9c] text-white hover:from-[#0b1f55] hover:to-[#123080] border border-white/10 hover:shadow-blue-900/20'
              }`}
            >
              <ArrowLeftRight className="w-4 h-4 animate-pulse" />
              <span>{user.isAdmin ? "Switch to User" : "Login as Admin"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. MAIN CORE APPLICATION VIEWS LAYER */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-1">
        
        {/* ================= VIEW: HOMEPAGE BOARD ================= */}
        {activeSegment === 'home' && (
          <div className="space-y-10 animate-[fadeIn_0.4s_ease_out]">
            
            {/* HERO PANEL WITH EXTREMELY SOPHISTICATED 3D GLOBE ROW */}
            <div className="bg-gradient-to-br from-[#102a71] via-[#102a71]/95 to-slate-900 text-white rounded-3xl p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-lg relative overflow-hidden">
              
              {/* Background gradient rings */}
              <div className="absolute right-0 top-0 w-80 h-80 bg-orange-500 rounded-full filter blur-[120px] opacity-10" />
              <div className="absolute left-1/3 bottom-0 w-80 h-80 bg-emerald-500 rounded-full filter blur-[120px] opacity-10" />

              {/* Slogan & Intro details */}
              <div className="lg:col-span-7 space-y-6 select-none">
                <span className="inline-flex items-center gap-1.5 bg-orange-500 text-white text-xs sm:text-sm font-black tracking-widest px-4 py-1.5 rounded-full uppercase">
                  <Globe className="w-4 h-4 animate-spin" style={{ animationDuration: '6s' }} /> #1 Bharat Career Advisories
                </span>

                <h1 className="text-3xl md:text-5xl lg:text-6xl font-black font-sans tracking-tight leading-tight">
                  Sarkari Careers Made <span className="text-orange-400">Simple 360°</span>
                </h1>

                <p className="text-slate-100 text-sm md:text-base leading-relaxed max-w-xl text-justify font-medium">
                  Empowering millions of Tamil Nadu & central government aspirants with validated exam results, real-time admit cards, printable syllabus PDFs, and professional free CV designs. 
                </p>

                {/* Live YouTube and socials stats banner */}
                <div className="bg-white/10 backdrop-blur-md p-4.5 rounded-2xl border border-white/15 flex flex-wrap items-center gap-6 justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="p-3 bg-rose-500 text-white rounded-xl">
                      <Youtube className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                      <span className="text-xs font-black text-slate-300 uppercase tracking-widest block font-mono">India 360 YouTube</span>
                      <p className="text-lg sm:text-xl font-black text-white">2.4 Million <span className="text-emerald-450 text-base font-black">+</span></p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <div className="p-3 bg-emerald-500 text-white rounded-xl">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-black text-slate-300 uppercase tracking-widest block font-mono">Daily Placed</span>
                      <p className="text-lg sm:text-xl font-black text-white">150+ Candidates</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* INTEGRATED RESPONSIVE STUDENT SUCCESS STORIES CAROUSEL */}
              <div className="lg:col-span-5 min-h-[300px] md:h-80 bg-slate-950/40 rounded-2xl border border-white/10 p-1 overflow-hidden relative">
                <StudentQuotes />
              </div>
            </div>

            {/* FEATURED SECHION */}
            {featuredJobs.length > 0 && (
              <div className="space-y-6" id="featured-government-jobs">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-base sm:text-lg md:text-xl font-black text-[#102a71] uppercase tracking-wider flex items-center gap-2">
                    <Award className="w-6 h-6 text-orange-500 animate-pulse" /> Highly Recommended Live Careers
                  </h3>
                  <span className="text-sm font-extrabold text-slate-500 tracking-wider uppercase font-mono">Pinned live</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {featuredJobs.map((job, index) => {
                    const isSelected = selectedJob?.id === job.id;
                    const sequenceNumber = String(index + 1).padStart(2, '0');
                    return (
                      <div 
                        key={job.id} 
                        onClick={() => setSelectedJob(job)}
                        className={`p-6 sm:p-7 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-6 relative overflow-hidden ${
                          isSelected 
                            ? 'bg-gradient-to-br from-orange-50/90 via-orange-100/40 to-white border-orange-500 border-l-[10px] border-l-orange-500 shadow-[0_20px_40px_rgba(249,115,22,0.22)] ring-4 ring-orange-500/30 scale-[1.03]' 
                            : 'bg-white border-slate-200/90 shadow-md hover:border-orange-300 hover:shadow-lg hover:-translate-y-1'
                        }`}
                      >
                        {/* Selector indicator badge */}
                        {isSelected && (
                          <div className="absolute -top-1 -right-2 bg-orange-600 text-white font-black text-xs uppercase tracking-widest px-4 py-1.5 rounded-bl-xl shadow-md">
                            Selected Specs ✓
                          </div>
                        )}

                        <div className="space-y-5">
                          <div className="flex justify-between items-center flex-wrap gap-2">
                            <div className="flex items-center gap-2.5">
                              {/* Sequence Code */}
                              <span className={`font-mono text-sm font-black px-2.5 py-1 rounded-md transition-colors ${isSelected ? 'text-white bg-orange-600' : 'text-orange-700 bg-orange-100'}`}>
                                #{sequenceNumber}
                              </span>
                              <span className="bg-orange-100 text-orange-950 font-black text-xs uppercase tracking-wider py-1 px-3.5 rounded-full">
                                {job.category}
                              </span>
                            </div>
                            <span className="text-xs sm:text-sm text-slate-600 font-mono flex items-center gap-1.5 font-black">
                              <Clock className="w-4 h-4 text-rose-500" /> End: {job.lastDate}
                            </span>
                          </div>

                          <div className="space-y-2">
                            <span className="text-sm font-black text-[#102a71] uppercase tracking-widest block truncate">{job.department}</span>
                            <h4 className="font-extrabold text-slate-900 text-lg sm:text-xl leading-snug line-clamp-3">
                              {job.title}
                            </h4>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-slate-200 flex justify-between items-center">
                          <span className="text-sm font-bold text-slate-700">Total Vacancies: <strong className="text-slate-900 font-mono font-black text-base sm:text-lg">{job.vacancies || 'N/A'}</strong></span>
                          <span className={`text-xs sm:text-sm font-black flex items-center gap-1 ${isSelected ? 'text-orange-600' : 'text-emerald-700'}`}>
                            {isSelected ? 'Viewing specs details' : 'View Specs info'} <span className="ml-1 text-base font-black">→</span>
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SEARCH AND MAIN TABLE BASED JOB LISTING CONTAINER */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-md space-y-6">
              
              {/* Filter controls */}
              <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 border-b border-slate-150 pb-6">
                
                {/* Category filters */}
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { id: 'All', label: '📌 All Categories' },
                    { id: 'Tamil Nadu Government', label: '🏛️ Tamil Nadu Government' },
                    { id: 'Central Government', label: '🏛️ Central Government' },
                    { id: 'Banking', label: '💳 Banking' },
                    { id: 'Private', label: '💼 Private Jobs' },
                    { id: 'Result', label: '📢 Exam Results' },
                    { id: 'Admit Card', label: '🎫 Admit Cards' }
                  ].map(item => {
                    const isSelected = selectedCategory === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setSelectedCategory(item.id as any)}
                        className={`py-3 px-5 text-sm sm:text-base font-black rounded-xl transition-all duration-300 outline-none cursor-pointer border active:scale-95 ${
                          isSelected
                            ? 'bg-[#102a71] text-white border-[#102a71] shadow-md shadow-blue-900/10'
                            : 'bg-slate-100 text-slate-700 border-slate-200/80 hover:bg-slate-200 hover:text-slate-900'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                {/* Instant Search Bar */}
                <div className="relative w-full xl:w-96">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search designation, board, keys..."
                    className="pl-12 pr-4 py-3 text-base font-bold border border-slate-200 rounded-xl w-full focus:outline-none focus:border-[#102a71] shadow-md bg-slate-50/50"
                  />
                  <Search className="absolute left-4 top-3.5 w-5.5 h-5.5 text-slate-400" />
                </div>
              </div>

              {/* THE TABLE (Responsive, table-based job listings with row highlights) */}
              <div className="overflow-x-auto">
                {primaryFilteredJobs.length === 0 ? (
                  <div className="p-12 text-center text-slate-500 font-mono text-sm sm:text-base border border-dashed rounded-xl border-slate-200 bg-slate-50/30">
                    No listed career openings fit your current category or typed searches.
                  </div>
                ) : (
                  <table className="w-full text-left font-sans text-lg min-w-[800px]">
                    <thead>
                      <tr className="border-b border-slate-250 text-slate-700 font-black uppercase tracking-wider text-base select-none bg-slate-100/80">
                        <th className="py-4.5 px-5 text-[#102a71]">Board / Department</th>
                        <th className="py-4.5 px-5 text-[#102a71]">Primary Post Name</th>
                        <th className="py-4.5 px-4 text-[#102a71]">Qualifications</th>
                        <th className="py-4.5 px-4 text-[#102a71]">Last Apply Date</th>
                        <th className="py-4.5 px-4 text-center text-[#102a71]">Interactive Links</th>
                      </tr>
                    </thead>
                    <tbody>
                      {primaryFilteredJobs.map((jb, index) => {
                        const isSelectedRow = selectedJob?.id === jb.id;
                        return (
                          <tr 
                            key={jb.id} 
                            onClick={() => setSelectedJob(jb)}
                            className={`border-b transition-all duration-200 cursor-pointer ${
                              isSelectedRow 
                                ? 'bg-orange-50/70 hover:bg-orange-100/40 border-l-[8px] border-l-orange-500 shadow-md' 
                                : 'border-slate-150 hover:bg-slate-50/80'
                            }`}
                          >
                            <td className="py-5 px-5">
                              <span className="font-extrabold text-[#102a71] block truncate max-w-sm text-base sm:text-lg lg:text-xl">{jb.department}</span>
                              <span 
                                className={`text-sm sm:text-base italic block max-w-sm truncate mt-1.5 font-semibold ${isSelectedRow ? 'text-orange-650 font-black' : 'text-slate-600 group-hover:text-orange-600'}`}
                              >
                                {jb.title}
                              </span>
                            </td>
                            <td className="py-5 px-5 font-black text-slate-850 text-base sm:text-lg">{jb.postName}</td>
                            <td className="py-5 px-4">
                              <span className="bg-slate-100 border border-slate-200 text-slate-755 font-black px-4 py-2 rounded-lg text-sm sm:text-base inline-block">
                                {jb.qualification}
                              </span>
                            </td>
                            <td className="py-5 px-4 font-mono text-base sm:text-lg text-rose-600 font-extrabold">{jb.lastDate}</td>
                            <td className="py-5 px-4" onClick={(e) => e.stopPropagation()}>
                              <div className="flex flex-wrap items-center justify-center gap-2.5">
                                <button
                                  onClick={() => setSelectedJob(jb)}
                                  className={`font-black px-5 py-3 text-xs sm:text-sm rounded-xl transition-all duration-300 flex items-center gap-1.5 cursor-pointer shadow-md active:scale-[0.96] ${
                                    isSelectedRow 
                                      ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-orange-500/15 hover:shadow-orange-500/25 hover:scale-[1.02]' 
                                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900 border border-slate-200'
                                  }`}
                                >
                                  <span>View Specs</span>
                                </button>
                                
                                <a
                                  href={jb.applyLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="bg-gradient-to-r from-[#102a71] to-[#183c9c] hover:from-[#0c2057] hover:to-[#122f80] text-white font-black px-5 py-3 text-xs sm:text-sm rounded-xl transition-all duration-300 flex items-center gap-1.5 cursor-pointer shadow-md shadow-blue-900/10 hover:shadow-lg hover:shadow-blue-900/15 hover:scale-[1.02] active:scale-[0.96]"
                                >
                                  <span>Apply</span> 
                                  <ExternalLink className="w-4 h-4" />
                                </a>

                                {jb.youtubeUrl && (
                                  <button
                                    onClick={() => setActiveYoutubeVideo(jb.youtubeUrl || '')}
                                    className="bg-gradient-to-r from-rose-500 to-red-500 hover:from-rose-600 hover:to-red-600 text-white font-black px-5 py-3 text-xs sm:text-sm rounded-xl transition-all duration-300 flex items-center gap-1.5 cursor-pointer shadow-md shadow-rose-500/10 hover:shadow-rose-500/20 hover:scale-[1.02] active:scale-[0.96]"
                                    title="Play Advisory Video"
                                  >
                                    <Play className="w-4 h-4 fill-white text-white" /> 
                                    <span>Advisory Video</span>
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW: STUDY STORE ================= */}
        {activeSegment === 'store' && (
          <StorePanel 
            materials={materials}
            affiliates={affiliates}
            purchasedMaterialIds={user.purchasedMaterials}
            onPurchaseMaterial={handlePurchaseMaterial}
          />
        )}

        {/* ================= VIEW: PREMIUM RESUME BUILDER ================= */}
        {activeSegment === 'resume' && (
          <ResumeBuilder 
            onSaveResume={handleSaveResume}
            savedResumes={user.savedResumes}
            userEmail={user.email}
          />
        )}

        {/* ================= VIEW: USER PROFILE DASHBOARD ================= */}
        {activeSegment === 'dashboard' && (
          <div className="space-y-8 animate-[fadeIn_0.5s_ease_out]">
            
            {/* Top Interactive Profile Card Banner */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#102a71] to-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-white/10 shadow-xl">
              <div className="absolute right-0 top-0 w-64 h-64 bg-orange-500 rounded-full filter blur-[100px] opacity-10 pointer-events-none" />
              <div className="absolute left-1/4 bottom-0 w-64 h-64 bg-emerald-500 rounded-full filter blur-[100px] opacity-10 pointer-events-none" />
              
              <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-orange-500 via-amber-500 to-yellow-400 p-0.5 shadow-xl ring-4 ring-white/10">
                      <div className="w-full h-full rounded-2xl bg-[#102a71] flex items-center justify-center font-black text-2xl text-white">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    </div>
                    <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-1 rounded-lg shadow-md border-2 border-[#102a71]">
                      <CheckCircle className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                      <h3 className="text-xl sm:text-2xl font-black font-sans tracking-tight">{user.name}</h3>
                      <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                        Verified Aspirant
                      </span>
                    </div>
                    <p className="text-slate-300 text-sm font-semibold flex items-center justify-center sm:justify-start gap-1.5">
                      <span className="font-mono">{user.email}</span>
                      <span className="text-white/20">•</span>
                      <span className="text-orange-400 font-bold">TNPSC / UPSC Track</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap justify-center items-center gap-4 w-full md:w-auto">
                  <div className="bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/15 text-center shrink-0 min-w-[120px]">
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest block font-mono">My Saved Resumes</span>
                    <p className="text-xl font-black text-orange-400 mt-1">{user.savedResumes.length}</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/15 text-center shrink-0 min-w-[120px]">
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest block font-mono">Subscribed PDFs</span>
                    <p className="text-xl font-black text-emerald-400 mt-1">{user.purchasedMaterials.length}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Double Grid Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Box 1: Subscribed Study Guides */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-orange-100 text-orange-600 rounded-xl">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-black text-slate-900 text-base">Active Study Prep Subscriptions</h4>
                      <p className="text-xs text-slate-500">Guides validated and unlocked for self-solved study rooms.</p>
                    </div>
                  </div>
                  <span className="bg-orange-100 text-orange-850 text-xs font-black px-2.5 py-0.5 rounded-full font-mono">
                    {user.purchasedMaterials.length} Modules
                  </span>
                </div>

                {user.purchasedMaterials.length === 0 ? (
                  <div className="text-center py-12 px-6 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50 space-y-3">
                    <div className="mx-auto w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                      <GraduationCap className="w-6 h-6 animate-pulse" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-black text-slate-700">No guides active yet</p>
                      <p className="text-xs text-slate-500 max-w-xs mx-auto">Visit our Study Materials Store to unlock comprehensive guides, syllabi, past papers and solve sheets.</p>
                    </div>
                    <button
                      onClick={() => setActiveSegment('store')}
                      className="inline-flex items-center gap-1.5 bg-[#102a71] hover:bg-blue-950 text-white font-black text-xs px-4 py-2 rounded-xl transition-all shadow-sm cursor-pointer hover:scale-[1.01]"
                    >
                      Browse Store Catalog →
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4.5">
                    {user.purchasedMaterials.map(id => {
                      const mat = materials.find(m => m.id === id);
                      if (!mat) return null;
                      return (
                        <div key={id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row justify-between sm:items-center gap-4 transition-all hover:bg-white hover:shadow-md hover:border-orange-200 group">
                          <div className="space-y-1">
                            <span className="bg-slate-200 text-slate-700 font-black text-[9px] uppercase tracking-wider px-2 py-0.5 rounded font-mono">
                              {mat.category}
                            </span>
                            <h5 className="text-sm font-black text-slate-800 leading-snug group-hover:text-[#102a71]">{mat.title}</h5>
                            <span className="text-[10px] text-slate-400 font-mono block">Premium Access (30 Days Unlimited)</span>
                          </div>
                          
                          <button
                            onClick={() => setActiveSegment('store')}
                            className="bg-gradient-to-r from-[#102a71] to-[#183c9c] text-white font-black text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl transition-all shadow-md group-hover:shadow-blue-900/10 cursor-pointer flex items-center justify-center gap-1.5 active:scale-95"
                          >
                            <span>Open Reader</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Box 2: Drafted CV Resumes */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-emerald-100 text-emerald-600 rounded-xl">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-black text-slate-900 text-base">My Saved CV Documents</h4>
                      <p className="text-xs text-slate-500 font-medium">Free downloadable professional resumes ready to modify.</p>
                    </div>
                  </div>
                  <span className="bg-emerald-100 text-emerald-800 text-xs font-black px-2.5 py-0.5 rounded-full font-mono">
                    {user.savedResumes.length} Drafts
                  </span>
                </div>

                {user.savedResumes.length === 0 ? (
                  <div className="text-center py-12 px-6 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50 space-y-3">
                    <div className="mx-auto w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-black text-slate-700">No resumes saved yet</p>
                      <p className="text-xs text-slate-500 max-w-xs mx-auto">Create and style your professional bio-data with our free Live Resume Builder.</p>
                    </div>
                    <button
                      onClick={() => setActiveSegment('resume')}
                      className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs px-4 py-2 rounded-xl transition-all shadow-sm cursor-pointer hover:scale-[1.01]"
                    >
                      Launch CV Builder +
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4.5">
                    {user.savedResumes.map((resValue, idx) => (
                      <div key={resValue.id || idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row justify-between sm:items-center gap-4 transition-all hover:bg-white hover:shadow-md hover:border-emerald-200 group">
                        <div className="space-y-1">
                          <h5 className="text-sm font-black text-slate-800 leading-snug">{resValue.fullName}</h5>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="bg-[#102a71]/10 text-[#102a71] text-[9px] font-black uppercase tracking-wide px-2 py-0.5 rounded">
                              {resValue.template.replace('-', ' ')}
                            </span>
                            <span className="text-[10px] text-slate-450 font-mono tracking-tight font-semibold">
                              {resValue.skills.length} skills listed • {resValue.experience.length} roles
                            </span>
                          </div>
                        </div>
                        
                        <button
                          onClick={() => setActiveSegment('resume')}
                          className="bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white font-black text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl transition-all shadow-md group-hover:shadow-emerald-900/10 cursor-pointer flex items-center justify-center gap-1.5 active:scale-95"
                        >
                          <span>Edit Resume</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* ================= VIEW: MANAGING ADMINISTRATION ================= */}
        {activeSegment === 'admin' && user.isAdmin && (
          <AdminPanel
            jobs={jobs}
            materials={materials}
            affiliates={affiliates}
            onAddJob={handleAddJob}
            onUpdateJob={handleUpdateJob}
            onDeleteJob={handleDeleteJob}
            onAddMaterial={handleAddMaterial}
            onDeleteMaterial={handleDeleteMaterial}
            onAddAffiliate={handleAddAffiliate}
            onDeleteAffiliate={handleDeleteAffiliate}
          />
        )}
      </main>

      {/* 3. DOCK FLOATING CHAT ASSISTANT ON BOTTOM RIGHT */}
      <Chatbot />

      {/* 4. MODALS & IN-FRAME OVERLAYS */}
      
      {/* Dynamic Job Specifications Drawer overlay */}
      <AnimatePresence>
        {selectedJob && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-end z-50">
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="bg-white max-w-lg w-full h-full shadow-2xl p-6 sm:p-8 overflow-y-auto flex flex-col justify-between"
            >
              <div className="space-y-6">
                {/* Header closing block */}
                <div className="flex justify-between items-start border-b pb-4">
                  <div>
                    <span className="bg-orange-500 text-white font-extrabold text-xs sm:text-sm uppercase tracking-widest px-3.5 py-1.5 rounded-sm">
                      {selectedJob.category}
                    </span>
                    <span className="text-slate-500 text-xs sm:text-sm font-semibold font-mono block mt-2">Listed: {selectedJob.createdAt}</span>
                  </div>
                  <button 
                    onClick={() => setSelectedJob(null)}
                    className="font-black text-slate-500 hover:text-slate-800 text-2xl w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
                  >
                    ×
                  </button>
                </div>

                {/* Job Info Body */}
                <div className="space-y-5">
                  <span className="text-xs sm:text-sm font-black text-slate-500 uppercase tracking-widest block font-mono">{selectedJob.department}</span>
                  <h3 className="font-extrabold text-slate-800 text-lg sm:text-xl leading-snug">{selectedJob.title}</h3>

                  <div className="grid grid-cols-2 gap-4 py-2">
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 shadow-xs">
                      <span className="text-xs font-bold text-slate-400 uppercase block font-mono mb-1">Job Designation</span>
                      <span className="text-sm sm:text-base font-black text-slate-800">{selectedJob.postName}</span>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 shadow-xs">
                      <span className="text-xs font-bold text-slate-400 uppercase block font-mono mb-1">Qualification</span>
                      <span className="text-sm sm:text-base font-extrabold text-[#102a71]">{selectedJob.qualification}</span>
                    </div>
                    {selectedJob.salary && (
                      <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 shadow-xs">
                        <span className="text-xs font-bold text-slate-400 uppercase block font-mono mb-1">Salary Package</span>
                        <span className="text-sm sm:text-base font-bold text-emerald-600">{selectedJob.salary}</span>
                      </div>
                    )}
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 shadow-xs">
                      <span className="text-xs font-bold text-rose-500 uppercase block font-mono mb-1">Last Apply Date</span>
                      <span className="text-sm sm:text-base font-extrabold text-rose-650 font-mono">{selectedJob.lastDate}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs sm:text-sm font-black text-[#102a71] uppercase tracking-wider block">Official Syllabus & Details</span>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed text-justify font-medium">{selectedJob.description}</p>
                  </div>

                  {selectedJob.youtubeUrl && (
                    <div className="pt-2 space-y-2">
                      <span className="text-xs sm:text-sm font-black text-rose-500 uppercase tracking-wider block flex items-center gap-1.5">
                        <Youtube className="w-5 h-5" /> YouTube Syllabus Advisory
                      </span>
                      {/* Embedded custom video inside the drawer details page */}
                      <div className="aspect-video w-full rounded-2xl overflow-hidden border shadow-sm">
                        <iframe
                           title="India 360 Syllabus Video"
                           src={selectedJob.youtubeUrl}
                           className="w-full h-full"
                           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                           allowFullScreen
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Action buttons footer */}
              <div className="pt-6 border-t flex flex-col sm:flex-row gap-3">
                <a
                  href={selectedJob.notificationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 border border-slate-200 hover:bg-slate-50 text-slate-700 font-extrabold text-sm py-3 rounded-xl text-center flex items-center justify-center gap-2 transition-all shadow-xs"
                >
                  <FileText className="w-4.5 h-4.5 text-orange-500" /> Notification Link
                </a>
                
                <a
                  href={selectedJob.applyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#102a71] hover:bg-blue-900 text-white font-extrabold text-sm py-3 rounded-xl text-center flex items-center justify-center gap-2 transition-all shadow-xs"
                >
                  Apply Online Now <ExternalLink className="w-4.5 h-4.5" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Full-screen Youtube Video advisory dedicated lightbox player */}
      <AnimatePresence>
        {activeYoutubeVideo && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-950 rounded-2xl border border-slate-800 max-w-3xl w-full overflow-hidden shadow-2xl relative"
            >
              <button
                onClick={() => setActiveYoutubeVideo(null)}
                className="absolute top-4 right-4 bg-black/60 hover:bg-black/85 text-white font-bold w-10 h-10 rounded-full flex items-center justify-center z-20"
              >
                ×
              </button>
              <div className="aspect-video w-full">
                <iframe
                  title="Sarkari Exams Prep Video Player"
                  src={activeYoutubeVideo}
                  className="w-full h-full block"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-4 bg-slate-900 text-white text-[11px] font-mono text-center flex items-center justify-center gap-1.5 border-t border-slate-800">
                <Youtube className="w-4 h-4 text-rose-500" /> Playing live from &ldquo;India 360 Jobs&rdquo; Careers Channel. Subscribe for daily alerts!
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Global simplified visual professional footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200 pt-6 mt-10 text-center font-mono text-[10px] text-slate-400 flex flex-col sm:flex-row justify-between items-center gap-3">
        <span className="flex items-center gap-1">
          <ShieldCheck className="w-4 h-4 text-emerald-500" /> All Rights Reserved &copy; 2026 India 360 Jobs Portal.
        </span>
        <span className="flex items-center gap-1">
          Made in India with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for National Career Progression.
        </span>
      </footer>
    </div>
  );
}
