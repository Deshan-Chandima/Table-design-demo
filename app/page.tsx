'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/ui/Sidebar';
import { ConfiguratorCanvas } from '@/components/scene/ConfiguratorCanvas';
import { TableConfig } from '@/lib/types';

export default function ConfiguratorPage() {
  const [config, setConfig] = useState<TableConfig>({
    tableShape: 'rectangular',
    tabletopStyle: 'standard',
    tabletopFinish: 'oak',
    legStyle: 'round-metal',
    legColor: 'matte-black',
  });

  const handleConfigChange = (updates: Partial<TableConfig>) => {
    setConfig(prev => ({ ...prev, ...updates }));
  };

  return (
    <main className="flex flex-col md:flex-row h-screen w-full overflow-hidden bg-gray-50">
      {/* Mobile: Canvas takes 50vh, Desktop: Canvas takes remaining width */}
      <div className="w-full h-[50vh] md:h-full md:flex-1 relative">
        <ConfiguratorCanvas config={config} />
      </div>
      
      {/* Mobile: Sidebar takes remaining height, Desktop: Sidebar has fixed width */}
      <div className="w-full h-[50vh] md:h-full md:w-80 flex-shrink-0">
        <Sidebar config={config} onChange={handleConfigChange} />
      </div>
    </main>
  );
}
