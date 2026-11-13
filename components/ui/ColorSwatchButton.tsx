import React from 'react';
import { StudioTheme } from '@/lib/types';

interface ColorSwatchButtonProps {
  color: string;
  label: string;
  isSelected: boolean;
  onClick: () => void;
  theme?: StudioTheme;
}

export function ColorSwatchButton({
  color,
  label,
  isSelected,
  onClick,
  theme = 'light',
}: ColorSwatchButtonProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className={`flex flex-col items-center gap-1.5 rounded-xl p-2 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 ${
        isSelected
          ? isDark
            ? 'bg-slate-800 ring-1 ring-blue-500/60'
            : 'bg-blue-50/70 ring-1 ring-blue-200'
          : isDark
          ? 'hover:bg-slate-800/60'
          : 'hover:bg-slate-100/70'
      }`}
      onClick={onClick}
      aria-pressed={isSelected}
    >
      <div
        className={`w-9 h-9 rounded-full border-2 transition-transform shadow-sm ${
          isSelected
            ? 'border-blue-500 scale-110 ring-2 ring-blue-400/30'
            : isDark
            ? 'border-slate-600'
            : 'border-slate-300'
        }`}
        style={{ backgroundColor: color }}
      />
      <span
        className={`text-[11px] font-medium text-center leading-tight ${
          isSelected
            ? isDark
              ? 'text-blue-300'
              : 'text-blue-700'
            : isDark
            ? 'text-slate-300'
            : 'text-slate-700'
        }`}
      >
        {label}
      </span>
    </button>
  );
}
