import React from 'react';
import { StudioTheme } from '@/lib/types';
import { ColorSwatchButton } from './ColorSwatchButton';

interface Option {
  id: string;
  label: string;
  color?: string;
  icon?: React.ReactNode;
}

interface OptionGroupProps {
  label: string;
  options: Option[];
  selected: string;
  onSelect: (id: string) => void;
  type?: 'swatch' | 'button' | 'grid';
  theme?: StudioTheme;
}

export function OptionGroup({
  label,
  options,
  selected,
  onSelect,
  type = 'swatch',
  theme = 'light',
}: OptionGroupProps) {
  const isDark = theme === 'dark';

  return (
    <div className="mb-6">
      <h3
        className={`text-xs font-bold uppercase tracking-wider mb-3 ${
          isDark ? 'text-slate-400' : 'text-slate-500'
        }`}
      >
        {label}
      </h3>
      <div
        className={
          type === 'swatch'
            ? 'grid grid-cols-5 gap-1.5'
            : type === 'grid'
            ? 'grid grid-cols-2 gap-2'
            : 'flex flex-col gap-2'
        }
      >
        {options.map((option) =>
          type === 'swatch' && option.color ? (
            <ColorSwatchButton
              key={option.id}
              color={option.color}
              label={option.label}
              isSelected={selected === option.id}
              onClick={() => onSelect(option.id)}
              theme={theme}
            />
          ) : (
            <button
              key={option.id}
              type="button"
              className={`px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all flex items-center gap-2 text-left focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                selected === option.id
                  ? isDark
                    ? 'border-blue-500 bg-blue-500/15 text-blue-300 shadow-sm'
                    : 'border-blue-600 bg-blue-50 text-blue-800 shadow-sm'
                  : isDark
                  ? 'border-slate-700/80 bg-slate-800/50 text-slate-300 hover:bg-slate-800 hover:border-slate-600'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300'
              }`}
              onClick={() => onSelect(option.id)}
              aria-pressed={selected === option.id}
            >
              {option.icon && (
                <span className={`shrink-0 ${selected === option.id ? 'text-blue-500' : 'opacity-60'}`}>
                  {option.icon}
                </span>
              )}
              <span className="truncate">{option.label}</span>
            </button>
          )
        )}
      </div>
    </div>
  );
}
