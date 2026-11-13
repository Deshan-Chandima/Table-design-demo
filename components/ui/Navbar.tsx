'use client';

import React, { useState } from 'react';
import { TABLE_PRESETS } from '@/lib/materials';
import { TableConfig, StudioTheme } from '@/lib/types';

interface NavbarProps {
  config: TableConfig;
  onApplyPreset: (config: TableConfig) => void;
  onRandomize: () => void;
  onReset: () => void;
  onSnapshot: () => void;
  onShare: () => void;
  theme: StudioTheme;
  onToggleTheme: () => void;
}

export function Navbar({
  config,
  onApplyPreset,
  onRandomize,
  onReset,
  onSnapshot,
  onShare,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [presetsOpen, setPresetsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const isDark = theme === 'dark';

  const handleShareClick = () => {
    onShare();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header
      className={`h-14 w-full px-4 sm:px-6 flex items-center justify-between border-b z-30 shrink-0 transition-colors duration-300 ${
        isDark
          ? 'bg-slate-900/95 border-slate-800 text-white'
          : 'bg-white/95 border-slate-200 text-slate-900'
      } backdrop-blur-md`}
    >
      {/* Left: Brand Identity */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-sm text-white">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M5 10v8m14-8v8M3 10l2-4h14l2 4" />
          </svg>
        </div>
        <div className="leading-tight">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm sm:text-base tracking-tight">Atelier 3D</span>
            <span
              className={`hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                isDark ? 'bg-blue-500/20 text-blue-300' : 'bg-blue-50 text-blue-700'
              }`}
            >
              Studio
            </span>
          </div>
          <p className={`text-[11px] hidden sm:block ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {config.tableShape} • {config.tabletopFinish} • {config.legStyle}
          </p>
        </div>
      </div>

      {/* Right: Actions & Presets */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* Presets Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setPresetsOpen(prev => !prev)}
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 transition-colors ${
              isDark
                ? 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200'
                : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
            }`}
          >
            <svg className="w-3.5 h-3.5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
            <span>Presets</span>
            <svg className="w-3 h-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {presetsOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setPresetsOpen(false)}
              />
              <div
                className={`absolute right-0 mt-2 w-64 rounded-xl border shadow-xl p-1.5 z-50 ${
                  isDark
                    ? 'bg-slate-900 border-slate-700 text-slate-100'
                    : 'bg-white border-slate-200 text-slate-800'
                }`}
              >
                <div className={`px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-400'}`}>
                  Curated Styles
                </div>
                {TABLE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      onApplyPreset(preset.config);
                      setPresetsOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-2 rounded-lg transition-colors ${
                      isDark ? 'hover:bg-slate-800' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-semibold">{preset.name}</div>
                    <div className={`text-[11px] mt-0.5 line-clamp-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {preset.description}
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Randomize */}
        <button
          type="button"
          onClick={onRandomize}
          title="Randomize Design"
          className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-medium border flex items-center gap-1.5 transition-colors ${
            isDark
              ? 'border-slate-700 hover:bg-slate-800 text-slate-300'
              : 'border-slate-200 hover:bg-slate-100 text-slate-600'
          }`}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
          </svg>
          <span className="hidden lg:inline">Random</span>
        </button>

        {/* Reset */}
        <button
          type="button"
          onClick={onReset}
          title="Reset to Default"
          className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-medium border flex items-center gap-1.5 transition-colors ${
            isDark
              ? 'border-slate-700 hover:bg-slate-800 text-slate-300'
              : 'border-slate-200 hover:bg-slate-100 text-slate-600'
          }`}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
          </svg>
          <span className="hidden lg:inline">Reset</span>
        </button>

        {/* Snapshot */}
        <button
          type="button"
          onClick={onSnapshot}
          title="Download PNG Snapshot"
          className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-medium border flex items-center gap-1.5 transition-colors ${
            isDark
              ? 'border-slate-700 hover:bg-slate-800 text-slate-300'
              : 'border-slate-200 hover:bg-slate-100 text-slate-600'
          }`}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="hidden md:inline">Snapshot</span>
        </button>

        {/* Share */}
        <button
          type="button"
          onClick={handleShareClick}
          className="px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1.5 shadow-sm transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
          <span>{copied ? 'Copied!' : 'Share'}</span>
        </button>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={onToggleTheme}
          title={isDark ? 'Switch to Light Studio' : 'Switch to Dark Showroom'}
          className={`p-1.5 rounded-lg border transition-colors ${
            isDark
              ? 'border-slate-700 hover:bg-slate-800 text-amber-400'
              : 'border-slate-200 hover:bg-slate-100 text-slate-600'
          }`}
        >
          {isDark ? (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
