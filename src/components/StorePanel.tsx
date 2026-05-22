/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, ExternalLink, ShieldAlert, CheckCircle, Clock, 
  ArrowRight, Search, Eye, ShoppingCart, Ban, CreditCard 
} from 'lucide-react';
import { StudyMaterial, AffiliateProduct } from '../types';

interface StorePanelProps {
  materials: StudyMaterial[];
  affiliates: AffiliateProduct[];
  purchasedMaterialIds: string[];
  onPurchaseMaterial: (id: string) => void;
}

export default function StorePanel({ 
  materials, 
  affiliates, 
  purchasedMaterialIds, 
  onPurchaseMaterial 
}: StorePanelProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMaterial, setSelectedMaterial] = useState<StudyMaterial | null>(null);
  const [selectedDuration, setSelectedDuration] = useState<30 | 60 | 90>(30);
  const [showCheckout, setShowCheckout] = useState<StudyMaterial | null>(null);
  const [checkoutDuration, setCheckoutDuration] = useState<30 | 60 | 90>(30);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedViewer, setSelectedViewer] = useState<StudyMaterial | null>(null);

  // Filter materials based on search
  const filteredMaterials = materials.filter(m => 
    m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showCheckout) return;
    setIsProcessing(true);
    setTimeout(() => {
      onPurchaseMaterial(showCheckout.id);
      setIsProcessing(false);
      setShowCheckout(null);
    }, 1200);
  };

  // Calculated duration price bump helper
  const getDurationPrice = (basePrice: number, days: number) => {
    if (days === 60) return Math.round(basePrice * 1.6);
    if (days === 90) return Math.round(basePrice * 2.2);
    return basePrice;
  };

  return (
    <div className="space-y-12" id="store-portal-section">
      {/* Intro Header */}
      <div className="bg-[#102a71] text-white p-8 rounded-2xl relative overflow-hidden shadow-xs">
        <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-15 hidden md:block select-none">
          {/* Decorative design */}
          <div className="w-full h-full bg-radial-gradient from-orange-400 to-transparent flex items-center justify-center">
            <BookOpen className="w-48 h-48 text-orange-400" />
          </div>
        </div>
        <div className="relative max-w-xl space-y-2">
          <span className="bg-orange-500 text-white font-extrabold text-[10px] tracking-widest px-3 py-1 rounded-full uppercase">
            Specialized Study materials
          </span>
          <h2 className="text-2xl font-black font-sans leading-tight">Digital Prep Room & Books</h2>
          <p className="text-slate-200 text-xs leading-relaxed">
            Boost your exam readiness. Download study PDF libraries secure to your private dashboard. No downloads enabled to protect confidential intellectual content. Real-time viewer active instantly upon subscription.
          </p>
        </div>
      </div>

      {/* Main Study Material Deck */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-orange-500" />
              TNPSC & Central Exam Prep Packages
            </h3>
            <p className="text-slate-500 text-xs">Curated and hand-solved by the India 360 Jobs editorial group.</p>
          </div>

          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search guides, exams..."
              className="pl-9 pr-4 py-2 text-xs font-semibold border border-slate-200 rounded-lg w-full md:w-64 focus:outline-none focus:border-[#102a71]"
            />
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          </div>
        </div>

        {filteredMaterials.length === 0 ? (
          <div className="bg-slate-50 p-12 text-center rounded-xl border border-dashed border-slate-200 text-slate-400 font-mono text-xs">
            No active study packages matched your request. Try searching another category!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMaterials.map(mat => {
              const hasPurchased = purchasedMaterialIds.includes(mat.id);
              return (
                <div key={mat.id} className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden flex flex-col hover:border-orange-200/60 transition-all">
                  <div className="h-44 relative overflow-hidden bg-slate-100">
                    <img 
                      src={mat.image || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=300"} 
                      alt={mat.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-xs text-white text-[9px] font-black tracking-wide uppercase px-2.5 py-1 rounded">
                      {mat.category}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <h4 className="font-bold text-slate-800 text-sm leading-snug">{mat.title}</h4>
                      <p className="text-[11px] text-slate-500 text-justify leading-relaxed line-clamp-3">{mat.description}</p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-slate-100">
                      <div className="flex justify-between items-baseline">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Subscription Fare</span>
                        <span className="font-black text-[#102a71] text-base">Rs. {mat.price} <span className="text-[10px] font-normal text-slate-400">/ 30 Days</span></span>
                      </div>

                      {hasPurchased ? (
                        <div className="flex gap-2.5">
                          <button
                            onClick={() => setSelectedViewer(mat)}
                            className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white font-black text-xs py-3 rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/10 hover:shadow-lg hover:shadow-emerald-500/20 active:scale-[0.96] transition-all duration-300 cursor-pointer"
                          >
                            <Eye className="w-4 h-4" /> 
                            <span>Open Secure Reader</span>
                          </button>
                        </div>
                      ) : (
                        <div className="flex gap-2.5">
                          <button
                            onClick={() => setShowCheckout(mat)}
                            className="flex-1 bg-gradient-to-r from-[#102a71] to-[#183c9c] hover:from-[#0d2159] hover:to-[#122e7a] text-white font-black text-xs py-3 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-blue-550/10 hover:shadow-lg hover:shadow-blue-550/20 active:scale-[0.96] transition-all duration-300"
                          >
                            <ShoppingCart className="w-4 h-4" /> 
                            <span>Subscribe Now</span>
                          </button>
                          <button
                            onClick={() => setSelectedMaterial(mat)}
                            className="p-3 border border-slate-200 text-slate-550 hover:bg-slate-100 hover:text-slate-800 rounded-xl transition-all active:scale-[0.96] duration-300 cursor-pointer"
                            title="Quick Info"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Embedded Amazon & Flipkart Affiliate Products section */}
      <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 space-y-6">
        <div>
          <h3 className="text-lg font-black text-[#102a71] uppercase tracking-wide">
            🇮🇳 Recommended Exam Reference Guides
          </h3>
          <p className="text-slate-500 text-xs">Direct Amazon & Flipkart affiliate listings. Order printed works for continuous table preparation!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {affiliates.map(prod => (
            <div key={prod.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs hover:border-emerald-300 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="h-36 rounded-lg bg-slate-50 overflow-hidden relative flex items-center justify-center">
                  <img 
                    src={prod.image} 
                    alt={prod.title}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain p-2"
                  />
                  <span className={`absolute top-2 right-2 text-[9px] font-black uppercase py-0.5 px-2 rounded-full ${
                    prod.store === 'Amazon' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {prod.store}
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="font-bold text-xs text-slate-800 leading-snug line-clamp-2">{prod.title}</h4>
                  <div className="flex items-center gap-1">
                    <span className="text-orange-500 font-extrabold text-xs">★</span>
                    <span className="text-[10px] font-bold text-slate-600 font-mono">{prod.rating} / 5</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="font-extrabold text-slate-800 text-sm">{prod.price}</span>
                <a
                  href={prod.affiliateLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white font-black text-[10px] uppercase tracking-wider py-2.5 px-4.5 rounded-xl flex items-center gap-1.5 transition-all shadow-md shadow-emerald-500/10 hover:shadow-emerald-500/20 active:scale-[0.96] cursor-pointer"
                >
                  <span>Buy Now</span> 
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* QUICK INFO MODAL */}
      <AnimatePresence>
        {selectedMaterial && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100"
            >
              <div className="h-44 relative bg-slate-200">
                <img 
                  src={selectedMaterial.image} 
                  alt={selectedMaterial.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <button 
                  onClick={() => setSelectedMaterial(null)}
                  className="absolute top-4 right-4 bg-black/55 text-white font-bold rounded-full w-8 h-8 flex items-center justify-center hover:bg-black/80"
                >
                  ×
                </button>
              </div>

              <div className="p-6 space-y-4">
                <span className="text-[10px] font-black text-orange-500 uppercase font-mono tracking-wider">{selectedMaterial.category}</span>
                <h3 className="font-bold text-slate-800 text-base leading-snug">{selectedMaterial.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed text-justify">{selectedMaterial.description}</p>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Choose subscription plan</p>
                  <div className="grid grid-cols-3 gap-2">
                    {([30, 60, 90] as const).map(days => (
                      <button
                        key={days}
                        onClick={() => setSelectedDuration(days)}
                        className={`py-2 px-1 text-xs font-bold rounded-lg border text-center transition-all ${
                          selectedDuration === days 
                            ? 'border-[#102a71] bg-blue-50 text-[#102a71] font-black' 
                            : 'border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {days} Days Access
                        <span className="block text-[10px] font-normal text-slate-400 mt-0.5">
                          Rs. {getDurationPrice(selectedMaterial.price, days)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setSelectedMaterial(null)}
                    className="flex-1 py-3 text-xs font-bold text-slate-500 border border-slate-200 rounded-xl"
                  >
                    Close info
                  </button>
                  <button
                    onClick={() => {
                      setCheckoutDuration(selectedDuration);
                      setShowCheckout(selectedMaterial);
                      setSelectedMaterial(null);
                    }}
                    className="flex-1 bg-[#102a71] hover:bg-blue-900 text-white font-extrabold text-xs py-3 rounded-xl shadow-xs"
                  >
                    Go to Checkout
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CHECKOUT SIMULATION MODAL */}
      <AnimatePresence>
        {showCheckout && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200"
            >
              <div className="bg-[#102a71] text-white p-5 text-center">
                <span className="text-[10px] font-bold text-orange-400 tracking-wider block uppercase">Material Preparation Gateway</span>
                <h3 className="font-bold text-sm truncate mt-1">{showCheckout.title}</h3>
                <span className="text-[10px] text-slate-300 font-mono block mt-1">{checkoutDuration} Days Digital View Subscription</span>
              </div>

              <form onSubmit={handleCheckoutSubmit} className="p-6 space-y-5">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-500">Subscription total:</span>
                  <span className="font-black text-[#102a71] text-base">Rs. {getDurationPrice(showCheckout.price, checkoutDuration)}</span>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">DUMMY PAYMENT DETAILS</label>
                    <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg text-[11px] text-blue-700 flex gap-2">
                      <CreditCard className="w-5 h-5 flex-shrink-0" />
                      <span>This is a test simulation sandbox. Clicking &ldquo;Confirm Payment&rdquo; will immediately authorize access and save it to your Account!</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Card Holder Name</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        className="w-full text-xs font-semibold p-2.5 border border-slate-200 rounded-lg focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Phone Number</label>
                      <input
                        type="tel"
                        required
                        placeholder="9876543210"
                        className="w-full text-xs font-semibold p-2.5 border border-slate-200 rounded-lg focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowCheckout(null)}
                    className="flex-1 py-2.5 border border-slate-200 text-slate-500 text-xs font-bold rounded-xl hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-2.5 rounded-xl shadow-xs flex items-center justify-center gap-1.5"
                  >
                    {isProcessing ? (
                      <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      "Confirm Payment"
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FULL-SCREEN LOCKED SECURE PDF VIEWER MODAL */}
      <AnimatePresence>
        {selectedViewer && (
          <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-md flex flex-col justify-between z-50 p-4 overflow-hidden">
            {/* Header controls */}
            <div className="bg-slate-800 text-white p-4 rounded-xl flex items-center justify-between border border-slate-700 max-w-5xl mx-auto w-full">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-orange-400" />
                <div>
                  <h4 className="font-extrabold text-xs text-slate-100 truncate max-w-sm md:max-w-md">{selectedViewer.title}</h4>
                  <span className="text-[9px] text-slate-400 font-mono uppercase tracking-widest flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3 text-orange-500" /> Encrypted Secure Sandbox - No Download Enabled
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Print symbol with block */}
                <button 
                  type="button"
                  onClick={() => alert("Crucial Notice: Printing and PDF downloads have been strictly blocked on this secure resource to prevent digital counterfeits.")}
                  className="bg-slate-700 hover:bg-slate-600 text-slate-300 font-bold p-2.5 rounded-lg flex items-center gap-1 text-[11px]"
                >
                  <Ban className="w-4 h-4 text-rose-500" /> Lock Print
                </button>
                <button
                  onClick={() => setSelectedViewer(null)}
                  className="bg-[#102a71] hover:bg-blue-900 text-white font-black px-4 py-2 text-xs rounded-lg shadow-sm"
                >
                  Close Viewer
                </button>
              </div>
            </div>

            {/* Document preview canvas (Blurred simulated rows with real textbook chapters) */}
            <div className="flex-1 max-w-5xl mx-auto w-full bg-slate-950 border border-slate-800 rounded-2xl my-4 overflow-y-auto p-8 relative flex flex-col items-center gap-8 shadow-inner select-none">
              
              {/* Confidentials Stamp overlays */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.03] select-none text-[#102a71] font-mono text-center rotate-45 text-4xl font-black uppercase">
                INDIA 360 JOBS SECURE READER • PRIVATE PREVIEW ONLY • NO COPYING ALLOWED • 
              </div>

              {/* Page 1 */}
              <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-lg p-10 space-y-6 relative shadow-md">
                <div className="absolute top-2.5 right-4 font-mono text-[9px] text-slate-400">PAGE 1 of 54</div>
                <div className="text-center border-b pb-4">
                  <h5 className="font-serif text-sm font-black text-[#102a71] uppercase leading-tight">{selectedViewer.title}</h5>
                  <p className="text-[10px] text-slate-400 font-mono mt-1">Syllabus Guide — Released: May 2026</p>
                </div>
                
                <h6 className="font-extrabold text-[#102a71] text-xs">CHAPTER PART 1: CORE REASONING TRICKS</h6>
                <div className="space-y-3 font-sans text-xs text-slate-600 leading-relaxed text-justify">
                  <p>
                    Competitive examinations check candidate speeds using dynamic mathematical logical relations. Quantitative sequences have distinct properties that let you optimize steps.
                  </p>
                  <p className="font-bold text-[#102a71]">Shortcut Formula 1.A: Sum of First N Consecutive Integers</p>
                  <div className="p-3 bg-slate-50 border rounded font-mono text-center text-[#102a71] font-black text-xs">
                    Sum = [ N * ( N + 1 ) ] / 2
                  </div>
                  <p>
                    Always isolate the sequence parameters before employing complex multiplier arrays. Candidates are requested to perform sequential subtraction on multi-digit numbers first.
                  </p>
                </div>
              </div>

              {/* Page 2 (with Locked visual blurred mock style to show PDF secure logic) */}
              <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-lg p-10 space-y-6 relative shadow-md opacity-90">
                <div className="absolute top-2.5 right-4 font-mono text-[9px] text-slate-400">PAGE 2 of 54</div>
                <h6 className="font-extrabold text-[#102a71] text-xs">CHAPTER PART 2: ADVANCED SECTOR TEST PROBLEMS</h6>
                
                {/* Simulated blur mock text */}
                <div className="space-y-3 select-none filter blur-[4px]">
                  <p className="text-xs text-slate-600">The primary properties of competitive matrix ratios define standard coordinates. In order to solve variables safely, combine columns vertically and solve.</p>
                  <div className="p-3 bg-slate-50 border rounded text-center text-xs">X_i = sum ( y_ij * alpha_j ) + epsilon_i</div>
                  <p className="text-xs text-slate-600">Ensure checking reservation lists, as age exemptions change calculations. Practice writing structural essays on contemporary environment matters weekly.</p>
                </div>

                {/* Locked block indicator overlay */}
                <div className="absolute inset-x-6 inset-y-16 flex flex-col items-center justify-center bg-slate-900/10 backdrop-blur-xs rounded-xl border border-dashed border-orange-300 p-8 text-center space-y-3">
                  <ShieldAlert className="w-8 h-8 text-orange-500 animate-bounce" />
                  <span className="font-black text-[#102a71] text-xs uppercase tracking-wider block">Access Encrypted Preview</span>
                  <p className="text-slate-700 text-[11px] font-sans font-medium px-4 leading-relaxed">
                    This document is encrypted for active subscribers. The secure browser client blocks PDF downloads, programmatic text-scoping, and printer frames.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer warning */}
            <div className="text-center font-mono text-[10px] text-slate-400 bg-slate-950/80 py-2.5 border-t border-slate-800 flex justify-center items-center gap-1.5 w-full">
              <ShieldAlert className="w-4 h-4 text-emerald-500" /> Authorized access licensed to Registered Candidate. Strict warning: Piracy tracking active.
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
