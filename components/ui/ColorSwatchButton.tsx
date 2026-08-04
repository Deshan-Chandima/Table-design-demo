import React from 'react';

interface ColorSwatchButtonProps {
  color: string;
  label: string;
  isSelected: boolean;
  onClick: () => void;
}

export function ColorSwatchButton({ color, label, isSelected, onClick }: ColorSwatchButtonProps) {
  return (
    <button
      type="button"
      className={`flex flex-col items-center gap-2 rounded-lg p-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 ${
        isSelected ? 'bg-gray-100' : 'hover:bg-gray-50'
      }`}
      onClick={onClick}
      aria-pressed={isSelected}
    >
      <div
        className={`w-10 h-10 rounded-full border-2 transition-transform shadow-sm ${
          isSelected ? 'border-blue-500 scale-110 ring-2 ring-blue-200' : 'border-gray-300'
        }`}
        style={{ backgroundColor: color }}
      />
      <span className={`text-xs font-medium ${isSelected ? 'text-blue-700' : 'text-gray-700'}`}>
        {label}
      </span>
    </button>
  );
}
