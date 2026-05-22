/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, Plus, Trash2, Printer, CheckCircle, CreditCard, 
  Sparkles, Award, User, GraduationCap, Briefcase, Key 
} from 'lucide-react';
import { Resume } from '../types';

interface ResumeBuilderProps {
  onSaveResume: (resume: Resume) => void;
  savedResumes: Resume[];
  userEmail: string;
}

const DEFAULT_RESUME: Resume = {
  id: '',
  fullName: 'Arun Kumar',
  email: 'arunkumar@gmail.com',
  phone: '+91 98765 43210',
  location: 'Chennai, Tamil Nadu',
  summary: 'Dedicated and result-oriented Bachelor of Engineering graduate seeking an entry-level position in public administration or private tech sector. Strong command of analytical mathematics, reasoning skills, and computer applications with a passion for continuous learning.',
  title: 'Junior Software Engineer / Administrative Associate Candidate',
  education: [
    { school: 'Anna University, Chennai', degree: 'B.E. Computer Science & Engineering', year: '2022 - 2026', grade: '8.2 CGPA' }
  ],
  experience: [
    { company: 'India 360 Systems', role: 'Technical Intern', duration: '3 Months (2025)', description: 'Assisted in building responsive web panels. Resolved active UI bug reports, and drafted software configuration guidelines.' }
  ],
  skills: ['ReactJS', 'Tailwind CSS', 'SQL Database', 'Logical Reasoning', 'Quantitative Aptitude'],
  template: 'Modern Minimal'
};

