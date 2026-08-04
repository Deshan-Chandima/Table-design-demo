import React from 'react';
import { ContactShadows } from '@react-three/drei';

export function GroundShadow() {
  return (
    <ContactShadows
      position={[0, 0, 0]}
      opacity={0.7}
      scale={5}
      blur={2}
      far={2}
      resolution={256}
      color="#000000"
    />
  );
}
