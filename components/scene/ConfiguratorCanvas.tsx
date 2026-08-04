'use client';

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { TableConfig } from '@/lib/types';
import { Table } from './Table';
import { GroundShadow } from './GroundShadow';

interface ConfiguratorCanvasProps {
  config: TableConfig;
}

export function ConfiguratorCanvas({ config }: ConfiguratorCanvasProps) {
  return (
    <div className="w-full h-full bg-gradient-to-b from-gray-50 to-gray-200">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [4, 2.5, 5.5], fov: 45 }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[5, 8, 5]}
          intensity={1}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        
        <Suspense fallback={null}>
          <Table
            tableShape={config.tableShape}
            tabletopStyle={config.tabletopStyle}
            tabletopFinish={config.tabletopFinish}
            legStyle={config.legStyle}
            legColor={config.legColor}
          />
          <GroundShadow />
          <Environment preset="city" />
        </Suspense>

        {/* 
          OrbitControls constraints:
          minPolarAngle & maxPolarAngle prevent the camera from going below the ground plane (0.15 to 1.45 rad).
          minDistance & maxDistance keep the table in view.
        */}
        <OrbitControls
          enableDamping
          target={[0, 0.5, 0]}
          minPolarAngle={0.15}
          maxPolarAngle={1.45}
          minDistance={3}
          maxDistance={9}
        />
      </Canvas>
    </div>
  );
}
