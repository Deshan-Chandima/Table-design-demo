import { TableShapeId, TabletopStyleId, TabletopFinishId, LegStyleId, LegColorId } from './types';

export const TABLE_SHAPES: { id: TableShapeId; label: string }[] = [
  { id: 'rectangular', label: 'Rectangular' },
  { id: 'l-shape', label: 'L-Shape' },
  { id: 'round', label: 'Round' },
  { id: 'oval', label: 'Oval' },
];

export const TABLETOP_STYLES: { id: TabletopStyleId; label: string }[] = [
  { id: 'standard', label: 'Standard Edge' },
  { id: 'gaming', label: 'Gaming Edge' },
  { id: 'industrial', label: 'Industrial Metal Trim' },
  { id: 'floating', label: 'Floating (Shadow Gap)' },
];

export const TABLETOP_FINISHES: { id: TabletopFinishId; label: string; color: string; roughness: number; metalness: number; isGlass?: boolean; texture?: string }[] = [
  { id: 'oak', label: 'Oak', color: '#C8A165', roughness: 0.55, metalness: 0, texture: '/textures/oak.png' },
  { id: 'walnut', label: 'Walnut', color: '#5C3A21', roughness: 0.5, metalness: 0, texture: '/textures/walnut.png' },
  { id: 'slate', label: 'Slate', color: '#3B3B3D', roughness: 0.4, metalness: 0.1, texture: '/textures/slate.png' },
  { id: 'glass', label: 'Glass', color: '#EAEAEA', roughness: 0.05, metalness: 0.1, isGlass: true },
  { id: 'marble', label: 'Marble', color: '#F7F7F7', roughness: 0.1, metalness: 0.05, texture: '/textures/marble.png' },
];

export const LEG_STYLES: { id: LegStyleId; label: string; geometry: 'cylinder' | 'box' | 'hairpin' | 'pedestal' | 'loop' | 'k-frame' | 'lattice' }[] = [
  { id: 'round-metal', label: 'Round Metal', geometry: 'cylinder' },
  { id: 'square-wood', label: 'Square Wood', geometry: 'box' },
  { id: 'hairpin', label: 'Hairpin', geometry: 'hairpin' },
  { id: 'pedestal', label: 'Pedestal', geometry: 'pedestal' },
  { id: 'loop-metal', label: 'Loop Frame', geometry: 'loop' },
  { id: 'k-frame', label: 'Geometric K-Frame', geometry: 'k-frame' },
  { id: 'lattice-base', label: 'Woven Lattice', geometry: 'lattice' },
];

export const LEG_COLORS: { id: LegColorId; label: string; color: string }[] = [
  { id: 'matte-black', label: 'Matte Black', color: '#1C1C1E' },
  { id: 'brushed-steel', label: 'Brushed Steel', color: '#A8A9AD' },
  { id: 'antique-bronze', label: 'Antique Bronze', color: '#6B4A2F' },
  { id: 'gold', label: 'Gold', color: '#D4AF37' },
  { id: 'white', label: 'White', color: '#F0F0F0' },
];
