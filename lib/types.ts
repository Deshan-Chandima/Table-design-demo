export type TableShapeId = 'rectangular' | 'l-shape' | 'round' | 'oval';
export type TabletopStyleId = 'standard' | 'gaming' | 'industrial' | 'floating';
export type TabletopFinishId = 'oak' | 'walnut' | 'slate' | 'glass' | 'marble';
export type LegStyleId = 'round-metal' | 'square-wood' | 'hairpin' | 'pedestal' | 'loop-metal' | 'k-frame' | 'lattice-base';
export type LegColorId = 'matte-black' | 'brushed-steel' | 'antique-bronze' | 'gold' | 'white';

export interface TableConfig {
  tableShape: TableShapeId;
  tabletopStyle: TabletopStyleId;
  tabletopFinish: TabletopFinishId;
  legStyle: LegStyleId;
  legColor: LegColorId;
}
