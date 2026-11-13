'use client';

import React, { Suspense, useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { TableConfig, CameraViewId, StudioTheme } from '@/lib/types';
import { Table } from './Table';
import { GroundShadow } from './GroundShadow';

interface ConfiguratorCanvasProps {
  config: TableConfig;
  cameraView: CameraViewId;
  onCameraViewChange: (view: CameraViewId) => void;
  autoRotate: boolean;
  onToggleAutoRotate: () => void;
  showDimensions: boolean;
  onToggleDimensions: () => void;
  theme: StudioTheme;
  canvasRef?: React.MutableRefObject<HTMLCanvasElement | null>;
}

const CAMERA_PRESETS: Record<CameraViewId, { pos: [number, number, number]; target: [number, number, number] }> = {
  iso: { pos: [3.2, 2.1, 4.2], target: [0, 0.42, 0] },
  front: { pos: [0, 1.35, 4.4], target: [0, 0.42, 0] },
  side: { pos: [4.4, 1.35, 0], target: [0, 0.42, 0] },
  top: { pos: [0, 4.6, 0.4], target: [0, 0.4, 0] },
};

function CameraRig({
  cameraView,
  controlsRef,
  transitionKey,
}: {
  cameraView: CameraViewId;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
  transitionKey: number;
}) {
  const { camera } = useThree();
  const isAnimating = useRef(false);
  const targetPos = useRef(new THREE.Vector3(...CAMERA_PRESETS.iso.pos));
  const targetLook = useRef(new THREE.Vector3(...CAMERA_PRESETS.iso.target));

  useEffect(() => {
    const preset = CAMERA_PRESETS[cameraView];
    targetPos.current.set(...preset.pos);
    targetLook.current.set(...preset.target);
    isAnimating.current = true;
  }, [cameraView, transitionKey]);

  useFrame((_, delta) => {
    if (!isAnimating.current || !controlsRef.current) return;

    const step = 1 - Math.exp(-6 * delta);
    camera.position.lerp(targetPos.current, step);
    controlsRef.current.target.lerp(targetLook.current, step);
    controlsRef.current.update();

    if (camera.position.distanceTo(targetPos.current) < 0.02) {
      camera.position.copy(targetPos.current);
      controlsRef.current.target.copy(targetLook.current);
      controlsRef.current.update();
      isAnimating.current = false;
    }
  });

  return null;
}

export function ConfiguratorCanvas({
  config,
  cameraView,
  onCameraViewChange,
  autoRotate,
  onToggleAutoRotate,
  showDimensions,
  onToggleDimensions,
  theme,
  canvasRef,
}: ConfiguratorCanvasProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [transitionKey, setTransitionKey] = useState(0);
  const isDark = theme === 'dark';

  const handleSelectView = (view: CameraViewId) => {
    onCameraViewChange(view);
    setTransitionKey(k => k + 1);
  };

  return (
    <div
      className={`w-full h-full relative transition-colors duration-500 ${
        isDark
          ? 'bg-gradient-to-b from-slate-900 via-slate-950 to-black'
          : 'bg-gradient-to-b from-slate-100 via-slate-50 to-slate-200'
      }`}
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: CAMERA_PRESETS.iso.pos, fov: 42 }}
        gl={{
          preserveDrawingBuffer: true,
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: isDark ? 1.15 : 1.05,
        }}
        onCreated={({ gl }) => {
          if (canvasRef) {
            canvasRef.current = gl.domElement;
          }
        }}
      >
        {/* Studio 3-Point Lighting */}
        <hemisphereLight
          args={[isDark ? '#b8d0ff' : '#ffffff', isDark ? '#1e293b' : '#cbd5e1', isDark ? 0.55 : 0.7]}
        />
        <directionalLight
          position={[5, 8, 5]}
          intensity={isDark ? 1.4 : 1.2}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0004}
          shadow-camera-near={1}
          shadow-camera-far={20}
          shadow-camera-left={-3}
          shadow-camera-right={3}
          shadow-camera-top={3}
          shadow-camera-bottom={-3}
        />
        {/* Soft Fill Light */}
        <directionalLight
          position={[-5, 4, -3]}
          intensity={isDark ? 0.45 : 0.35}
          color={isDark ? '#93c5fd' : '#fff7ed'}
        />
        {/* Rim Light for crisp edges */}
        <directionalLight
          position={[0, 5, -6]}
          intensity={isDark ? 0.6 : 0.3}
          color="#e0f2fe"
        />

        <Suspense fallback={null}>
          <Table
            tableShape={config.tableShape}
            tabletopStyle={config.tabletopStyle}
            tabletopFinish={config.tabletopFinish}
            legStyle={config.legStyle}
            legColor={config.legColor}
            dimensions={config.dimensions}
            showDimensions={showDimensions}
          />
          <GroundShadow theme={theme} />
          <Environment preset={isDark ? 'studio' : 'city'} />
        </Suspense>

        <CameraRig
          cameraView={cameraView}
          controlsRef={controlsRef}
          transitionKey={transitionKey}
        />

        <OrbitControls
          ref={controlsRef}
          enableDamping
          dampingFactor={0.07}
          autoRotate={autoRotate}
          autoRotateSpeed={1.2}
          target={[0, 0.42, 0]}
          minPolarAngle={0.12}
          maxPolarAngle={1.48}
          minDistance={2.2}
          maxDistance={9}
        />
      </Canvas>

      {/* Top-Left Interactive Hint & Live Dimensions Pill */}
      <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2 pointer-events-none">
        <div
          className={`px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md border shadow-sm ${
            isDark
              ? 'bg-slate-900/75 text-slate-300 border-white/10'
              : 'bg-white/80 text-slate-600 border-slate-200/80'
          }`}
        >
          Drag to orbit • Scroll to zoom
        </div>
        <div
          className={`px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md border shadow-sm ${
            isDark
              ? 'bg-slate-900/75 text-blue-300 border-white/10'
              : 'bg-white/80 text-slate-800 border-slate-200/80'
          }`}
        >
          {config.dimensions.width} × {config.dimensions.depth} × {config.dimensions.height} cm
        </div>
      </div>

      {/* Bottom-Left Floating Camera & Viewport HUD */}
      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div
          className={`flex items-center gap-1 p-1 rounded-xl backdrop-blur-md border shadow-lg pointer-events-auto ${
            isDark
              ? 'bg-slate-900/85 border-white/10'
              : 'bg-white/90 border-slate-200/90'
          }`}
        >
          {(['iso', 'front', 'side', 'top'] as CameraViewId[]).map((view) => {
            const active = cameraView === view;
            return (
              <button
                key={view}
                type="button"
                onClick={() => handleSelectView(view)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                  active
                    ? 'bg-blue-600 text-white shadow-sm'
                    : isDark
                    ? 'text-slate-300 hover:bg-white/10'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {view === 'iso' ? '3D Iso' : view}
              </button>
            );
          })}

          <div className={`w-px h-5 mx-1 ${isDark ? 'bg-white/15' : 'bg-slate-200'}`} />

          <button
            type="button"
            onClick={onToggleAutoRotate}
            title="Toggle Auto-Rotate"
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              autoRotate
                ? 'bg-emerald-600 text-white shadow-sm'
                : isDark
                ? 'text-slate-300 hover:bg-white/10'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <svg className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span className="hidden sm:inline">Spin</span>
          </button>

          <button
            type="button"
            onClick={onToggleDimensions}
            title="Toggle 3D Dimensions"
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              showDimensions
                ? 'bg-indigo-600 text-white shadow-sm'
                : isDark
                ? 'text-slate-300 hover:bg-white/10'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
            <span className="hidden sm:inline">Ruler</span>
          </button>
        </div>
      </div>
    </div>
  );
}
