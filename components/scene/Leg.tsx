import React from 'react';
import { LEG_STYLES, LEG_COLORS } from '@/lib/materials';
import { LegStyleId, LegColorId } from '@/lib/types';

interface LegProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  styleId: LegStyleId;
  colorId: LegColorId;
}

export function Leg({ position, rotation, styleId, colorId }: LegProps) {
  const styleProps = LEG_STYLES.find(s => s.id === styleId) || LEG_STYLES[0];
  const colorProps = LEG_COLORS.find(c => c.id === colorId) || LEG_COLORS[0];

  const isMetallic = colorId === 'brushed-steel' || colorId === 'antique-bronze' || colorId === 'gold';
  const roughness = isMetallic ? 0.25 : 0.6;
  const metalness = isMetallic ? 0.85 : 0.1;

  return (
    <group position={position} rotation={rotation || [0, 0, 0]}>
      {styleProps.geometry === 'cylinder' ? (
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.03, 0.025, 0.72, 32]} />
          <meshStandardMaterial color={colorProps.color} roughness={roughness} metalness={metalness} />
        </mesh>
      ) : styleProps.geometry === 'box' ? (
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.06, 0.72, 0.06]} />
          <meshStandardMaterial color={colorProps.color} roughness={roughness} metalness={metalness} />
        </mesh>
      ) : styleProps.geometry === 'hairpin' ? (
        <group>
          {/* Leg 1 */}
          <mesh position={[0.02, 0, 0]} rotation={[0, 0, 0.05]} castShadow receiveShadow>
            <cylinderGeometry args={[0.008, 0.005, 0.72, 16]} />
            <meshStandardMaterial color={colorProps.color} roughness={roughness} metalness={metalness} />
          </mesh>
          {/* Leg 2 */}
          <mesh position={[-0.02, 0, 0]} rotation={[0, 0, -0.05]} castShadow receiveShadow>
            <cylinderGeometry args={[0.008, 0.005, 0.72, 16]} />
            <meshStandardMaterial color={colorProps.color} roughness={roughness} metalness={metalness} />
          </mesh>
        </group>
      ) : styleProps.geometry === 'loop' ? (
        <group>
          <mesh position={[-0.32, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.04, 0.72, 0.04]} />
            <meshStandardMaterial color={colorProps.color} roughness={roughness} metalness={metalness} />
          </mesh>
          <mesh position={[0.32, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.04, 0.72, 0.04]} />
            <meshStandardMaterial color={colorProps.color} roughness={roughness} metalness={metalness} />
          </mesh>
          <mesh position={[0, -0.34, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.68, 0.04, 0.04]} />
            <meshStandardMaterial color={colorProps.color} roughness={roughness} metalness={metalness} />
          </mesh>
          <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.68, 0.04, 0.04]} />
            <meshStandardMaterial color={colorProps.color} roughness={roughness} metalness={metalness} />
          </mesh>
        </group>
      ) : styleProps.geometry === 'k-frame' ? (
        <group>
          {/* Back vertical */}
          <mesh position={[-0.32, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.04, 0.72, 0.04]} />
            <meshStandardMaterial color={colorProps.color} roughness={roughness} metalness={metalness} />
          </mesh>
          {/* Bottom horizontal */}
          <mesh position={[0, -0.34, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.68, 0.04, 0.04]} />
            <meshStandardMaterial color={colorProps.color} roughness={roughness} metalness={metalness} />
          </mesh>
          {/* Top horizontal */}
          <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.68, 0.04, 0.04]} />
            <meshStandardMaterial color={colorProps.color} roughness={roughness} metalness={metalness} />
          </mesh>
          {/* Lower diagonal */}
          <mesh position={[0, -0.16, 0]} rotation={[0, 0, Math.atan2(0.32, -0.64)]} castShadow receiveShadow>
            <boxGeometry args={[0.7155, 0.04, 0.04]} />
            <meshStandardMaterial color={colorProps.color} roughness={roughness} metalness={metalness} />
          </mesh>
          {/* Upper diagonal */}
          <mesh position={[0, 0.16, 0]} rotation={[0, 0, Math.atan2(0.32, 0.64)]} castShadow receiveShadow>
            <boxGeometry args={[0.7155, 0.04, 0.04]} />
            <meshStandardMaterial color={colorProps.color} roughness={roughness} metalness={metalness} />
          </mesh>
        </group>
      ) : styleProps.geometry === 'lattice' ? (
        <group>
          {/* Top Ring */}
          <mesh position={[0, 0.34, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
            <torusGeometry args={[0.45, 0.02, 16, 64]} />
            <meshStandardMaterial color={colorProps.color} roughness={roughness} metalness={metalness} />
          </mesh>
          {/* Bottom Ring */}
          <mesh position={[0, -0.34, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
            <torusGeometry args={[0.45, 0.02, 16, 64]} />
            <meshStandardMaterial color={colorProps.color} roughness={roughness} metalness={metalness} />
          </mesh>
          {/* Slats */}
          {Array.from({ length: 16 }).map((_, i) => {
            const theta = (i / 16) * Math.PI * 2;
            const tilt = Math.PI / 6;
            const L = 0.72 / Math.cos(tilt);
            return (
              <group key={i} rotation={[0, theta, 0]}>
                <group position={[0, 0, 0.45]}>
                  <mesh rotation={[0, 0, tilt]} castShadow receiveShadow>
                    <boxGeometry args={[0.03, L, 0.01]} />
                    <meshStandardMaterial color={colorProps.color} roughness={roughness} metalness={metalness} />
                  </mesh>
                </group>
                <group position={[0, 0, 0.44]}>
                  <mesh rotation={[0, 0, -tilt]} castShadow receiveShadow>
                    <boxGeometry args={[0.03, L, 0.01]} />
                    <meshStandardMaterial color={colorProps.color} roughness={roughness} metalness={metalness} />
                  </mesh>
                </group>
              </group>
            );
          })}
        </group>
      ) : (
        // pedestal
        <group>
          {/* Central pillar */}
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.15, 0.2, 0.72, 32]} />
            <meshStandardMaterial color={colorProps.color} roughness={roughness} metalness={metalness} />
          </mesh>
          {/* Base plate */}
          <mesh position={[0, -0.34, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.3, 0.35, 0.04, 32]} />
            <meshStandardMaterial color={colorProps.color} roughness={roughness} metalness={metalness} />
          </mesh>
        </group>
      )}
    </group>
  );
}
