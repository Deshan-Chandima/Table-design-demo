import React from 'react';
import { Html, Line } from '@react-three/drei';
import {
  TableShapeId,
  TabletopStyleId,
  TabletopFinishId,
  LegStyleId,
  LegColorId,
  TableDimensions,
} from '@/lib/types';
import { Tabletop } from './Tabletop';
import { Leg } from './Leg';

interface TableProps {
  tableShape: TableShapeId;
  tabletopStyle: TabletopStyleId;
  tabletopFinish: TabletopFinishId;
  legStyle: LegStyleId;
  legColor: LegColorId;
  dimensions: TableDimensions;
  showDimensions?: boolean;
}

export function Table({
  tableShape,
  tabletopStyle,
  tabletopFinish,
  legStyle,
  legColor,
  dimensions,
  showDimensions = false,
}: TableProps) {
  const widthM = dimensions.width / 100;
  const depthM = dimensions.depth / 100;
  const heightM = dimensions.height / 100;

  const legHeight = heightM - 0.02;
  const yCenter = legHeight / 2;

  const xOffset = widthM * 0.43;
  const zOffset = depthM * 0.39;

  let legPositions: { pos: [number, number, number]; rot?: [number, number, number] }[] = [];

  if (legStyle === 'pedestal' || legStyle === 'lattice-base') {
    if (tableShape === 'l-shape') {
      legPositions = [
        { pos: [0, yCenter, 0] },
        { pos: [-widthM * 0.25, yCenter, depthM * 0.5 + 0.45] },
      ];
    } else {
      legPositions = [{ pos: [0, yCenter, 0] }];
    }
  } else if (legStyle === 'loop-metal' || legStyle === 'k-frame') {
    if (tableShape === 'l-shape') {
      legPositions = [
        { pos: [-xOffset, yCenter, 0], rot: [0, Math.PI / 2, 0] },
        { pos: [xOffset, yCenter, 0], rot: [0, Math.PI / 2, 0] },
        { pos: [-widthM * 0.25, yCenter, depthM * 0.5 + 0.8], rot: [0, 0, 0] },
      ];
    } else if (tableShape === 'round' || tableShape === 'oval') {
      legPositions = [
        { pos: [-widthM * 0.2, yCenter, 0], rot: [0, Math.PI / 2, 0] },
        { pos: [widthM * 0.2, yCenter, 0], rot: [0, Math.PI / 2, 0] },
      ];
    } else {
      legPositions = [
        { pos: [-xOffset, yCenter, 0], rot: [0, Math.PI / 2, 0] },
        { pos: [xOffset, yCenter, 0], rot: [0, Math.PI / 2, 0] },
      ];
    }
  } else {
    if (tableShape === 'l-shape') {
      const returnZ = depthM * 0.44 + 0.82;
      const returnLeftX = -widthM * 0.43;
      const returnRightX = -widthM * 0.06;
      legPositions = [
        { pos: [-xOffset, yCenter, -depthM * 0.34] },
        { pos: [xOffset, yCenter, -depthM * 0.34] },
        { pos: [xOffset, yCenter, depthM * 0.34] },
        { pos: [returnRightX, yCenter, depthM * 0.34] },
        { pos: [returnLeftX, yCenter, returnZ] },
        { pos: [returnRightX, yCenter, returnZ] },
      ];
    } else if (tableShape === 'round') {
      const radius = Math.min(widthM, depthM * 1.6) * 0.28;
      legPositions = [
        { pos: [-radius, yCenter, -radius] },
        { pos: [radius, yCenter, -radius] },
        { pos: [-radius, yCenter, radius] },
        { pos: [radius, yCenter, radius] },
      ];
    } else if (tableShape === 'oval') {
      const ox = widthM * 0.32;
      const oz = depthM * 0.28;
      legPositions = [
        { pos: [-ox, yCenter, -oz] },
        { pos: [ox, yCenter, -oz] },
        { pos: [-ox, yCenter, oz] },
        { pos: [ox, yCenter, oz] },
      ];
    } else {
      legPositions = [
        { pos: [-xOffset, yCenter, -zOffset] },
        { pos: [xOffset, yCenter, -zOffset] },
        { pos: [-xOffset, yCenter, zOffset] },
        { pos: [xOffset, yCenter, zOffset] },
      ];
    }
  }

  return (
    <group>
      <Tabletop
        shape={tableShape}
        styleId={tabletopStyle}
        finish={tabletopFinish}
        width={widthM}
        depth={depthM}
        height={heightM}
      />
      {legPositions.map((leg, index) => (
        <Leg
          key={index}
          position={leg.pos}
          rotation={leg.rot}
          styleId={legStyle}
          colorId={legColor}
          legHeight={legHeight}
        />
      ))}

      {/* Optional 3D Dimension Guides */}
      {showDimensions && (
        <group>
          {/* Width Line */}
          <Line
            points={[
              [-widthM / 2, 0.02, depthM / 2 + 0.28],
              [widthM / 2, 0.02, depthM / 2 + 0.28],
            ]}
            color="#3b82f6"
            lineWidth={1.5}
          />
          <Html position={[0, 0.06, depthM / 2 + 0.28]} center>
            <div className="px-2 py-0.5 rounded-full bg-slate-900/85 text-white text-[11px] font-semibold whitespace-nowrap shadow backdrop-blur-sm border border-white/15">
              W: {dimensions.width} cm
            </div>
          </Html>

          {/* Depth Line */}
          <Line
            points={[
              [widthM / 2 + 0.25, 0.02, -depthM / 2],
              [widthM / 2 + 0.25, 0.02, depthM / 2],
            ]}
            color="#3b82f6"
            lineWidth={1.5}
          />
          <Html position={[widthM / 2 + 0.25, 0.06, 0]} center>
            <div className="px-2 py-0.5 rounded-full bg-slate-900/85 text-white text-[11px] font-semibold whitespace-nowrap shadow backdrop-blur-sm border border-white/15">
              D: {dimensions.depth} cm
            </div>
          </Html>

          {/* Height Line */}
          <Line
            points={[
              [-widthM / 2 - 0.22, 0, -depthM / 2],
              [-widthM / 2 - 0.22, heightM, -depthM / 2],
            ]}
            color="#10b981"
            lineWidth={1.5}
          />
          <Html position={[-widthM / 2 - 0.22, heightM / 2, -depthM / 2]} center>
            <div className="px-2 py-0.5 rounded-full bg-emerald-900/85 text-white text-[11px] font-semibold whitespace-nowrap shadow backdrop-blur-sm border border-white/15">
              H: {dimensions.height} cm
            </div>
          </Html>
        </group>
      )}
    </group>
  );
}
