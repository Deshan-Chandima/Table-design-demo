import React from 'react';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { TABLETOP_FINISHES } from '@/lib/materials';
import { TableShapeId, TabletopStyleId, TabletopFinishId } from '@/lib/types';

interface TabletopProps {
  shape: TableShapeId;
  styleId?: TabletopStyleId;
  finish: TabletopFinishId;
  width?: number;
  depth?: number;
  height?: number;
}

interface MaterialProps {
  color: string;
  roughness: number;
  metalness: number;
  texture?: string;
  isGlass?: boolean;
}

function TexturedMaterial({ materialProps }: { materialProps: MaterialProps }) {
  const texture = useTexture(materialProps.texture!);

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
      envMapIntensity={1.1}
    />
  );
}

function GlassMaterial({ materialProps }: { materialProps: MaterialProps }) {
  return (
    <meshPhysicalMaterial
      color={materialProps.color}
      transmission={0.95}
      thickness={0.08}
      ior={1.52}
      roughness={materialProps.roughness}
      metalness={materialProps.metalness}
      clearcoat={1}
      clearcoatRoughness={0.04}
      envMapIntensity={1.6}
      transparent
    />
  );
}

function StandardMaterial({ materialProps }: { materialProps: MaterialProps }) {
  return (
    <meshStandardMaterial
      color={materialProps.color}
      roughness={materialProps.roughness}
      metalness={materialProps.metalness}
    />
  );
}

export function Tabletop({
  shape,
  styleId = 'standard',
  finish,
  width = 1.6,
  depth = 0.9,
  height = 0.74,
}: TabletopProps) {
  const materialProps = TABLETOP_FINISHES.find(f => f.id === finish) || TABLETOP_FINISHES[0];

  const isL = shape === 'l-shape';
  const isRound = shape === 'round';
  const isOval = shape === 'oval';

  const topY = height - 0.02;
  const roundRadius = Math.min(width, depth * 1.6) * 0.44;
  const ovalRadius = width * 0.54;
  const ovalZScale = Math.max(0.45, Math.min(0.85, depth / width));

  const w = isL ? width : width;
  const d = isL ? depth * 0.88 : depth;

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
    <group position={[0, topY, 0]}>
      {/* Shadow Gap Sub-base for Floating Style */}
      {styleId === 'floating' && (
        <mesh position={[0, 0.01, 0]} castShadow receiveShadow>
          {isRound ? (
            <cylinderGeometry args={[roundRadius * 0.72, roundRadius * 0.72, 0.02, 64]} />
          ) : isOval ? (
            <cylinderGeometry args={[ovalRadius * 0.78, ovalRadius * 0.78, 0.02, 64]} />
          ) : (
            <boxGeometry args={[w * 0.8, 0.02, d * 0.68]} />
          )}
          <meshStandardMaterial color="#111111" roughness={0.8} />
        </mesh>
      )}

      {/* Main Tabletop Group - Shifted up if floating */}
      <group position={styleId === 'floating' ? [0, 0.04, 0] : [0, 0, 0]}>
        {/* Main Surface */}
        <mesh castShadow receiveShadow scale={isOval ? [1, 1, ovalZScale] : [1, 1, 1]}>
          {isRound ? (
            <cylinderGeometry
              args={[
                styleId === 'gaming' ? roundRadius - 0.02 : roundRadius,
                styleId === 'gaming' ? roundRadius - 0.02 : roundRadius,
                0.05,
                64,
              ]}
            />
          ) : isOval ? (
            <cylinderGeometry
              args={[
                styleId === 'gaming' ? ovalRadius - 0.02 : ovalRadius,
                styleId === 'gaming' ? ovalRadius - 0.02 : ovalRadius,
                0.05,
                64,
              ]}
            />
          ) : (
            <boxGeometry
              args={
                styleId === 'gaming'
                  ? [w - 0.05, 0.05, d - 0.05]
                  : [w, 0.05, d]
              }
            />
          )}
          {renderMaterial()}
        </mesh>

        {/* Industrial Metal Trim */}
        {styleId === 'industrial' && (
          <group>
            {isRound || isOval ? (
              <mesh scale={isOval ? [1, 1, ovalZScale] : [1, 1, 1]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[isOval ? ovalRadius : roundRadius, 0.026, 16, 64]} />
                <meshStandardMaterial color="#888888" roughness={0.2} metalness={0.9} />
              </mesh>
            ) : (
              <group>
                <mesh position={[0, 0, d / 2]}>
                  <boxGeometry args={[w + 0.02, 0.06, 0.02]} />
                  <meshStandardMaterial color="#888888" roughness={0.2} metalness={0.9} />
                </mesh>
                <mesh position={[0, 0, -d / 2]}>
                  <boxGeometry args={[w + 0.02, 0.06, 0.02]} />
                  <meshStandardMaterial color="#888888" roughness={0.2} metalness={0.9} />
                </mesh>
                <mesh position={[-w / 2, 0, 0]}>
                  <boxGeometry args={[0.02, 0.06, d + 0.02]} />
                  <meshStandardMaterial color="#888888" roughness={0.2} metalness={0.9} />
                </mesh>
                <mesh position={[w / 2, 0, 0]}>
                  <boxGeometry args={[0.02, 0.06, d + 0.02]} />
                  <meshStandardMaterial color="#888888" roughness={0.2} metalness={0.9} />
                </mesh>
              </group>
            )}
          </group>
        )}

        {/* Gaming LED Edge */}
        {styleId === 'gaming' && (
          <mesh position={[0, -0.01, 0]} scale={isOval ? [1, 1, ovalZScale] : [1, 1, 1]}>
            {isRound ? (
              <cylinderGeometry args={[roundRadius, roundRadius, 0.02, 64]} />
            ) : isOval ? (
              <cylinderGeometry args={[ovalRadius, ovalRadius, 0.02, 64]} />
            ) : (
              <boxGeometry args={[w - 0.02, 0.02, d - 0.02]} />
            )}
            <meshStandardMaterial color="#00ffcc" emissive="#00ffcc" emissiveIntensity={2} toneMapped={false} />
          </mesh>
        )}

        {/* Return piece if L-shape */}
        {isL && (
          <group position={[-w * 0.25, 0, d * 0.5 + 0.45]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={styleId === 'gaming' ? [w * 0.48 - 0.04, 0.05, 0.9] : [w * 0.48, 0.05, 0.95]} />
              {renderMaterial()}
            </mesh>
            {styleId === 'industrial' && (
              <group>
                <mesh position={[0, 0, 0.475]}>
                  <boxGeometry args={[w * 0.48 + 0.02, 0.06, 0.02]} />
                  <meshStandardMaterial color="#888888" roughness={0.2} metalness={0.9} />
                </mesh>
                <mesh position={[w * 0.24, 0, 0]}>
                  <boxGeometry args={[0.02, 0.06, 0.97]} />
                  <meshStandardMaterial color="#888888" roughness={0.2} metalness={0.9} />
                </mesh>
              </group>
            )}
            {styleId === 'gaming' && (
              <mesh position={[0, -0.01, 0]}>
                <boxGeometry args={[w * 0.48 - 0.02, 0.02, 0.93]} />
                <meshStandardMaterial color="#00ffcc" emissive="#00ffcc" emissiveIntensity={2} toneMapped={false} />
              </mesh>
            )}
          </group>
        )}
      </group>
    </group>
  );
}
