import {
  TableShapeId,
  TabletopStyleId,
  TabletopFinishId,
  LegStyleId,
  LegColorId,
  TableConfig,
  TablePreset,
} from './types';

export const DEFAULT_CONFIG: TableConfig = {
  tableShape: 'rectangular',
  tabletopStyle: 'standard',
  tabletopFinish: 'oak',
  legStyle: 'round-metal',
  legColor: 'matte-black',
  dimensions: {
    width: 160,
    depth: 90,
    height: 74,
  },
};

export const TABLE_SHAPES: { id: TableShapeId; label: string; basePrice: number }[] = [
  { id: 'rectangular', label: 'Rectangular', basePrice: 320 },
  { id: 'l-shape', label: 'L-Shape', basePrice: 480 },
  { id: 'round', label: 'Round', basePrice: 340 },
  { id: 'oval', label: 'Oval', basePrice: 380 },
];

export const TABLETOP_STYLES: { id: TabletopStyleId; label: string; priceDelta: number }[] = [
  { id: 'standard', label: 'Standard Edge', priceDelta: 0 },
  { id: 'gaming', label: 'Gaming Edge', priceDelta: 85 },
  { id: 'industrial', label: 'Industrial Metal Trim', priceDelta: 110 },
  { id: 'floating', label: 'Floating (Shadow Gap)', priceDelta: 95 },
];

export const TABLETOP_FINISHES: {
  id: TabletopFinishId;
  label: string;
  color: string;
  roughness: number;
  metalness: number;
  isGlass?: boolean;
  texture?: string;
  priceDelta: number;
}[] = [
  { id: 'oak', label: 'Oak', color: '#C8A165', roughness: 0.55, metalness: 0, texture: '/textures/oak.png', priceDelta: 60 },
  { id: 'walnut', label: 'Walnut', color: '#5C3A21', roughness: 0.5, metalness: 0, texture: '/textures/walnut.png', priceDelta: 110 },
  { id: 'slate', label: 'Slate', color: '#3B3B3D', roughness: 0.4, metalness: 0.1, texture: '/textures/slate.png', priceDelta: 130 },
  { id: 'glass', label: 'Glass', color: '#EAEAEA', roughness: 0.05, metalness: 0.1, isGlass: true, priceDelta: 150 },
  { id: 'marble', label: 'Marble', color: '#F7F7F7', roughness: 0.1, metalness: 0.05, texture: '/textures/marble.png', priceDelta: 220 },
];

export const LEG_STYLES: {
  id: LegStyleId;
  label: string;
  geometry: 'cylinder' | 'box' | 'hairpin' | 'pedestal' | 'loop' | 'k-frame' | 'lattice';
  priceDelta: number;
}[] = [
  { id: 'round-metal', label: 'Round Metal', geometry: 'cylinder', priceDelta: 40 },
  { id: 'square-wood', label: 'Square Wood', geometry: 'box', priceDelta: 65 },
  { id: 'hairpin', label: 'Hairpin', geometry: 'hairpin', priceDelta: 55 },
  { id: 'pedestal', label: 'Pedestal', geometry: 'pedestal', priceDelta: 120 },
  { id: 'loop-metal', label: 'Loop Frame', geometry: 'loop', priceDelta: 110 },
  { id: 'k-frame', label: 'Geometric K-Frame', geometry: 'k-frame', priceDelta: 135 },
  { id: 'lattice-base', label: 'Woven Lattice', geometry: 'lattice', priceDelta: 180 },
];

export const LEG_COLORS: { id: LegColorId; label: string; color: string }[] = [
  { id: 'matte-black', label: 'Matte Black', color: '#1C1C1E' },
  { id: 'brushed-steel', label: 'Brushed Steel', color: '#A8A9AD' },
  { id: 'antique-bronze', label: 'Antique Bronze', color: '#6B4A2F' },
  { id: 'gold', label: 'Gold', color: '#D4AF37' },
  { id: 'white', label: 'White', color: '#F0F0F0' },
];

export const TABLE_PRESETS: TablePreset[] = [
  {
    id: 'minimalist-studio',
    name: 'Minimalist Studio',
    description: 'Clean oak rectangular top with matte black round legs',
    config: DEFAULT_CONFIG,
  },
  {
    id: 'executive-walnut',
    name: 'Executive Walnut',
    description: 'Rich walnut floating top on geometric K-frame bronze',
    config: {
      tableShape: 'rectangular',
      tabletopStyle: 'floating',
      tabletopFinish: 'walnut',
      legStyle: 'k-frame',
      legColor: 'antique-bronze',
      dimensions: { width: 190, depth: 95, height: 75 },
    },
  },
  {
    id: 'pro-gaming',
    name: 'Pro Gaming L-Desk',
    description: 'Ergonomic L-shape slate top with LED edge & loop frame',
    config: {
      tableShape: 'l-shape',
      tabletopStyle: 'gaming',
      tabletopFinish: 'slate',
      legStyle: 'loop-metal',
      legColor: 'matte-black',
      dimensions: { width: 170, depth: 85, height: 74 },
    },
  },
  {
    id: 'luxury-marble',
    name: 'Luxury Marble Dining',
    description: 'Oval polished marble top with woven lattice gold base',
    config: {
      tableShape: 'oval',
      tabletopStyle: 'standard',
      tabletopFinish: 'marble',
      legStyle: 'lattice-base',
      legColor: 'gold',
      dimensions: { width: 180, depth: 100, height: 76 },
    },
  },
];

export function calculateEstimatedPrice(config: TableConfig): number {
  const shapePrice = TABLE_SHAPES.find(s => s.id === config.tableShape)?.basePrice ?? 320;
  const stylePrice = TABLETOP_STYLES.find(s => s.id === config.tabletopStyle)?.priceDelta ?? 0;
  const finishPrice = TABLETOP_FINISHES.find(f => f.id === config.tabletopFinish)?.priceDelta ?? 0;
  const legPrice = LEG_STYLES.find(l => l.id === config.legStyle)?.priceDelta ?? 0;

  // Size multiplier relative to default 160x90
  const areaRatio = (config.dimensions.width * config.dimensions.depth) / (160 * 90);
  const sizeAdjustment = Math.round((areaRatio - 1) * 140);

  return Math.max(250, shapePrice + stylePrice + finishPrice + legPrice + sizeAdjustment);
}
