import React from 'react';
import { TABLETOP_FINISHES } from '@/lib/materials';
import { TableShapeId, TabletopStyleId, TabletopFinishId } from '@/lib/types';

interface TabletopProps {
  shape: TableShapeId;
  styleId?: TabletopStyleId;
  finish: TabletopFinishId;
}

import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

function TexturedMaterial({ materialProps }: { materialProps: any }) {
  const texture = useTexture(materialProps.texture);
  
  // Configure texture repeating for better tiling
  React.useEffect(() => {
    if (texture) {
      texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.set(3, 3);
      texture.needsUpdate = true;
    }
  }, [texture]);

  return (
    <meshStandardMaterial 
      map={texture}
      color="#ffffff"
      roughness={materialProps.roughness}
      metalness={materialProps.metalness}
    />
  );
}

function GlassMaterial({ materialProps }: { materialProps: any }) {
  return (
    <meshPhysicalMaterial
      color={materialProps.color}
      transmission={1}
      thickness={0.05}
      ior={1.5}
      roughness={materialProps.roughness}
      metalness={materialProps.metalness}
      transparent
    />
  );
}

function StandardMaterial({ materialProps }: { materialProps: any }) {
  return (
    <meshStandardMaterial 
      color={materialProps.color}
      roughness={materialProps.roughness}
      metalness={materialProps.metalness}
    />
  );
}

export function Tabletop({ shape, styleId = 'standard', finish }: TabletopProps) {
  const materialProps = TABLETOP_FINISHES.find(f => f.id === finish) || TABLETOP_FINISHES[0];

  const isL = shape === 'l-shape';
  const isRound = shape === 'round';
  const isOval = shape === 'oval';

  const renderMaterial = () => {
    if (materialProps.isGlass) {
      return <GlassMaterial materialProps={materialProps} />;
    }
    if (materialProps.texture) {
      return <TexturedMaterial materialProps={materialProps} />;
    }
    return <StandardMaterial materialProps={materialProps} />;
  };

  return (
    <group position={[0, 0.72, 0]}>
      {/* Shadow Gap Sub-base for Floating Style */}
      {styleId === 'floating' && (
        <mesh position={[0, 0.01, 0]} castShadow receiveShadow>
          {isRound ? (
            <cylinderGeometry args={[0.5, 0.5, 0.02, 64]} />
          ) : isOval ? (
            <cylinderGeometry args={[0.7, 0.7, 0.02, 64]} />
          ) : (
            <boxGeometry args={isL ? [1.2, 0.02, 0.5] : [1.3, 0.02, 0.6]} />
          )}
          <meshStandardMaterial color="#111111" roughness={0.8} />
        </mesh>
      )}

      {/* Main Tabletop Group - Shifted up if floating */}
      <group position={styleId === 'floating' ? [0, 0.04, 0] : [0, 0, 0]}>
        
        {/* Main Surface */}
        <mesh castShadow receiveShadow scale={isOval ? [1, 1, 0.6] : [1, 1, 1]}>
          {isRound ? (
            <cylinderGeometry args={[styleId === 'gaming' ? 0.68 : 0.7, styleId === 'gaming' ? 0.68 : 0.7, 0.05, 64]} />
          ) : isOval ? (
            <cylinderGeometry args={[styleId === 'gaming' ? 0.88 : 0.9, styleId === 'gaming' ? 0.88 : 0.9, 0.05, 64]} />
          ) : (
            <boxGeometry args={
              isL
                ? (styleId === 'gaming' ? [1.55, 0.05, 0.75] : [1.6, 0.05, 0.8])
                : (styleId === 'gaming' ? [1.55, 0.05, 0.85] : [1.6, 0.05, 0.9])
            } />
          )}
          {renderMaterial()}
        </mesh>

        {/* Industrial Metal Trim */}
        {styleId === 'industrial' && (
          <group>
            {isRound || isOval ? (
              <mesh scale={isOval ? [1, 1, 0.6] : [1, 1, 1]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[isOval ? 0.9 : 0.7, 0.03, 16, 64]} />
                <meshStandardMaterial color="#888888" roughness={0.2} metalness={0.9} />
              </mesh>
            ) : (
              <group>
                {/* Simplified bounding box trim for rectangular/L-shape to simulate heavy edge */}
                <mesh position={[0, 0, isL ? 0.4 : 0.45]}>
                  <boxGeometry args={isL ? [1.62, 0.06, 0.02] : [1.62, 0.06, 0.02]} />
                  <meshStandardMaterial color="#888888" roughness={0.2} metalness={0.9} />
                </mesh>
                <mesh position={[0, 0, isL ? -0.4 : -0.45]}>
                  <boxGeometry args={isL ? [1.62, 0.06, 0.02] : [1.62, 0.06, 0.02]} />
                  <meshStandardMaterial color="#888888" roughness={0.2} metalness={0.9} />
                </mesh>
                <mesh position={[-0.8, 0, 0]}>
                  <boxGeometry args={isL ? [0.02, 0.06, 0.82] : [0.02, 0.06, 0.92]} />
                  <meshStandardMaterial color="#888888" roughness={0.2} metalness={0.9} />
                </mesh>
                <mesh position={[0.8, 0, 0]}>
                  <boxGeometry args={isL ? [0.02, 0.06, 0.82] : [0.02, 0.06, 0.92]} />
                  <meshStandardMaterial color="#888888" roughness={0.2} metalness={0.9} />
                </mesh>
              </group>
            )}
          </group>
        )}
        
        {/* Gaming LED Edge for Main */}
        {styleId === 'gaming' && (
          <mesh position={[0, -0.01, 0]} scale={isOval ? [1, 1, 0.6] : [1, 1, 1]}>
            {isRound ? (
              <cylinderGeometry args={[0.7, 0.7, 0.02, 64]} />
            ) : isOval ? (
              <cylinderGeometry args={[0.9, 0.9, 0.02, 64]} />
            ) : (
              <boxGeometry args={isL ? [1.58, 0.02, 0.78] : [1.58, 0.02, 0.88]} />
            )}
            <meshStandardMaterial color="#00ffcc" emissive="#00ffcc" emissiveIntensity={2} toneMapped={false} />
          </mesh>
        )}

        {/* Return piece if L-shape */}
        {isL && (
          <group position={[-0.4, 0, 0.9]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={styleId === 'gaming' ? [0.75, 0.05, 0.95] : [0.8, 0.05, 1.0]} />
              {renderMaterial()}
            </mesh>
            {/* L-Shape Industrial Trim for return piece */}
            {styleId === 'industrial' && (
              <group>
                <mesh position={[0, 0, 0.5]}>
                  <boxGeometry args={[0.82, 0.06, 0.02]} />
                  <meshStandardMaterial color="#888888" roughness={0.2} metalness={0.9} />
                </mesh>
                <mesh position={[0.4, 0, 0]}>
                  <boxGeometry args={[0.02, 0.06, 1.02]} />
                  <meshStandardMaterial color="#888888" roughness={0.2} metalness={0.9} />
                </mesh>
              </group>
            )}
            {styleId === 'gaming' && (
              <mesh position={[0, -0.01, 0]}>
                <boxGeometry args={[0.78, 0.02, 0.98]} />
                <meshStandardMaterial color="#00ffcc" emissive="#00ffcc" emissiveIntensity={2} toneMapped={false} />
              </mesh>
            )}
          </group>
        )}
      </group>
    </group>
  );
}
