"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface SynthNodes {
  ctx: AudioContext;
  oscA: OscillatorNode;
  oscB: OscillatorNode;
  filter: BiquadFilterNode;
  gain: GainNode;
}

export function useSignalSynth(targetHz: number, bpm: number) {
  const nodesRef = useRef<SynthNodes | null>(null);
  const [playing, setPlaying] = useState(false);

  const stop = useCallback(() => {
    const n = nodesRef.current;
    if (!n) return;
    const now = n.ctx.currentTime;
    try {
      n.gain.gain.cancelScheduledValues(now);
      n.gain.gain.setTargetAtTime(0.0001, now, 0.08);
      setTimeout(() => {
        try {
          n.oscA.stop();
          n.oscB.stop();
          void n.ctx.close();
        } catch {
          // ignore closed ctx
        }
      }, 180);
    } catch {
      // ignore audio teardown edge case
    }
    nodesRef.current = null;
    setPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (nodesRef.current) {
      stop();
      return;
    }
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const oscA = ctx.createOscillator();
    const oscB = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    const baseFreq = Math.min(220, Math.max(36, targetHz * 0.5));
    oscA.type = "sawtooth";
    oscA.frequency.setValueAtTime(baseFreq, ctx.currentTime);

    oscB.type = "sine";
    oscB.frequency.setValueAtTime(baseFreq * 1.5, ctx.currentTime);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(160 + bpm * 1.2, ctx.currentTime);
    filter.Q.setValueAtTime(6.5, ctx.currentTime);

    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.055, ctx.currentTime + 0.16);

    oscA.connect(filter);
    oscB.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    oscA.start();
    oscB.start();
    nodesRef.current = { ctx, oscA, oscB, filter, gain };
    setPlaying(true);
  }, [bpm, stop, targetHz]);

  useEffect(() => {
    const n = nodesRef.current;
    if (!n) return;
    const now = n.ctx.currentTime;
    const baseFreq = Math.min(220, Math.max(36, targetHz * 0.5));
    n.oscA.frequency.setTargetAtTime(baseFreq, now, 0.12);
    n.oscB.frequency.setTargetAtTime(baseFreq * 1.5, now, 0.12);
    n.filter.frequency.setTargetAtTime(160 + bpm * 1.4, now, 0.12);
  }, [targetHz, bpm]);

  useEffect(() => {
    return () => {
      if (nodesRef.current) {
        try {
          nodesRef.current.oscA.stop();
          nodesRef.current.oscB.stop();
          void nodesRef.current.ctx.close();
        } catch {
          // cleanup
        }
        nodesRef.current = null;
      }
    };
  }, []);

  return { playing, toggle, stop };
}
