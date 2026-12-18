"use client";

import { Component, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import type { FrequencyPreset } from "@/types/festival";
import { useWebGLSupport } from "@/hooks/useDeviceCapabilities";
import { SonicScopeFallback } from "./SonicScopeFallback";

const SonicMonolithScene = dynamic(() => import("./SonicMonolithScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-asphalt font-mono text-[10px] uppercase tracking-[0.26em] text-concrete-dim">
      CALIBRATING CYMATIC SHADER // WEBGL
    </div>
  ),
});

interface BoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

class WebGLErrorBoundary extends Component<BoundaryProps, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface SonicMonolithStageProps {
  preset: FrequencyPreset;
  splitHarmonics: boolean;
  orbitEnabled: boolean;
  force2DScope: boolean;
  reducedMotion: boolean;
}

export function SonicMonolithStage({
  preset,
  splitHarmonics,
  orbitEnabled,
  force2DScope,
  reducedMotion,
}: SonicMonolithStageProps) {
  const webglSupported = useWebGLSupport();
  const [contextLost, setContextLost] = useState(false);

  const fallbackView = (
    <SonicScopeFallback
      preset={preset}
      splitHarmonics={splitHarmonics}
      reducedMotion={reducedMotion}
    />
  );

  if (force2DScope || !webglSupported || contextLost) {
    return fallbackView;
  }

  return (
    <WebGLErrorBoundary fallback={fallbackView}>
      <SonicMonolithScene
        preset={preset}
        splitHarmonics={splitHarmonics}
        orbitEnabled={orbitEnabled}
        reducedMotion={reducedMotion}
        onContextLost={() => setContextLost(true)}
      />
    </WebGLErrorBoundary>
  );
}