export default function ResumeBuilder({ onSaveResume, savedResumes, userEmail }: ResumeBuilderProps) {
  const [resumeData, setResumeData] = useState<Resume>({ ...DEFAULT_RESUME, id: Date.now().toString() });
  const [skillInput, setSkillInput] = useState('');
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [showCheckout, setShowCheckout] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card'>('upi');
  const [upiId, setUpiId] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [customNotify, setCustomNotify] = useState<string | null>(null);

  // Load latest or saved resume from localStorage on mount
  useEffect(() => {
    const cached = localStorage.getItem('i360_draft_resume');
    if (cached) {
      try {
        setResumeData(JSON.parse(cached));
      } catch (e) {
        // ignore
      }
    }
  }, []);

  // Sync draft to local storage on edits
  const updateData = (updated: Partial<Resume>) => {
    const newData = { ...resumeData, ...updated };
    setResumeData(newData);
    localStorage.setItem('i360_draft_resume', JSON.stringify(newData));
  };

  const handleAddEducation = () => {
    updateData({
      education: [...resumeData.education, { school: '', degree: '', year: '', grade: '' }]
    });
  };

  const handleUpdateEducation = (index: number, field: string, val: string) => {
    const updated = [...resumeData.education];
    updated[index] = { ...updated[index], [field]: val };
    updateData({ education: updated });
  };

  const handleRemoveEducation = (index: number) => {
    const updated = resumeData.education.filter((_, i) => i !== index);
    updateData({ education: updated });
  };

  const handleAddExperience = () => {
    updateData({
      experience: [...resumeData.experience, { company: '', role: '', duration: '', description: '' }]
    });
  };

  const handleUpdateExperience = (index: number, field: string, val: string) => {
    const updated = [...resumeData.experience];
    updated[index] = { ...updated[index], [field]: val };
    updateData({ experience: updated });
  };

  const handleRemoveExperience = (index: number) => {
    const updated = resumeData.experience.filter((_, i) => i !== index);
    updateData({ experience: updated });
  };

  const handleAddSkill = () => {
    if (!skillInput.trim()) return;
    if (resumeData.skills.includes(skillInput.trim())) return;
    updateData({
      skills: [...resumeData.skills, skillInput.trim()]
    });
    setSkillInput('');
  };

  const handleRemoveSkill = (skill: string) => {
    updateData({
      skills: resumeData.skills.filter(s => s !== skill)
    });
  };

  const handleSave = () => {
    onSaveResume(resumeData);
    setCustomNotify('Resume Saved Successfully to Your Account! ✓');
    setTimeout(() => setCustomNotify(null), 3000);
  };

  const loadSaved = (saved: Resume) => {
    setResumeData({ ...saved });
    updateData(saved);
  };

  // Payment checkout logic
  const triggerPayment = () => {
    if (isPaid) {
      window.print();
      return;
    }
    setShowCheckout(true);
  };

  const handleProcessCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessingPayment(true);
    setTimeout(() => {
      setIsProcessingPayment(false);
      setIsPaid(true);
      setShowCheckout(false);
      setCustomNotify('Payment Verified! Resume Unlocked for PDF Generation ✓');
      setTimeout(() => setCustomNotify(null), 3000);
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="resume-builder-section">
      {/* Alert Notification */}
      <AnimatePresence>
        {customNotify && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-4 z-50 bg-[#102a71] text-white py-3 px-6 rounded-lg shadow-xl border border-orange-400 flex items-center gap-2 text-sm font-semibold"
          >
            <Sparkles className="w-5 h-5 text-orange-400" />
            {customNotify}
          </motion.div>
        )}
      </AnimatePresence>

      {/* LEFT FORM COLUMN (lg:5 cols) */}
      <div className="lg:col-span-5 space-y-6">
        {/* Templates Selector */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <h3 className="font-bold text-slate-800 text-sm mb-3 flex items-center gap-1.5 font-sans">
            <Sparkles className="w-4 h-4 text-orange-500" /> Choose Professional template
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {(['Modern Minimal', 'Classic Elegant', 'Tech Professional'] as const).map(t => (
              <button
                key={t}
                onClick={() => updateData({ template: t })}
                className={`py-2 px-1 text-xs font-bold rounded-lg transition-all ${
                  resumeData.template === t 
                    ? 'bg-[#102a71] text-white shadow-xs' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {savedResumes.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-100">
              <span className="text-[11px] font-bold text-slate-400 block mb-2 uppercase">Load Saved Resumes</span>
              <div className="flex flex-wrap gap-2">
                {savedResumes.map((r, i) => (
                  <button
                    key={r.id || i}
                    onClick={() => loadSaved(r)}
                    className="bg-slate-50 hover:bg-slate-100 text-[11px] font-medium text-[#102a71] border border-slate-200 px-2.5 py-1 rounded flex items-center gap-1"
                  >
                    <FileText className="w-3 h-3 text-orange-500" /> {r.fullName || `Resume ${i + 1}`}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Mobile toggle tabs for edit vs preview */}
        <div className="flex bg-slate-100 p-1 rounded-lg lg:hidden">
          <button 
            type="button"
            onClick={() => setActiveTab('edit')}
            className={`flex-1 py-2 text-xs font-bold rounded-md ${activeTab === 'edit' ? 'bg-white shadow-xs text-[#102a71]' : 'text-slate-500'}`}
          >
            Edit Form
          </button>
          <button 
            type="button"
            onClick={() => setActiveTab('preview')}
            className={`flex-1 py-2 text-xs font-bold rounded-md ${activeTab === 'preview' ? 'bg-white shadow-xs text-[#102a71]' : 'text-slate-500'}`}
          >
            Live HTML Preview
          </button>
        </div>

        {/* Form Body */}
        <div className={`${activeTab === 'edit' ? 'block' : 'hidden lg:block'} space-y-6 max-h-[70vh] overflow-y-auto pr-1`}>
          {/* SECTION 1: Personal Info */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
            <span className="text-xs font-black text-[#102a71] uppercase tracking-wider block border-b pb-2 flex items-center gap-2">
              <User className="w-4 h-4 text-orange-500" /> 1. Personal Information
            </span>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Full Name</label>
                <input
                  type="text"
                  value={resumeData.fullName}
                  onChange={e => updateData({ fullName: e.target.value })}
                  placeholder="e.g. Arun Kumar"
                  className="w-full text-xs font-medium border border-slate-200 p-2.5 rounded-lg focus:outline-none focus:border-[#102a71]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Professional Title</label>
                <input
                  type="text"
                  value={resumeData.title}
                  onChange={e => updateData({ title: e.target.value })}
                  placeholder="e.g. Junior Systems Associate"
                  className="w-full text-xs font-medium border border-slate-200 p-2.5 rounded-lg focus:outline-none focus:border-[#102a71]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Email</label>
                <input
                  type="email"
                  value={resumeData.email}
                  onChange={e => updateData({ email: e.target.value })}
                  placeholder="arun@gmail.com"
                  className="w-full text-xs font-medium border border-slate-200 p-2.5 rounded-lg focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Phone</label>
                <input
                  type="text"
                  value={resumeData.phone}
                  onChange={e => updateData({ phone: e.target.value })}
                  placeholder="+91 90000 00000"
                  className="w-full text-xs font-medium border border-slate-200 p-2.5 rounded-lg focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Location</label>
                <input
                  type="text"
                  value={resumeData.location}
                  onChange={e => updateData({ location: e.target.value })}
                  placeholder="e.g. Chennai"
                  className="w-full text-xs font-medium border border-slate-200 p-2.5 rounded-lg focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Professional Summary</label>
              <textarea
                value={resumeData.summary}
                onChange={e => updateData({ summary: e.target.value })}
                rows={3}
                placeholder="Brief summary of your educational background and skillsets..."
                className="w-full text-xs font-medium border border-slate-200 p-2.5 rounded-lg focus:outline-none"
              />
            </div>
          </div>

          {/* SECTION 2: Education */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
            <span className="text-xs font-black text-[#102a71] uppercase tracking-wider block border-b pb-2 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-orange-500" /> 2. Education Block
              </span>
              <button 
                type="button" 
                onClick={handleAddEducation}
                className="text-[10px] bg-sky-50 text-[#102a71] hover:bg-sky-100 font-bold px-2 py-1 rounded flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </span>

            {resumeData.education.map((edu, idx) => (
              <div key={idx} className="p-3 border border-slate-100 bg-slate-50 rounded-lg relative space-y-2">
                {resumeData.education.length > 1 && (
                  <button 
                    type="button"
                    onClick={() => handleRemoveEducation(idx)}
                    className="absolute top-2 right-2 text-rose-500 hover:text-rose-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">School / Institute</label>
                  <input
                    type="text"
                    value={edu.school}
                    onChange={e => handleUpdateEducation(idx, 'school', e.target.value)}
                    placeholder="e.g. Anna University"
                    className="w-full text-xs font-medium bg-white border border-slate-200 p-2 rounded focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Degree / Course</label>
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={e => handleUpdateEducation(idx, 'degree', e.target.value)}
                      placeholder="e.g. B.E. Computer Science"
                      className="w-full text-xs font-medium bg-white border border-slate-200 p-2 rounded focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Year / Session</label>
                    <input
                      type="text"
                      value={edu.year}
                      onChange={e => handleUpdateEducation(idx, 'year', e.target.value)}
                      placeholder="e.g. 2022 - 2026"
                      className="w-full text-xs font-medium bg-white border border-slate-200 p-2 rounded focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Marks / Grade</label>
                  <input
                    type="text"
                    value={edu.grade}
                    onChange={e => handleUpdateEducation(idx, 'grade', e.target.value)}
                    placeholder="e.g. 8.2 CGPA or 85%"
                    className="w-full text-xs font-medium bg-white border border-slate-200 p-2 rounded focus:outline-none"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* SECTION 3: Experience */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
            <span className="text-xs font-black text-[#102a71] uppercase tracking-wider block border-b pb-2 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-orange-500" /> 3. Experience & Internships
              </span>
              <button 
                type="button" 
                onClick={handleAddExperience}
                className="text-[10px] bg-sky-50 text-[#102a71] hover:bg-sky-100 font-bold px-2 py-1 rounded flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </span>

            {resumeData.experience.map((exp, idx) => (
              <div key={idx} className="p-3 border border-slate-100 bg-slate-50 rounded-lg relative space-y-2">
                {resumeData.experience.length > 1 && (
                  <button 
                    type="button"
                    onClick={() => handleRemoveExperience(idx)}
                    className="absolute top-2 right-2 text-rose-500 hover:text-rose-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Company / Organization</label>
                    <input
                      type="text"
                      value={exp.company}
                      onChange={e => handleUpdateExperience(idx, 'company', e.target.value)}
                      placeholder="e.g. India 360 Systems"
                      className="w-full text-xs font-medium bg-white border border-slate-200 p-2 rounded focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Job Role / Project Name</label>
                    <input
                      type="text"
                      value={exp.role}
                      onChange={e => handleUpdateExperience(idx, 'role', e.target.value)}
                      placeholder="e.g. Technical Intern"
                      className="w-full text-xs font-medium bg-white border border-slate-200 p-2 rounded focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Duration</label>
                  <input
                    type="text"
                    value={exp.duration}
                    onChange={e => handleUpdateExperience(idx, 'duration', e.target.value)}
                    placeholder="e.g. June 2025 - August 2025"
                    className="w-full text-xs font-medium bg-white border border-slate-200 p-2 rounded focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Description / Contributions</label>
                  <textarea
                    value={exp.description}
                    onChange={e => handleUpdateExperience(idx, 'description', e.target.value)}
                    rows={2}
                    placeholder="Detail your responsibilities and achievements..."
                    className="w-full text-xs font-medium bg-white border border-slate-200 p-2 rounded focus:outline-none"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* SECTION 4: Skills list */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
            <span className="text-xs font-black text-[#102a71] uppercase tracking-wider block border-b pb-2 flex items-center gap-2">
              <Award className="w-4 h-4 text-orange-500" /> 4. Skills & Core Talents
            </span>

            <div className="flex gap-2">
              <input
                type="text"
                value={skillInput}
                onChange={e => setSkillInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddSkill(); } }}
                placeholder="e.g. Aptitude tricks, Python, Public Speaking"
                className="flex-1 text-xs font-medium border border-slate-200 p-2.5 rounded-lg focus:outline-none focus:border-[#102a71]"
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="bg-[#102a71] hover:bg-blue-900 text-white font-bold text-xs px-4 rounded-lg"
              >
                Add Skill
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {resumeData.skills.map(s => (
                <span 
                  key={s} 
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 cursor-pointer"
                  onClick={() => handleRemoveSkill(s)}
                >
                  {s} <span className="text-rose-500 font-bold ml-0.5">×</span>
                </span>
              ))}
            </div>
          </div>

          {/* Saving tools */}
          <div className="flex gap-3">
            <button
              onClick={handleSave}
              className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
            >
              <CheckCircle className="w-4 h-4" /> Save Draft Resume
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT PREVIEW COLUMN (lg:7 cols) */}
      <div className={`${activeTab === 'preview' ? 'block' : 'hidden lg:block'} lg:col-span-7 space-y-4`}>
        <div className="bg-slate-800 p-4 rounded-xl flex items-center justify-between text-white shadow-xs">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-orange-400" />
            <div>
              <h4 className="font-bold text-xs text-slate-100">Interactive live template render</h4>
              <span className="text-[10px] text-slate-400 font-mono">Style: {resumeData.template}</span>
            </div>
          </div>

          <button
            onClick={triggerPayment}
            className="bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-[11px] uppercase tracking-wider py-2 px-4 rounded-lg flex items-center gap-1.5 shadow-sm transition-all animate-pulse"
          >
            <Printer className="w-4 h-4" />
            {isPaid ? "Generate / Print PDF" : "Download PDF (Rs 49)"}
          </button>
        </div>

        {/* Outer Resume Paper Layout */}
        <div className="bg-white border border-slate-300 rounded-xl p-8 shadow-md max-w-full overflow-x-auto min-h-[750px]">
          {/* TEMPLATE STYLING INJECTS */}

          {/* 1. MODERN MINIMAL TEMPLATE */}
          {resumeData.template === 'Modern Minimal' && (
            <div className="font-sans text-slate-800 text-xs leading-relaxed space-y-6">
              {/* Header */}
              <div className="border-b-2 border-orange-500 pb-4 text-center">
                <h1 className="text-3xl font-black text-[#102a71] tracking-tight">{resumeData.fullName}</h1>
                <p className="font-bold text-emerald-600 text-xs tracking-wider uppercase mt-1">{resumeData.title}</p>
                <div className="flex justify-center flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500 font-medium mt-2">
                  <span>✉ {resumeData.email}</span>
                  <span>☎ {resumeData.phone}</span>
                  <span>📍 {resumeData.location}</span>
                </div>
              </div>

              {/* Summary */}
              {resumeData.summary && (
                <div className="space-y-1.5">
                  <h3 className="text-[11px] font-black uppercase text-orange-600 tracking-wider">Professional Profile</h3>
                  <p className="text-slate-600 text-justify">{resumeData.summary}</p>
                </div>
              )}

              {/* Grid split */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {/* Education */}
                <div className="space-y-3">
                  <h3 className="text-[11px] font-black uppercase text-orange-600 tracking-wider border-b border-slate-100 pb-1 flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5 text-[#102a71]" /> Academic Qualifications
                  </h3>
                  {resumeData.education.map((edu, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <h4 className="font-extrabold text-slate-800 text-xs">{edu.degree || 'Bachelor Degree'}</h4>
                      <p className="font-semibold text-[#102a71] text-[11px]">{edu.school || 'College Name'}</p>
                      <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                        <span>{edu.year || 'Session Year'}</span>
                        <span className="font-bold text-emerald-600">{edu.grade || 'CGPA'}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Experience */}
                <div className="space-y-3">
                  <h3 className="text-[11px] font-black uppercase text-orange-600 tracking-wider border-b border-slate-100 pb-1 flex items-center gap-1">
                    <Briefcase className="w-3.5 h-3.5 text-[#102a71]" /> Experience & Projects
                  </h3>
                  {resumeData.experience.map((exp, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <h4 className="font-extrabold text-slate-800 text-xs">{exp.role || 'Job Role'}</h4>
                      <p className="font-semibold text-[#102a71] text-[11px]">{exp.company || 'Company'}</p>
                      <span className="text-[10px] text-slate-400 font-mono block">{exp.duration || 'Duration'}</span>
                      <p className="text-[11px] text-slate-500 text-justify leading-relaxed mt-1">{exp.description || 'Outline of contributions...'}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills section */}
              {resumeData.skills.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <h3 className="text-[11px] font-black uppercase text-orange-600 tracking-wider">Expertise & Skill Matrix</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {resumeData.skills.map(s => (
                      <span key={s} className="bg-slate-100 text-slate-700 text-[10px] font-black px-3 py-1 rounded-sm border-l-2 border-emerald-500">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 2. CLASSIC ELEGANT TEMPLATE */}
          {resumeData.template === 'Classic Elegant' && (
            <div className="font-serif text-slate-900 text-xs leading-relaxed space-y-6">
              {/* Header */}
              <div className="text-center space-y-1 select-none">
                <h1 className="text-3xl font-black text-slate-900 tracking-wide uppercase font-serif pb-1">{resumeData.fullName}</h1>
                <p className="italic text-slate-600 text-xs">{resumeData.title}</p>
                <div className="border-t border-b border-slate-300 py-1.5 flex justify-center gap-x-4 gap-y-1 text-[10px] text-slate-500 font-mono">
                  <span>✉ {resumeData.email}</span>
                  <span>☎ {resumeData.phone}</span>
                  <span>📍 {resumeData.location}</span>
                </div>
              </div>

              {/* Profiles */}
              {resumeData.summary && (
                <div className="space-y-1">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5">Professional Synopsis</h3>
                  <p className="italic text-slate-700 text-justify leading-relaxed">{resumeData.summary}</p>
                </div>
              )}

              {/* Scholastics */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5">Educational Highlights</h3>
                {resumeData.education.map((edu, idx) => (
                  <div key={idx} className="flex justify-between items-start">
                    <div className="space-y-0.5">
                      <h4 className="font-extrabold text-[#102a71]">{edu.school || 'Academic Institution'}</h4>
                      <p className="text-slate-600">{edu.degree || 'Degree qualification'}</p>
                    </div>
                    <div className="text-right font-mono text-[10px] space-y-0.5">
                      <span className="block text-slate-500">{edu.year || 'Year'}</span>
                      <span className="font-bold text-emerald-700">{edu.grade || 'Marks'}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Experiences */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5">Professional Experience</h3>
                {resumeData.experience.map((exp, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-bold text-[#102a71]">{exp.role || 'Job Designation'}</h4>
                      <span className="font-mono text-[10px] text-slate-500">{exp.duration || 'Session'}</span>
                    </div>
                    <p className="italic text-slate-800 text-[11px]">{exp.company || 'Associated Company'}</p>
                    <p className="text-slate-600 text-justify text-[11px] leading-relaxed pl-2 border-l border-slate-200 mt-1">{exp.description || 'Duties performed...'}</p>
                  </div>
                ))}
              </div>

              {/* Skills */}
              {resumeData.skills.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5">Specialized Skillset</h3>
                  <p className="text-slate-700">
                    {resumeData.skills.join(' • ')}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 3. TECH PROFESSIONAL TEMPLATE */}
          {resumeData.template === 'Tech Professional' && (
            <div className="font-mono text-slate-800 text-xs space-y-6">
              {/* Header */}
              <div className="bg-[#102a71] text-white p-6 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h1 className="text-2xl font-black tracking-tighter">{resumeData.fullName}</h1>
                  <p className="text-[11px] text-orange-400 font-bold">{`=> ${resumeData.title}`}</p>
                </div>
                <div className="text-[10px] space-y-1 font-mono text-slate-300 bg-slate-900/40 p-3 rounded border border-white/10">
                  <p>EMAIL : {resumeData.email}</p>
                  <p>TEL   : {resumeData.phone}</p>
                  <p>LOC   : {resumeData.location}</p>
                </div>
              </div>

              {/* Profiles */}
              {resumeData.summary && (
                <div className="space-y-1.5 p-3.5 bg-slate-50 rounded-lg border-l-4 border-orange-500">
                  <span className="text-[11px] font-black text-[#102a71] flex items-center gap-1">
                    <span className="text-orange-500">&gt;&gt;</span> PROFESSIONAL_OBJECTIVE
                  </span>
                  <p className="text-slate-600 text-[11px] font-sans leading-relaxed text-justify">{resumeData.summary}</p>
                </div>
              )}

              {/* Grid elements */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Academic credentials */}
                <div className="space-y-3">
                  <span className="text-[11px] font-black text-[#102a71] block border-b border-slate-200 pb-1">
                    <span className="text-orange-500">&gt;</span> COGNITIVE_EDUCATION
                  </span>
                  {resumeData.education.map((edu, idx) => (
                    <div key={idx} className="space-y-1">
                      <h4 className="font-bold text-slate-800 text-xs">{edu.degree || 'Degree'}</h4>
                      <p className="text-[11px] text-[#102a71]">{edu.school || 'School name'}</p>
                      <div className="flex justify-between text-[10px] text-slate-400">
                        <span>[{edu.year}]</span>
                        <span className="text-emerald-600 font-extrabold">{edu.grade || 'CGPA'}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Experience credentials */}
                <div className="space-y-3">
                  <span className="text-[11px] font-black text-[#102a71] block border-b border-slate-200 pb-1">
                    <span className="text-orange-500">&gt;</span> PREVIOUS_EXPERIENCES
                  </span>
                  {resumeData.experience.map((exp, idx) => (
                    <div key={idx} className="space-y-1">
                      <h4 className="font-bold text-slate-800 text-xs">{exp.role}</h4>
                      <p className="text-[11px] text-emerald-600 font-extrabold">{exp.company}</p>
                      <span className="text-[9px] text-slate-400 block">[{exp.duration}]</span>
                      <p className="text-[11px] text-slate-500 font-sans leading-relaxed text-justify mt-1">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills element */}
              {resumeData.skills.length > 0 && (
                <div className="space-y-2 border-t border-slate-100 pt-4">
                  <span className="text-[11px] font-black text-[#102a71] block">
                    <span className="text-orange-500">&gt;</span> SKILLS_CORE_INVENTORY
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {resumeData.skills.map(s => (
                      <span key={s} className="bg-[#102a71] text-white text-[10px] font-bold px-3 py-1 rounded">
                        {`[ ${s} ]`}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* UPI / Checkout simulation Dialog overlay */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200"
          >
            {/* Header banner */}
            <div className="bg-[#102a71] text-white p-5 text-center relative">
              <span className="text-[10px] font-bold tracking-widest text-orange-400 block uppercase mb-1">Secure Payment Integration</span>
              <h3 className="font-bold text-lg">India 360 Jobs Premium Resume</h3>
              <p className="text-xs text-slate-300 mt-1">Unlock high-quality unlimited print PDFs</p>
            </div>

            <form onSubmit={handleProcessCheckout} className="p-6 space-y-5">
              <div className="flex justify-between items-center bg-slate-50 p-3.5 rounded-lg border border-slate-100">
                <span className="text-xs font-bold text-slate-600">Resume Access Tier</span>
                <span className="text-sm font-black text-[#102a71]">Rs. 49.00 <span className="text-[10px] font-normal text-slate-400">(Inc. tax)</span></span>
              </div>

              {/* Payment selection */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`py-2 px-3 border rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                    paymentMethod === 'upi' ? 'border-orange-500 bg-orange-50 text-orange-600 font-extrabold' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-orange-500" /> BHIM / UPI
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`py-2 px-3 border rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                    paymentMethod === 'card' ? 'border-[#102a71] bg-blue-50 text-[#102a71]' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <CreditCard className="w-4 h-4" /> Card Payment
                </button>
              </div>

              {paymentMethod === 'upi' ? (
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-600">Enter UPI ID</label>
                  <input
                    type="text"
                    required
                    value={upiId}
                    onChange={e => setUpiId(e.target.value)}
                    placeholder="e.g. arunkumar@okaxis"
                    className="w-full text-xs font-medium border border-slate-200 p-2.5 rounded-lg focus:outline-none focus:border-[#102a71]"
                  />
                  <p className="text-[10px] text-slate-400">Accepting GooglePay, PhonePe, Paytm, AmazonPay & more.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Card Number</label>
                    <input
                      type="text"
                      required
                      placeholder="4000 1234 5678 9010"
                      maxLength={16}
                      className="w-full text-xs font-medium border border-slate-200 p-2.5 rounded-lg focus:outline-none focus:border-[#102a71]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1">Expiry Date</label>
                      <input
                        type="text"
                        required
                        placeholder="MM/YY"
                        maxLength={5}
                        className="w-full text-xs font-medium border border-slate-200 p-2 rounded focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1">CVV Code</label>
                      <input
                        type="password"
                        required
                        placeholder="***"
                        maxLength={3}
                        className="w-full text-xs font-medium border border-slate-200 p-2 rounded focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Submit / actions */}
              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCheckout(false)}
                  className="flex-1 border border-slate-200 text-slate-500 font-bold hover:bg-slate-50 py-2.5 text-xs rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isProcessingPayment}
                  className="flex-1 bg-[#102a71] hover:bg-blue-900 text-white font-extrabold py-2.5 text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5"
                >
                  {isProcessingPayment ? (
                    <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    "Authorize Rs 49"
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
