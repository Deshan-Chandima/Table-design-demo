'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { Sidebar } from '@/components/ui/Sidebar';
import { ConfiguratorCanvas } from '@/components/scene/ConfiguratorCanvas';
import {
  DEFAULT_CONFIG,
  TABLE_SHAPES,
  TABLETOP_STYLES,
  TABLETOP_FINISHES,
  LEG_STYLES,
  LEG_COLORS,
} from '@/lib/materials';
import {
  TableConfig,
  CameraViewId,
  StudioTheme,
  TableShapeId,
  TabletopStyleId,
  TabletopFinishId,
  LegStyleId,
  LegColorId,
} from '@/lib/types';

export default function ConfiguratorPage() {
  const [config, setConfig] = useState<TableConfig>(DEFAULT_CONFIG);
  const [cameraView, setCameraView] = useState<CameraViewId>('iso');
  const [autoRotate, setAutoRotate] = useState(false);
  const [showDimensions, setShowDimensions] = useState(false);
  const [theme, setTheme] = useState<StudioTheme>('light');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Hydrate config from URL query params if shared
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const shape = params.get('shape') as TableShapeId | null;
    const style = params.get('style') as TabletopStyleId | null;
    const finish = params.get('finish') as TabletopFinishId | null;
    const leg = params.get('leg') as LegStyleId | null;
    const color = params.get('color') as LegColorId | null;
    const w = Number(params.get('w'));
    const d = Number(params.get('d'));
    const h = Number(params.get('h'));

    if (shape || style || finish || leg || color || w || d || h) {
      setConfig((prev) => ({
        tableShape: TABLE_SHAPES.some(s => s.id === shape) ? shape! : prev.tableShape,
        tabletopStyle: TABLETOP_STYLES.some(s => s.id === style) ? style! : prev.tabletopStyle,
        tabletopFinish: TABLETOP_FINISHES.some(f => f.id === finish) ? finish! : prev.tabletopFinish,
        legStyle: LEG_STYLES.some(l => l.id === leg) ? leg! : prev.legStyle,
        legColor: LEG_COLORS.some(c => c.id === color) ? color! : prev.legColor,
        dimensions: {
          width: w >= 120 && w <= 220 ? w : prev.dimensions.width,
          depth: d >= 60 && d <= 110 ? d : prev.dimensions.depth,
          height: h >= 68 && h <= 82 ? h : prev.dimensions.height,
        },
      }));
    }
  }, []);

  const handleConfigChange = (updates: Partial<TableConfig>) => {
    setConfig((prev) => ({ ...prev, ...updates }));
  };

  const handleRandomize = () => {
    const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    setConfig((prev) => ({
      ...prev,
      tableShape: pick(TABLE_SHAPES).id,
      tabletopStyle: pick(TABLETOP_STYLES).id,
      tabletopFinish: pick(TABLETOP_FINISHES).id,
      legStyle: pick(LEG_STYLES).id,
      legColor: pick(LEG_COLORS).id,
    }));
  };

  const handleReset = () => {
    setConfig(DEFAULT_CONFIG);
    setCameraView('iso');
  };

  const handleSnapshot = () => {
    if (!canvasRef.current) return;
    const dataUrl = canvasRef.current.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `table-${config.tableShape}-${config.tabletopFinish}.png`;
    link.href = dataUrl;
    link.click();
  };

  const handleShare = () => {
    const params = new URLSearchParams({
      shape: config.tableShape,
      style: config.tabletopStyle,
      finish: config.tabletopFinish,
      leg: config.legStyle,
      color: config.legColor,
      w: String(config.dimensions.width),
      d: String(config.dimensions.depth),
      h: String(config.dimensions.height),
    });
    const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    navigator.clipboard?.writeText(shareUrl);
  };

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden">
      <Navbar
        config={config}
        onApplyPreset={setConfig}
        onRandomize={handleRandomize}
        onReset={handleReset}
        onSnapshot={handleSnapshot}
        onShare={handleShare}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
      />

      <main className="flex flex-col md:flex-row flex-1 min-h-0 w-full overflow-hidden">
        {/* Mobile: Canvas takes 50% of remaining height, Desktop: takes remaining width */}
        <div className="w-full h-1/2 md:h-full md:flex-1 relative min-h-0">
          <ConfiguratorCanvas
            config={config}
            cameraView={cameraView}
            onCameraViewChange={setCameraView}
            autoRotate={autoRotate}
            onToggleAutoRotate={() => setAutoRotate((r) => !r)}
            showDimensions={showDimensions}
            onToggleDimensions={() => setShowDimensions((d) => !d)}
            theme={theme}
            canvasRef={canvasRef}
          />
        </div>

        {/* Mobile: Sidebar takes 50% of remaining height, Desktop: fixed width */}
        <div className="w-full h-1/2 md:h-full md:w-96 flex-shrink-0 min-h-0">
          <Sidebar
            config={config}
            onChange={handleConfigChange}
            theme={theme}
          />
        </div>
      </main>
    </div>
  );
}
