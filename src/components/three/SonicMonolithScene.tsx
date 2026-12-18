"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { FrequencyPreset } from "@/types/festival";

interface SonicMonolithSceneProps {
  preset: FrequencyPreset;
  splitHarmonics: boolean;
  orbitEnabled: boolean;
  reducedMotion: boolean;
  onContextLost: () => void;
}

const VERTEX_SHADER = `
  uniform float uTime;
  uniform float uFreqFactor;
  uniform float uPulseAmp;
  uniform float uSplit;
  varying vec3 vNormal;
  varying float vDisplacement;
  varying vec3 vWorldPos;

  void main() {
    float waveA = sin(position.x * uFreqFactor + uTime * 2.1);
    float waveB = cos(position.y * (uFreqFactor * 1.35) - uTime * 1.7);
    float waveC = sin((position.z + position.x) * (uFreqFactor * 0.85) + uTime * 2.6);
    float disp = (waveA * 0.45 + waveB * 0.35 + waveC * 0.2) * (uPulseAmp + uSplit * 0.14);

    vec3 displaced = position + normal * disp;
    vDisplacement = disp;
    vNormal = normalize(normalMatrix * normal);
    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const FRAGMENT_SHADER = `
  uniform vec3 uAccent;
  uniform float uTime;
  varying vec3 vNormal;
  varying float vDisplacement;
  varying vec3 vWorldPos;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - max(dot(viewDir, normalize(vNormal)), 0.0), 2.4);
    float contour = smoothstep(0.06, 0.085, abs(sin(vDisplacement * 26.0 + vWorldPos.y * 4.5)));

    vec3 baseCol = vec3(0.055, 0.055, 0.068);
    vec3 rimCol = uAccent * (0.65 + fresnel * 0.9);
    vec3 col = mix(baseCol, rimCol, clamp(fresnel * 0.85 + contour * 0.28, 0.0, 1.0));
    gl_FragColor = vec4(col, 1.0);
  }
