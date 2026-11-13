export type TableShapeId = 'rectangular' | 'l-shape' | 'round' | 'oval';
export type TabletopStyleId = 'standard' | 'gaming' | 'industrial' | 'floating';
export type TabletopFinishId = 'oak' | 'walnut' | 'slate' | 'glass' | 'marble';
export type LegStyleId =
  | 'round-metal'
  | 'square-wood'
  | 'hairpin'
  | 'pedestal'
  | 'loop-metal'
  | 'k-frame'
  | 'lattice-base';
export type LegColorId = 'matte-black' | 'brushed-steel' | 'antique-bronze' | 'gold' | 'white';

export type CameraViewId = 'iso' | 'front' | 'side' | 'top';
export type StudioTheme = 'light' | 'dark';

export interface TableDimensions {
  width: number;  // cm (120 - 220)
  depth: number;  // cm (60 - 110)
  height: number; // cm (68 - 82)
}

export interface TableConfig {
  tableShape: TableShapeId;
  tabletopStyle: TabletopStyleId;
  tabletopFinish: TabletopFinishId;
  legStyle: LegStyleId;
  legColor: LegColorId;
  dimensions: TableDimensions;
}

export interface TablePreset {
  id: string;
  name: string;
  description: string;
  config: TableConfig;
}
