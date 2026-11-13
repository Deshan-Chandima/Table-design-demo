'use client';

import React, { useState } from 'react';
import {
  TABLE_SHAPES,
  TABLETOP_STYLES,
  TABLETOP_FINISHES,
  LEG_STYLES,
  LEG_COLORS,
  calculateEstimatedPrice,
} from '@/lib/materials';
import {
  TableConfig,
  TableShapeId,
  TabletopStyleId,
  TabletopFinishId,
  LegStyleId,
  LegColorId,
  StudioTheme,
} from '@/lib/types';
import { OptionGroup } from './OptionGroup';

interface SidebarProps {
  config: TableConfig;
  onChange: (config: Partial<TableConfig>) => void;
  theme?: StudioTheme;
}

type SidebarTab = 'shape' | 'top' | 'legs';

function getShapeIcon(id: TableShapeId) {
  switch (id) {
    case 'rectangular':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <rect x="3" y="6" width="18" height="12" rx="1.5" />
        </svg>
      );
    case 'l-shape':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M4 5h16v6h-9v8H4V5z" strokeLinejoin="round" />
        </svg>
      );
    case 'round':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
    case 'oval':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <ellipse cx="12" cy="12" rx="9" ry="5.5" />
        </svg>
      );
  }
}

export function Sidebar({ config, onChange, theme = 'light' }: SidebarProps) {
  const [activeTab, setActiveTab] = useState<SidebarTab>('shape');
  const isDark = theme === 'dark';
  const estimatedPrice = calculateEstimatedPrice(config);

  const handleDimensionChange = (key: 'width' | 'depth' | 'height', value: number) => {
    onChange({
      dimensions: {
        ...config.dimensions,
        [key]: value,
      },
    });
  };

  const tabs: { id: SidebarTab; label: string }[] = [
    { id: 'shape', label: 'Shape & Size' },
    { id: 'top', label: 'Top & Finish' },
    { id: 'legs', label: 'Base & Legs' },
  ];

  return (
    <aside
      className={`w-full md:w-96 border-l flex flex-col h-full z-10 relative transition-colors duration-300 ${
        isDark
          ? 'bg-slate-900 border-slate-800 text-slate-100'
          : 'bg-white border-slate-200 text-slate-900'
      }`}
    >
      {/* Tab Navigation */}
      <div className={`px-4 pt-4 pb-3 border-b ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
        <div
          className={`grid grid-cols-3 gap-1 p-1 rounded-xl ${
            isDark ? 'bg-slate-800/80' : 'bg-slate-100'
          }`}
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all ${
                  active
                    ? isDark
                      ? 'bg-slate-700 text-white shadow-sm'
                      : 'bg-white text-slate-900 shadow-sm'
                    : isDark
                    ? 'text-slate-400 hover:text-slate-200'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Tab Content */}
      <div className="flex-1 overflow-y-auto p-5">
        {activeTab === 'shape' && (
          <div>
            <OptionGroup
              label="Table Shape"
              type="grid"
              options={TABLE_SHAPES.map(s => ({
                id: s.id,
                label: s.label,
                icon: getShapeIcon(s.id),
              }))}
              selected={config.tableShape}
              onSelect={(id) => onChange({ tableShape: id as TableShapeId })}
              theme={theme}
            />

            {/* Parametric Dimensions Sliders */}
            <div className="mt-2">
              <h3
                className={`text-xs font-bold uppercase tracking-wider mb-4 ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                Dimensions (cm)
              </h3>

              <div className="space-y-4">
                {/* Width */}
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>Width</span>
                    <span className="font-semibold text-blue-500">{config.dimensions.width} cm</span>
                  </div>
                  <input
                    type="range"
                    min={120}
                    max={220}
                    step={5}
                    value={config.dimensions.width}
                    onChange={(e) => handleDimensionChange('width', Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>

                {/* Depth */}
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>Depth</span>
                    <span className="font-semibold text-blue-500">{config.dimensions.depth} cm</span>
                  </div>
                  <input
                    type="range"
                    min={60}
                    max={110}
                    step={5}
                    value={config.dimensions.depth}
                    onChange={(e) => handleDimensionChange('depth', Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>

                {/* Height */}
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>Height</span>
                    <span className="font-semibold text-blue-500">{config.dimensions.height} cm</span>
                  </div>
                  <input
                    type="range"
                    min={68}
                    max={82}
                    step={1}
                    value={config.dimensions.height}
                    onChange={(e) => handleDimensionChange('height', Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'top' && (
          <div>
            <OptionGroup
              label="Tabletop Style & Edge"
              type="button"
              options={TABLETOP_STYLES.map(s => ({ id: s.id, label: s.label }))}
              selected={config.tabletopStyle}
              onSelect={(id) => onChange({ tabletopStyle: id as TabletopStyleId })}
              theme={theme}
            />

            <OptionGroup
              label="Surface Finish"
              type="swatch"
              options={TABLETOP_FINISHES.map(f => ({ id: f.id, label: f.label, color: f.color }))}
              selected={config.tabletopFinish}
              onSelect={(id) => onChange({ tabletopFinish: id as TabletopFinishId })}
              theme={theme}
            />
          </div>
        )}

        {activeTab === 'legs' && (
          <div>
            <OptionGroup
              label="Leg & Base Structure"
              type="grid"
              options={LEG_STYLES.map(s => ({ id: s.id, label: s.label }))}
              selected={config.legStyle}
              onSelect={(id) => onChange({ legStyle: id as LegStyleId })}
              theme={theme}
            />

            <OptionGroup
              label="Frame Color & Metal"
              type="swatch"
              options={LEG_COLORS.map(c => ({ id: c.id, label: c.label, color: c.color }))}
              selected={config.legColor}
              onSelect={(id) => onChange({ legColor: id as LegColorId })}
              theme={theme}
            />
          </div>
        )}
      </div>

      {/* Sticky Bottom Summary & Estimate Bar */}
      <div
        className={`p-4 border-t ${
          isDark ? 'border-slate-800 bg-slate-900/95' : 'border-slate-200 bg-slate-50/90'
        }`}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className={`text-[11px] font-medium uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Estimated Build
            </p>
            <p className={`text-xs mt-0.5 capitalize ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {config.dimensions.width}×{config.dimensions.depth}×{config.dimensions.height}cm • {config.tabletopFinish}
            </p>
          </div>
          <div className="text-right">
            <span className="text-xl font-extrabold tracking-tight text-blue-600">
              ${estimatedPrice}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