`;

function SignalEnvironment() {
  const gl = useThree((s) => s.gl);
  const [envTex, setEnvTex] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color("#09090B");

    const barTopGeo = new THREE.PlaneGeometry(16, 4);
    const barTopMat = new THREE.MeshBasicMaterial({
      color: "#D9FF00",
      side: THREE.DoubleSide,
    });
    const barTop = new THREE.Mesh(barTopGeo, barTopMat);
    barTop.position.set(0, 7, -3);
    barTop.rotation.x = Math.PI / 2;
    envScene.add(barTop);

    const barSideGeo = new THREE.PlaneGeometry(12, 5);
    const barSideMat = new THREE.MeshBasicMaterial({
      color: "#FF3B00",
      side: THREE.DoubleSide,
    });
    const barSide = new THREE.Mesh(barSideGeo, barSideMat);
    barSide.position.set(7, 0, 2);
    barSide.lookAt(0, 0, 0);
    envScene.add(barSide);

    const target = pmrem.fromScene(envScene, 0.05);
    const raf = requestAnimationFrame(() => {
      setEnvTex(target.texture);
    });

    return () => {
      cancelAnimationFrame(raf);
      setEnvTex(null);
      target.dispose();
      barTopGeo.dispose();
      barTopMat.dispose();
      barSideGeo.dispose();
      barSideMat.dispose();
      pmrem.dispose();
    };
  }, [gl]);

  return envTex ? <primitive object={envTex} attach="environment" /> : null;
}

function ResonatorAssembly({
  preset,
  splitHarmonics,
  reducedMotion,
}: {
  preset: FrequencyPreset;
  splitHarmonics: boolean;
  reducedMotion: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const shaderRef = useRef<THREE.ShaderMaterial>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const pylonsRef = useRef<THREE.Group>(null);

  const initialUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uFreqFactor: { value: 2.6 },
      uPulseAmp: { value: 0.14 },
      uSplit: { value: 0 },
      uAccent: { value: new THREE.Color("#D9FF00") },
    }),
    []
  );

  const pylons = useMemo(() => {
    return Array.from({ length: 16 }, (_, i) => {
      const a = (i / 16) * Math.PI * 2;
      return { x: Math.cos(a), z: Math.sin(a), angle: a };
    });
  }, []);

  useFrame((state, delta) => {
    const dt = reducedMotion ? 0 : delta;
    const damp = Math.min(1, delta * 5.0);
    const matUniforms = shaderRef.current?.uniforms;

    if (matUniforms) {
      matUniforms.uTime.value += dt * (preset.bpm / 115);

      const targetFreq =
        preset.mode === "sub"
          ? 1.9
          : preset.mode === "pulse"
          ? 3.1
          : preset.mode === "modular"
          ? 4.4
          : 6.2;

      const targetAmp =
        preset.mode === "sub"
          ? 0.22
          : preset.mode === "pulse"
          ? 0.16
          : preset.mode === "modular"
          ? 0.18
          : 0.13;

      matUniforms.uFreqFactor.value = THREE.MathUtils.lerp(
        matUniforms.uFreqFactor.value,
        targetFreq,
        damp
      );
      matUniforms.uPulseAmp.value = THREE.MathUtils.lerp(
        matUniforms.uPulseAmp.value,
        targetAmp,
        damp
      );
      matUniforms.uSplit.value = THREE.MathUtils.lerp(
        matUniforms.uSplit.value,
        splitHarmonics ? 1 : 0,
        damp
      );
      matUniforms.uAccent.value.lerp(new THREE.Color(preset.accent), damp);
    }

    if (rootRef.current && !reducedMotion) {
      rootRef.current.rotation.y += dt * 0.24;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        state.pointer.y * 0.22,
        damp
      );
      rootRef.current.rotation.z = THREE.MathUtils.lerp(
        rootRef.current.rotation.z,
        -state.pointer.x * 0.18,
        damp
      );
    }

    if (ringARef.current && ringBRef.current && ringCRef.current) {
      const expand = splitHarmonics ? 1.24 : 1.0;
      ringARef.current.scale.setScalar(
        THREE.MathUtils.lerp(ringARef.current.scale.x, expand, damp)
      );
      ringBRef.current.scale.setScalar(
        THREE.MathUtils.lerp(ringBRef.current.scale.x, expand * 1.06, damp)
      );
      ringCRef.current.scale.setScalar(
        THREE.MathUtils.lerp(ringCRef.current.scale.x, expand * 1.1, damp)
      );
      if (!reducedMotion) {
        ringARef.current.rotation.z += dt * 0.42;
        ringBRef.current.rotation.x -= dt * 0.34;
        ringCRef.current.rotation.y += dt * 0.52;
      }
    }

    if (pylonsRef.current) {
      const rTarget = splitHarmonics ? 3.25 : 2.35;
      pylonsRef.current.children.forEach((child, i) => {
        const p = pylons[i];
        if (!p) return;
        const currR = Math.hypot(child.position.x, child.position.z);
        const nextR = THREE.MathUtils.lerp(currR, rTarget, damp);
        child.position.x = p.x * nextR;
        child.position.z = p.z * nextR;
        const tVal = matUniforms ? matUniforms.uTime.value : 0;
        const hScale =
          1 +
          Math.sin(tVal * 3 + i * 0.8) *
            (splitHarmonics ? 0.45 : 0.2);
        child.scale.y = THREE.MathUtils.lerp(child.scale.y, hScale, damp);
      });
    }
  });

  return (
    <group ref={rootRef}>
      {/* Central GLSL Cymatic Resonator Core */}
      <mesh>
        <icosahedronGeometry args={[1.38, 5]} />
        <shaderMaterial
          ref={shaderRef}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          uniforms={initialUniforms}
        />
      </mesh>

      {/* Architectural Wireframe Harmonics Cage */}
      <mesh scale={splitHarmonics ? 1.25 : 1.04}>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshBasicMaterial
          color={preset.accent}
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Interlocking Gyroscopic Acoustic Rings */}
      <mesh ref={ringARef} rotation={[Math.PI * 0.35, 0, 0]}>
        <torusGeometry args={[2.05, 0.032, 16, 72]} />
        <meshStandardMaterial
          color="#2A2B32"
          metalness={0.85}
          roughness={0.22}
          envMapIntensity={1.6}
        />
      </mesh>

      <mesh ref={ringBRef} rotation={[-Math.PI * 0.25, Math.PI * 0.3, 0]}>
        <torusGeometry args={[2.32, 0.024, 16, 72]} />
        <meshBasicMaterial color={preset.accent} />
      </mesh>

      <mesh ref={ringCRef} rotation={[Math.PI * 0.12, -Math.PI * 0.4, 0]}>
        <torusGeometry args={[2.62, 0.018, 12, 72]} />
        <meshStandardMaterial
          color="#D4D4CE"
          metalness={0.88}
          roughness={0.2}
          envMapIntensity={1.4}
        />
      </mesh>

      {/* Radial Steel Transducer Pylons */}
      <group ref={pylonsRef}>
        {pylons.map((p, idx) => (
          <mesh
            key={idx}
            position={[p.x * 2.35, 0, p.z * 2.35]}
            rotation={[0, -p.angle, 0]}
          >
            <boxGeometry args={[0.075, 0.92, 0.075]} />
            <meshStandardMaterial
              color={idx % 4 === 0 ? preset.accent : "#383942"}
              metalness={0.8}
              roughness={0.26}
              envMapIntensity={1.4}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function AspectAwareCamera() {
  const { camera, size } = useThree();
  const targetVec = useRef(new THREE.Vector3(0, 0.25, 8.5));

  useFrame((_, delta) => {
    const narrowScale = size.width < 600 ? 1.28 : 1.0;
    targetVec.current.set(0, 0.25, 8.5 * narrowScale);
    camera.position.lerp(targetVec.current, Math.min(1, delta * 4));
  });

  return null;
}

export default function SonicMonolithScene({
  preset,
  splitHarmonics,
  orbitEnabled,
  reducedMotion,
  onContextLost,
}: SonicMonolithSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.25, 8.5], fov: 36, near: 0.1, far: 50 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.12,
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (ev) => {
          ev.preventDefault();
          onContextLost();
        });
      }}
    >
      <SignalEnvironment />
      <ambientLight intensity={0.45} color="#1C1C22" />
      <directionalLight position={[5, 6, 4]} intensity={1.8} color={preset.accent} />
      <directionalLight position={[-6, -4, 3]} intensity={1.1} color="#FF3B00" />

      <ResonatorAssembly
        preset={preset}
        splitHarmonics={splitHarmonics}
        reducedMotion={reducedMotion}
      />

      {!orbitEnabled && <AspectAwareCamera />}

      {orbitEnabled && (
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={4.8}
          maxDistance={12.0}
          enableDamping
          dampingFactor={0.07}
        />
      )}
    </Canvas>
  );
}
