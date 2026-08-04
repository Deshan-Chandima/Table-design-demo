import React from 'react';
import { TableShapeId, TabletopStyleId, TabletopFinishId, LegStyleId, LegColorId } from '@/lib/types';
import { Tabletop } from './Tabletop';
import { Leg } from './Leg';

interface TableProps {
  tableShape: TableShapeId;
  tabletopStyle: TabletopStyleId;
  tabletopFinish: TabletopFinishId;
  legStyle: LegStyleId;
  legColor: LegColorId;
}

export function Table({ tableShape, tabletopStyle, tabletopFinish, legStyle, legColor }: TableProps) {
  // Legs: height 0.72, bottom resting at y = 0
  const yCenter = 0.36;

  let legPositions: { pos: [number, number, number]; rot?: [number, number, number] }[] = [];

  if (legStyle === 'pedestal' || legStyle === 'lattice-base') {
    if (tableShape === 'l-shape') {
      legPositions = [
        { pos: [0, yCenter, 0] },
        { pos: [-0.4, yCenter, 0.9] }
      ];
    } else {
      legPositions = [
        { pos: [0, yCenter, 0] }
      ];
    }
  } else if (legStyle === 'loop-metal' || legStyle === 'k-frame') {
    if (tableShape === 'l-shape') {
      legPositions = [
        { pos: [-0.7, yCenter, 0], rot: [0, Math.PI / 2, 0] },
        { pos: [0.7, yCenter, 0], rot: [0, Math.PI / 2, 0] },
        { pos: [-0.4, yCenter, 1.3], rot: [0, 0, 0] },
      ];
    } else if (tableShape === 'round' || tableShape === 'oval') {
      legPositions = [
        { pos: [-0.3, yCenter, 0], rot: [0, Math.PI / 2, 0] },
        { pos: [0.3, yCenter, 0], rot: [0, Math.PI / 2, 0] },
      ];
    } else {
      legPositions = [
        { pos: [-0.7, yCenter, 0], rot: [0, Math.PI / 2, 0] },
        { pos: [0.7, yCenter, 0], rot: [0, Math.PI / 2, 0] },
      ];
    }
  } else {
    if (tableShape === 'l-shape') {
      legPositions = [
        { pos: [-0.7, yCenter, -0.3] },
        { pos: [0.7, yCenter, -0.3] },
        { pos: [0.7, yCenter, 0.3] },
        { pos: [-0.1, yCenter, 0.3] },
        { pos: [-0.7, yCenter, 1.3] },
        { pos: [-0.1, yCenter, 1.3] },
      ];
    } else if (tableShape === 'round') {
      const radius = 0.45;
      legPositions = [
        { pos: [-radius, yCenter, -radius] },
        { pos: [radius, yCenter, -radius] },
        { pos: [-radius, yCenter, radius] },
        { pos: [radius, yCenter, radius] },
      ];
    } else if (tableShape === 'oval') {
      legPositions = [
        { pos: [-0.5, yCenter, -0.25] },
        { pos: [0.5, yCenter, -0.25] },
        { pos: [-0.5, yCenter, 0.25] },
        { pos: [0.5, yCenter, 0.25] },
      ];
    } else {
      legPositions = [
        { pos: [-0.7, yCenter, -0.35] },
        { pos: [0.7, yCenter, -0.35] },
        { pos: [-0.7, yCenter, 0.35] },
        { pos: [0.7, yCenter, 0.35] },
      ];
    }
  }

  return (
    <group>
      <Tabletop shape={tableShape} styleId={tabletopStyle} finish={tabletopFinish} />
      {legPositions.map((leg, index) => (
        <Leg
          key={index}
          position={leg.pos}
          rotation={leg.rot}
          styleId={legStyle}
          colorId={legColor}
        />
      ))}
    </group>
  );
}
