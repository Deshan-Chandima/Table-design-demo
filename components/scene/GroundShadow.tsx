import React from 'react';
import { ContactShadows } from '@react-three/drei';
import { StudioTheme } from '@/lib/types';

interface GroundShadowProps {
  theme?: StudioTheme;
}

export function GroundShadow({ theme = 'light' }: GroundShadowProps) {
  const isDark = theme === 'dark';

  return (
    <group>
      {/* Subtle Studio Floor Disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.002, 0]} receiveShadow>
        <circleGeometry args={[8, 64]} />
        <meshStandardMaterial
          color={isDark ? '#14171f' : '#eef1f6'}
          roughness={0.92}
          metalness={0.04}
        />
      </mesh>

      {/* Soft Contact Shadows */}
      <ContactShadows
        position={[0, 0.001, 0]}
        opacity={isDark ? 0.8 : 0.52}
        scale={6.5}
        blur={2.4}
        far={2.5}
        resolution={512}
        color={isDark ? '#000000' : '#1e293b'}
      />
    </group>
  );
}
