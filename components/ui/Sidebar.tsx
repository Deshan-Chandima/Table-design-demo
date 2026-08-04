'use client';

import React from 'react';
import { TABLE_SHAPES, TABLETOP_STYLES, TABLETOP_FINISHES, LEG_STYLES, LEG_COLORS } from '@/lib/materials';
import { TableConfig, TableShapeId, TabletopStyleId, TabletopFinishId, LegStyleId, LegColorId } from '@/lib/types';
import { OptionGroup } from './OptionGroup';

interface SidebarProps {
  config: TableConfig;
  onChange: (config: Partial<TableConfig>) => void;
}

export function Sidebar({ config, onChange }: SidebarProps) {
  return (
    <aside className="w-full md:w-80 bg-white border-l border-gray-200 shadow-2xl flex flex-col p-6 overflow-y-auto h-full z-10 relative">
      <div className="mb-8 border-b border-gray-100 pb-6">
        <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Table Configurator</h2>
        <p className="text-sm text-gray-500 mt-1">Customize your perfect table in 3D.</p>
      </div>
      
      <OptionGroup
        label="Table Shape"
        type="button"
        options={TABLE_SHAPES.map(s => ({ id: s.id, label: s.label }))}
        selected={config.tableShape}
        onSelect={(id) => onChange({ tableShape: id as TableShapeId })}
      />
      
      <OptionGroup
        label="Tabletop Style"
        type="button"
        options={TABLETOP_STYLES.map(s => ({ id: s.id, label: s.label }))}
        selected={config.tabletopStyle}
        onSelect={(id) => onChange({ tabletopStyle: id as TabletopStyleId })}
      />
      
      <OptionGroup
        label="Tabletop Finish"
        type="swatch"
        options={TABLETOP_FINISHES.map(f => ({ id: f.id, label: f.label, color: f.color }))}
        selected={config.tabletopFinish}
        onSelect={(id) => onChange({ tabletopFinish: id as TabletopFinishId })}
      />
      
      <OptionGroup
        label="Leg Style"
        type="button"
        options={LEG_STYLES.map(s => ({ id: s.id, label: s.label }))}
        selected={config.legStyle}
        onSelect={(id) => onChange({ legStyle: id as LegStyleId })}
      />
      
      <OptionGroup
        label="Leg Color"
        type="swatch"
        options={LEG_COLORS.map(c => ({ id: c.id, label: c.label, color: c.color }))}
        selected={config.legColor}
        onSelect={(id) => onChange({ legColor: id as LegColorId })}
      />
    </aside>
  );
}
