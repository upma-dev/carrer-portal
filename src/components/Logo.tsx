/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import logoImg from '../assets/images/logo.png';
import { Briefcase } from 'lucide-react';

interface LogoProps {
  className?: string;
  showSlogan?: boolean;
}

export default function Logo({ className = '', showSlogan = false }: LogoProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`flex flex-col items-start select-none ${className}`} id="app-logo-container">
      <div className="flex items-center gap-3">
        {!hasError ? (
          <img
            src={logoImg}
            alt="India 360 Jobs Logo"
            onError={() => setHasError(true)}
            className="h-12 sm:h-14 md:h-16 w-auto object-contain max-w-[280px] drop-shadow-[0_2px_8px_rgba(16,42,113,0.1)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 pointer-events-none"
          />
        ) : (
          <div className="flex items-center gap-2.5 bg-gradient-to-r from-[#102a71] to-[#183c9c] text-white px-4.5 py-2.5 sm:px-5 sm:py-3 rounded-2xl border border-white/10 shadow-lg hover:scale-[1.02] transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center shadow-md border border-orange-400">
              <Briefcase className="w-5.5 h-5.5 text-white" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1 font-sans font-black text-base sm:text-lg tracking-tight text-white uppercase">
                <span>India</span>
                <span className="text-orange-400">360</span>
                <span className="text-emerald-400">Jobs</span>
              </div>
              <span className="text-[10px] sm:text-xs text-slate-300 font-mono tracking-widest font-black uppercase">Career Portal</span>
            </div>
          </div>
        )}
      </div>
      {showSlogan && (
        <span className="text-[10px] sm:text-xs font-black text-slate-500 tracking-wider uppercase font-mono mt-1 ml-1 flex items-center gap-1.5">
          <span>Nurturing Bharat&#39;s Careers</span>
          <span className="inline-flex gap-0.5 items-center">
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" />
            <span className="w-1.5 h-1.5 bg-white border border-slate-300 rounded-full" />
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
          </span>
        </span>
      )}
    </div>
  );
}
