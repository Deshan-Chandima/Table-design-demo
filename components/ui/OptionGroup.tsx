import React from 'react';
import { ColorSwatchButton } from './ColorSwatchButton';

interface Option {
  id: string;
  label: string;
  color?: string;
}

interface OptionGroupProps {
  label: string;
  options: Option[];
  selected: string;
  onSelect: (id: string) => void;
  type?: 'swatch' | 'button';
}

export function OptionGroup({ label, options, selected, onSelect, type = 'swatch' }: OptionGroupProps) {
  return (
    <div className="mb-8">
      <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">
        {label}
      </h3>
      <div className={type === 'swatch' ? 'flex flex-wrap gap-3' : 'flex flex-col gap-2'}>
        {options.map((option) => (
          type === 'swatch' && option.color ? (
            <ColorSwatchButton
              key={option.id}
              color={option.color}
              label={option.label}
              isSelected={selected === option.id}
              onClick={() => onSelect(option.id)}
            />
          ) : (
            <button
              key={option.id}
              type="button"
              className={`px-4 py-3 rounded-lg border text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 ${
                selected === option.id
                  ? 'border-blue-500 bg-blue-50 text-blue-800 shadow-sm'
                  : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-300'
              }`}
              onClick={() => onSelect(option.id)}
              aria-pressed={selected === option.id}
            >
              {option.label}
            </button>
          )
        ))}
      </div>
    </div>
  );
}
