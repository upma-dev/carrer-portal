/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Briefcase, TrendingUp, Settings, Plus, Edit2, Trash2, 
  Sparkles, CheckCircle, ListPlus, BookOpen, ExternalLink, 
  BarChart4, PieChart, Users, DollarSign, Eye 
} from 'lucide-react';
import { JobCategory, JobPost, StudyMaterial, AffiliateProduct } from '../types';

interface AdminPanelProps {
  jobs: JobPost[];
  materials: StudyMaterial[];
  affiliates: AffiliateProduct[];
  onAddJob: (job: JobPost) => void;
  onUpdateJob: (job: JobPost) => void;
  onDeleteJob: (id: string) => void;
  onAddMaterial: (mat: StudyMaterial) => void;
  onDeleteMaterial: (id: string) => void;
  onAddAffiliate: (prod: AffiliateProduct) => void;
  onDeleteAffiliate: (id: string) => void;
}

export default function AdminPanel({ 
  jobs, 
  materials, 
  affiliates, 
  onAddJob, 
  onUpdateJob, 
  onDeleteJob,
  onAddMaterial,
  onDeleteMaterial,
  onAddAffiliate,
  onDeleteAffiliate
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'analytics' | 'jobs' | 'materials' | 'affiliates'>('analytics');
  
  // Job Manage States
  const [editingJob, setEditingJob] = useState<JobPost | null>(null);
  const [jobForm, setJobForm] = useState<Partial<JobPost>>({});
  
  // Material Form States
  const [materialForm, setMaterialForm] = useState<Partial<StudyMaterial>>({});
  
  // Affiliate Form States
  const [affiliateForm, setAffiliateForm] = useState<Partial<AffiliateProduct>>({});

  const [notification, setNotification] = useState<string | null>(null);

  const showNotify = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // 1. Submit Handle for Job
  const handleJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobForm.title || !jobForm.category || !jobForm.postName || !jobForm.qualification) {
      alert("Please complete all mandatory career fields.");
      return;
    }

    const payload: JobPost = {
      id: editingJob ? editingJob.id : Date.now().toString(),
      title: jobForm.title,
      category: jobForm.category as JobCategory,
      department: jobForm.department || 'General Administration',
      postName: jobForm.postName,
      qualification: jobForm.qualification,
      lastDate: jobForm.lastDate || '2026-12-31',
      applyLink: jobForm.applyLink || 'https://www.india360jobs.com/',
      notificationLink: jobForm.notificationLink || 'https://www.india360jobs.com/details.pdf',
      salary: jobForm.salary,
      vacancies: Number(jobForm.vacancies) || 0,
      youtubeUrl: jobForm.youtubeUrl,
      description: jobForm.description || '',
      featured: !!jobForm.featured,
      createdAt: editingJob ? editingJob.createdAt : new Date().toISOString().split('T')[0]
    };

    if (editingJob) {
      onUpdateJob(payload);
      showNotify("Government Job Post Edited Successfully Done! ✓");
      setEditingJob(null);
    } else {
      onAddJob(payload);
      showNotify("New Government Job Listed Live! ✓");
    }
    setJobForm({});
  };

  // 2. Submit Handle for Study Material
  const handleMaterialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!materialForm.title || !materialForm.price) {
      alert("Please fill name and price.");
      return;
    }

    const payload: StudyMaterial = {
      id: Date.now().toString(),
      title: materialForm.title,
      description: materialForm.description || '',
      price: Number(materialForm.price) || 99,
      durationDays: Number(materialForm.durationDays || 30) as 30 | 60 | 90,
      pdfUrl: 'https://example.com/mock.pdf',
      image: materialForm.image || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=300',
      category: materialForm.category || 'Competitiore Exams'
    };

    onAddMaterial(payload);
    showNotify("Study Course Guide Uploaded live in Store! ✓");
    setMaterialForm({});
  };

  // 3. Submit Handle for Affiliate Items
  const handleAffiliateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!affiliateForm.title || !affiliateForm.price || !affiliateForm.affiliateLink) {
      alert("Complete Book details.");
      return;
    }

    const payload: AffiliateProduct = {
      id: Date.now().toString(),
      title: affiliateForm.title,
      image: affiliateForm.image || 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=300',
      price: affiliateForm.price,
      rating: Number(affiliateForm.rating) || 4.5,
      affiliateLink: affiliateForm.affiliateLink,
      store: (affiliateForm.store || 'Amazon') as 'Amazon' | 'Flipkart'
    };

    onAddAffiliate(payload);
    showNotify("Affiliate Book Recommendation Linked! ✓");
    setAffiliateForm({});
  };

  const startEditJob = (job: JobPost) => {
    setEditingJob(job);
    setJobForm({ ...job });
    setActiveTab('jobs');
  };

  // Math totals for Analytics display
  const countTN = jobs.filter(j => j.category === 'Tamil Nadu Government').length;
  const countCentral = jobs.filter(j => j.category === 'Central Government').length;
  const countBank = jobs.filter(j => j.category === 'Banking').length;
  const countPrivate = jobs.filter(j => j.category === 'Private').length;
  const countResults = jobs.filter(j => j.category === 'Result' || j.category === 'Admit Card').length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="admin-management-section">
      {/* Dynamic Action Notification */}
      {notification && (
        <div className="fixed top-20 right-4 z-50 bg-[#102a71] text-white font-bold py-3 px-6 rounded-lg shadow-xl border border-orange-500 animate-[bounce_1s_infinite]">
          {notification}
        </div>
      )}

      {/* ADMIN CONTROL SLATE BAR - 3 cols */}
      <div className="lg:col-span-3 space-y-4">
        <div className="bg-[#102a71] text-white p-5 rounded-xl border border-slate-700 shadow-sm">
          <div className="flex items-center gap-2 mb-1.5">
            <Settings className="w-5 h-5 text-orange-400 rotate-90 animate-pulse" />
            <span className="font-extrabold text-sm uppercase tracking-wider font-mono">India 360 Admin</span>
          </div>
          <span className="text-[10px] text-slate-300 font-medium">Manage careers, study pdf bundles, affiliate guides & view channel analytics dashboard.</span>
        </div>

        {/* Navigation buttons */}
        <div className="bg-white rounded-xl border border-slate-200 p-2.5 flex flex-col gap-1.5 shadow-xs">
          {[
            { id: 'analytics', label: 'Analytics dashboard', icon: BarChart4 },
            { id: 'jobs', label: 'Job posts manager', icon: ListPlus },
            { id: 'materials', label: 'Study materials upload', icon: BookOpen },
            { id: 'affiliates', label: 'Affiliates links db', icon: ExternalLink },
          ].map(lnk => {
            const Icon = lnk.icon;
            return (
              <button
                key={lnk.id}
                onClick={() => {
                  setActiveTab(lnk.id as any);
                  if (lnk.id !== 'jobs') setEditingJob(null);
                }}
                className={`w-full py-2.5 px-3 text-xs font-bold rounded-lg flex items-center gap-2.5 transition-all outline-none ${
                  activeTab === lnk.id
                    ? 'bg-orange-500 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4.5 h-4.5" />
                {lnk.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ADMIN BODY VIEW - 9 cols */}
      <div className="lg:col-span-9 space-y-6">
        
        {/* =============== VIEW 1: ANALYTICS =============== */}
        {activeTab === 'analytics' && (
          <div className="space-y-6 animate-[fadeIn_0.5s_ease_out]">
            {/* Quick Count Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Listed Jobs</span>
                  <p className="text-xl font-black text-slate-800">{jobs.length}</p>
                </div>
                <div className="p-2.5 bg-orange-50 rounded-lg text-orange-500">
                  <Briefcase className="w-5 h-5" />
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">PDF Materials</span>
                  <p className="text-xl font-black text-slate-800">{materials.length}</p>
                </div>
                <div className="p-2.5 bg-blue-50 rounded-lg text-blue-500">
                  <BookOpen className="w-5 h-5" />
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Sub Sales (Rs.)</span>
                  <p className="text-xl font-black text-[#102a71]">Rs. 5,420</p>
                </div>
                <div className="p-2.5 bg-emerald-50 rounded-lg text-emerald-500">
                  <DollarSign className="w-5 h-5" />
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Total Users</span>
                  <p className="text-xl font-black text-slate-800">1,210</p>
                </div>
                <div className="p-2.5 bg-purple-50 rounded-lg text-purple-500">
                  <Users className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* HAND-CODED PREMIUM GRAPHS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Pie/Donut Chart breakdown - Job Category Distribution */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
                <div>
                  <h4 className="font-bold text-xs text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <PieChart className="w-4 h-4 text-orange-500" /> Category Breakdown
                  </h4>
                  <p className="text-slate-400 text-[10px] font-medium">Interactive distribution of active jobs</p>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-2">
                  {/* Dedicated animated SVG circle donut */}
                  <div className="relative w-36 h-36">
                    <svg viewBox="0 0 100 100" className="w-36 h-36 transform -rotate-90">
                      {/* Donut sectors based on mock quantities */}
                      {/* Saffron: TNPSC 40% */}
                      <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f97316" strokeWidth="10" strokeDasharray="100 151" strokeDashoffset="0" />
                      {/* Blue: Central Gov 30% */}
                      <circle cx="50" cy="50" r="40" fill="transparent" stroke="#3b82f6" strokeWidth="10" strokeDasharray="75 176" strokeDashoffset="-100" />
                      {/* Green: Banking 15% */}
                      <circle cx="50" cy="50" r="40" fill="transparent" stroke="#22c55e" strokeWidth="10" strokeDasharray="38 213" strokeDashoffset="-175" />
                      {/* Indigo: Privates & Results 15% */}
                      <circle cx="50" cy="50" r="40" fill="transparent" stroke="#102a71" strokeWidth="10" strokeDasharray="38 213" strokeDashoffset="-213" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
                      <span className="font-black text-slate-800 text-sm">{jobs.length}</span>
                      <span className="text-[8px] text-slate-400 font-mono italic">Total Listed</span>
                    </div>
                  </div>

                  {/* Legends */}
                  <div className="space-y-1.5 text-[10px] font-bold text-slate-500 w-full md:w-auto">
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block w-2.5 h-2.5 bg-orange-500 rounded-xs" />
                      <span>TN Govt ({countTN})</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block w-2.5 h-2.5 bg-blue-500 rounded-xs" />
                      <span>Central Gov ({countCentral})</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block w-2.5 h-2.5 bg-emerald-500 rounded-xs" />
                      <span>Banking ({countBank})</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block w-2.5 h-2.5 bg-[#102a71] rounded-xs" />
                      <span>Others ({countPrivate + countResults})</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bar Chart - Site Engagement Tracker */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
                <div>
                  <h4 className="font-bold text-xs text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-emerald-500" /> Site application clicks
                  </h4>
                  <p className="text-slate-400 text-[10px] font-medium">Daily redirection analytics (May 16 - May 22)</p>
                </div>

                {/* Hand crafted vertical bar chart with SVG */}
                <div className="h-32 flex items-end justify-between gap-2 pt-2 border-b border-l border-slate-100 pl-1 pb-1">
                  {[
                    { day: 'Mon', count: 450, percent: '45%' },
                    { day: 'Tue', count: 520, percent: '52%' },
                    { day: 'Wed', count: 700, percent: '70%' },
                    { day: 'Thu', count: 680, percent: '68%' },
                    { day: 'Fri', count: 910, percent: '91%' },
                    { day: 'Sat', count: 400, percent: '40%' },
                    { day: 'Sun', count: 320, percent: '32%' },
                  ].map((x, d) => (
                    <div key={d} className="flex-1 flex flex-col items-center group relative cursor-pointer">
                      {/* Tooltip trigger */}
                      <span className="absolute -top-6 bg-slate-900 text-white font-mono text-[8px] font-black py-0.5 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                        {x.count} Active
                      </span>
                      {/* Active Pillar */}
                      <div className="bg-gradient-to-t from-[#102a71] to-orange-500 w-full bg-opacity-90 rounded-t-sm transition-all group-hover:scale-y-105 duration-300" style={{ height: x.percent }} />
                      {/* Horizontal label */}
                      <span className="text-[8px] font-black text-slate-400 mt-1 uppercase font-mono">{x.day}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* List Table of recent jobs */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <span className="text-xs font-black text-slate-700 uppercase tracking-widest block mb-4 border-b pb-2">Recent Database Actions</span>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[11px] font-sans">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase">
                      <th className="py-2.5">Post / Job Heading</th>
                      <th className="py-2.5">Category</th>
                      <th className="py-2.5">Expiry Date</th>
                      <th className="py-2.5">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobs.slice(0, 5).map(j => (
                      <tr key={j.id} className="border-b border-slate-50 hover:bg-slate-50 font-medium">
                        <td className="py-2.5 font-bold text-slate-800 max-w-sm truncate">{j.title}</td>
                        <td className="py-2.5 text-slate-500">{j.category}</td>
                        <td className="py-2.5 font-mono text-xs text-rose-500">{j.lastDate}</td>
                        <td className="py-2.5">
                          <div className="flex gap-2.5 text-slate-400">
                            <button onClick={() => startEditJob(j)} className="hover:text-blue-600 transition-colors">
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button onClick={() => onDeleteJob(j.id)} className="hover:text-rose-600 transition-colors">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* =============== VIEW 2: JOBS MANAGEMENT =============== */}
        {activeTab === 'jobs' && (
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs animate-[fadeIn_0.5s_ease_out] space-y-6">
            <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-sm text-[#102a71] uppercase tracking-wider">
                  {editingJob ? "✎ Edit active Government Job Post" : "✍ Write new Government Job Post"}
                </h3>
                <p className="text-[10px] text-slate-400 font-semibold mt-0.5">List notifications, application limits, or results links instantly.</p>
              </div>
              
              {editingJob && (
                <button
                  onClick={() => { setEditingJob(null); setJobForm({}); }}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-500 font-bold text-[10px] uppercase tracking-wider py-1.5 px-3 rounded"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <form onSubmit={handleJobSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Post / Job Title *</label>
                  <input
                    type="text"
                    required
                    value={jobForm.title || ''}
                    onChange={e => setJobForm({ ...jobForm, title: e.target.value })}
                    placeholder="e.g. TNPSC Group 4 Miscellaneous Posts Recruitment 2026"
                    className="w-full text-xs font-semibold border border-slate-200 p-2.5 rounded-lg focus:outline-none focus:border-[#102a71]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Job Category *</label>
                  <select
                    required
                    value={jobForm.category || ''}
                    onChange={e => setJobForm({ ...jobForm, category: e.target.value as JobCategory })}
                    className="w-full text-xs font-semibold border border-[#e2e8f0] p-2.5 rounded-lg focus:outline-none"
                  >
                    <option value="">-- Choose Category --</option>
                    <option value="Tamil Nadu Government">Tamil Nadu Government</option>
                    <option value="Central Government">Central Government</option>
                    <option value="Banking">Banking Jobs</option>
                    <option value="Private">Private Jobs</option>
                    <option value="Result">Exam Results</option>
                    <option value="Admit Card">Admit Cards</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Department Scope</label>
                  <input
                    type="text"
                    value={jobForm.department || ''}
                    onChange={e => setJobForm({ ...jobForm, department: e.target.value })}
                    placeholder="e.g. TNPSC, UPSC"
                    className="w-full text-xs font-semibold border p-2 rounded focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Post Roles Name</label>
                  <input
                    type="text"
                    value={jobForm.postName || ''}
                    onChange={e => setJobForm({ ...jobForm, postName: e.target.value })}
                    placeholder="e.g. VAO, Typist"
                    className="w-full text-xs font-semibold border p-2 rounded focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Requirement Qualification</label>
                  <input
                    type="text"
                    value={jobForm.qualification || ''}
                    onChange={e => setJobForm({ ...jobForm, qualification: e.target.value })}
                    placeholder="e.g. 10th Pass, Degree CS"
                    className="w-full text-xs font-semibold border p-2 rounded focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Last Date to Apply</label>
                  <input
                    type="date"
                    value={jobForm.lastDate || ''}
                    onChange={e => setJobForm({ ...jobForm, lastDate: e.target.value })}
                    className="w-full text-xs font-semibold border p-2 rounded focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Vacancies Quantities</label>
                  <input
                    type="number"
                    value={jobForm.vacancies || ''}
                    onChange={e => setJobForm({ ...jobForm, vacancies: Number(e.target.value) })}
                    placeholder="6244"
                    className="w-full text-xs font-semibold border p-2 rounded focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Salary Grade Scale</label>
                  <input
                    type="text"
                    value={jobForm.salary || ''}
                    onChange={e => setJobForm({ ...jobForm, salary: e.target.value })}
                    placeholder="Rs. 19,500 - 71,900"
                    className="w-full text-xs font-semibold border p-2 rounded"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">YouTube URL Video</label>
                  <input
                    type="text"
                    value={jobForm.youtubeUrl || ''}
                    onChange={e => setJobForm({ ...jobForm, youtubeUrl: e.target.value })}
                    placeholder="Embed Code URL"
                    className="w-full text-xs font-semibold border p-2 rounded"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Active Apply Link</label>
                  <input
                    type="url"
                    value={jobForm.applyLink || ''}
                    onChange={e => setJobForm({ ...jobForm, applyLink: e.target.value })}
                    placeholder="https://..."
                    className="w-full text-xs font-semibold border p-2 rounded"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Official Notification PDF</label>
                  <input
                    type="url"
                    value={jobForm.notificationLink || ''}
                    onChange={e => setJobForm({ ...jobForm, notificationLink: e.target.value })}
                    placeholder="https://..."
                    className="w-full text-xs font-semibold border p-2 rounded"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-350 uppercase mb-1">Extended Description / Syllabus Details</label>
                <textarea
                  value={jobForm.description || ''}
                  onChange={e => setJobForm({ ...jobForm, description: e.target.value })}
                  rows={4}
                  placeholder="Outline syllabus structure, testing modules, criteria, or special guidelines here..."
                  className="w-full text-xs font-semibold border border-slate-200 p-2.5 rounded-lg focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="featured-field"
                  checked={!!jobForm.featured}
                  onChange={e => setJobForm({ ...jobForm, featured: e.target.checked })}
                  className="scale-110 accent-orange-500"
                />
                <label htmlFor="featured-field" className="text-xs font-bold text-slate-600 cursor-pointer">
                  Pin this Job post as Featured on India 360 Jobs Homepage!
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-[#102a71] hover:bg-blue-900 text-white font-extrabold text-xs py-3 rounded-lg shadow-xs transition-colors flex items-center justify-center gap-1"
              >
                <Plus className="w-4.5 h-4.5" />
                {editingJob ? "Confirm Job Updates" : "Issue Job Post Live"}
              </button>
            </form>
          </div>
        )}

        {/* =============== VIEW 3: MATERIALS =============== */}
        {activeTab === 'materials' && (
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs animate-[fadeIn_0.5s_ease_out] space-y-6">
            <div>
              <h3 className="font-bold text-sm text-[#102a71] uppercase tracking-wider">Upload digital preparation packages (Study materials)</h3>
              <p className="text-[10px] text-slate-400 font-semibold">Listed materials are added to the Store immediately with encrypted reader sandbox authorization.</p>
            </div>

            <form onSubmit={handleMaterialSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Package / Guide Title</label>
                <input
                  type="text"
                  required
                  value={materialForm.title || ''}
                  onChange={e => setMaterialForm({ ...materialForm, title: e.target.value })}
                  placeholder="e.g. TNPSC General Tamil Samacheer Kalvi Guide"
                  className="w-full text-xs font-semibold border p-2.5 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Exam Category Label</label>
                <input
                  type="text"
                  value={materialForm.category || ''}
                  onChange={e => setMaterialForm({ ...materialForm, category: e.target.value })}
                  placeholder="e.g. TNPSC Exams, Bank PO Exam"
                  className="w-full text-xs font-semibold border p-2.5 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Package Price (Rs.)</label>
                <input
                  type="number"
                  required
                  value={materialForm.price || ''}
                  onChange={e => setMaterialForm({ ...materialForm, price: e.target.value })}
                  placeholder="Rs. 199"
                  className="w-full text-xs font-semibold border p-2.5 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Default Duration Choice</label>
                <select
                  value={materialForm.durationDays || '30'}
                  onChange={e => setMaterialForm({ ...materialForm, durationDays: Number(e.target.value) as any })}
                  className="w-full text-xs font-semibold border p-2.5 rounded-lg focus:outline-none"
                >
                  <option value="30">30 Days</option>
                  <option value="60">60 Days</option>
                  <option value="90">90 Days</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Cover Image URL</label>
                <input
                  type="text"
                  value={materialForm.image || ''}
                  onChange={e => setMaterialForm({ ...materialForm, image: e.target.value })}
                  placeholder="Unsplash picture link..."
                  className="w-full text-xs font-semibold border p-2.5 rounded-lg"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Overview Description</label>
                <textarea
                  value={materialForm.description || ''}
                  onChange={e => setMaterialForm({ ...materialForm, description: e.target.value })}
                  rows={3}
                  placeholder="Describe target chapters, pages counts, mock question specs..."
                  className="w-full text-xs font-semibold border p-2.5 rounded-lg focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="md:col-span-2 bg-[#102a71] hover:bg-blue-900 text-white font-extrabold text-xs py-3 rounded-lg shadow-xs"
              >
                Upload Preparation Guide Live
              </button>
            </form>

            <div className="pt-4 border-t border-slate-100">
              <span className="text-[11px] font-black text-slate-400 block mb-3 uppercase tracking-wide">Active Bookings Guide Store</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {materials.map(m => (
                  <div key={m.id} className="p-3 bg-slate-50 border rounded-lg flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 truncate pr-4">{m.title}</span>
                    <button
                      onClick={() => onDeleteMaterial(m.id)}
                      className="text-rose-500 hover:text-rose-700 p-2.5 bg-rose-50/50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =============== VIEW 4: AFFILIATE DB =============== */}
        {activeTab === 'affiliates' && (
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs animate-[fadeIn_0.5s_ease_out] space-y-6">
            <div>
              <h3 className="font-bold text-sm text-[#102a71] uppercase tracking-wider">Integrate Amazon & Flipkart Guide Links</h3>
              <p className="text-[10px] text-slate-400 font-semibold">Recommend textbook classics with active referral redirection links.</p>
            </div>

            <form onSubmit={handleAffiliateSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-3">
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Book / Textbook Title *</label>
                <input
                  type="text"
                  required
                  value={affiliateForm.title || ''}
                  onChange={e => setAffiliateForm({ ...affiliateForm, title: e.target.value })}
                  placeholder="e.g. Quantitative Aptitude by Dr. RS Aggarwal (S. Chand Publisher)"
                  className="w-full text-xs font-semibold border p-2.5 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Buy Channel Store *</label>
                <select
                  required
                  value={affiliateForm.store || 'Amazon'}
                  onChange={e => setAffiliateForm({ ...affiliateForm, store: e.target.value as any })}
                  className="w-full text-xs font-semibold border p-2.5 rounded-lg focus:outline-none"
                >
                  <option value="Amazon">Amazon India</option>
                  <option value="Flipkart">Flipkart India</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Sale Face Price *</label>
                <input
                  type="text"
                  required
                  value={affiliateForm.price || ''}
                  onChange={e => setAffiliateForm({ ...affiliateForm, price: e.target.value })}
                  placeholder="Rs. 512"
                  className="w-full text-xs font-semibold border p-2.5 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Rating Value</label>
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  max="5"
                  value={affiliateForm.rating || ''}
                  onChange={e => setAffiliateForm({ ...affiliateForm, rating: Number(e.target.value) })}
                  placeholder="4.6"
                  className="w-full text-xs font-semibold border p-2.5 rounded-lg"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Direct Affiliate URL Redirection *</label>
                <input
                  type="url"
                  required
                  value={affiliateForm.affiliateLink || ''}
                  onChange={e => setAffiliateForm({ ...affiliateForm, affiliateLink: e.target.value })}
                  placeholder="https://www.amazon.in/dp/..."
                  className="w-full text-xs font-semibold border p-2.5 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Book Cover Image Link</label>
                <input
                  type="text"
                  value={affiliateForm.image || ''}
                  onChange={e => setAffiliateForm({ ...affiliateForm, image: e.target.value })}
                  placeholder="Unsplash thumbnail picture..."
                  className="w-full text-xs font-semibold border p-2.5 rounded-lg"
                />
              </div>

              <button
                type="submit"
                className="md:col-span-3 bg-[#102a71] hover:bg-blue-900 text-white font-extrabold text-xs py-3 rounded-lg shadow-xs"
              >
                Lock Referral Guide to Store
              </button>
            </form>

            <div className="pt-4 border-t border-slate-100">
              <span className="text-[11px] font-black text-slate-400 block mb-3 uppercase tracking-wide">Active Book Referrals lists</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {affiliates.map(af => (
                  <div key={af.id} className="p-3 bg-slate-50 border rounded-lg flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-800 block truncate max-w-xs">{af.title}</span>
                      <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">{af.store} • {af.price}</span>
                    </div>
                    <button
                      onClick={() => onDeleteAffiliate(af.id)}
                      className="text-rose-500 hover:text-rose-700 p-2 ml-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
