import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SIGNAL_MODES } from '../data/portfolioData';
import { SignalText } from './SignalText';

interface SignalExplorerProps {
  headerLeft: string;
  defaultIndex?: number;
  boxed?: boolean;
  motionEnabled: boolean;
}

export const SignalExplorer: React.FC<SignalExplorerProps> = ({
  headerLeft,
  defaultIndex = 0,
  boxed = false,
  motionEnabled,
}) => {
  const [activeIdx, setActiveIdx] = useState(defaultIndex);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const targetWeightsRef = useRef(
    new THREE.Vector3(
      defaultIndex === 0 ? 1 : 0,
      defaultIndex === 1 ? 1 : 0,
      defaultIndex === 2 ? 1 : 0
    )
  );
  const pulseRef = useRef(0);
  const activeMode = SIGNAL_MODES[activeIdx];

  const handleSelect = (idx: number) => {
    setActiveIdx(idx);
    targetWeightsRef.current.set(
      idx === 0 ? 1 : 0,
      idx === 1 ? 1 : 0,
      idx === 2 ? 1 : 0
    );
    pulseRef.current = 1.0;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = wrapRef.current;
    if (!canvas || !container) return;

    const isMobile = window.innerWidth <= 700;

    let rafId = 0;
    let disposed = false;
    let isVisible = true;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      50
    );
    camera.position.z = boxed ? 5.8 : isMobile ? 5.4 : 5.1;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: 'low-power',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setSize(container.clientWidth, container.clientHeight, false);

    // 60 x 40 = 2,400 morphing GPU particles on desktop; 36 x 24 = 864 on mobile
    const cols = isMobile ? 36 : 60;
    const rows = isMobile ? 24 : 40;
    const count = cols * rows;
    const posStruct = new Float32Array(count * 3);
    const posRipple = new Float32Array(count * 3);
    const posConstellation = new Float32Array(count * 3);

    const goldenAngle = 2.39996323;
    for (let i = 0; i < count; i++) {
      const c = i % cols;
      const r = Math.floor(i / cols);
      const u = c / (cols - 1);
      const v = r / (rows - 1);
      const idx = i * 3;

      // 1. STRUCTURE: Architectural undulating lattice plane
      posStruct[idx] = (u - 0.5) * 3.1;
      posStruct[idx + 1] = (v - 0.5) * 2.5;
      posStruct[idx + 2] = 0.14 * Math.sin(18 * u) + 0.08 * Math.cos(12 * v);

      // 2. TRAINING: Radial gradient convergence ripples
      const radius = 0.18 + 1.48 * v;
      const theta = u * Math.PI * 2;
      posRipple[idx] = Math.cos(theta) * radius;
      posRipple[idx + 1] = Math.sin(theta) * radius;
      posRipple[idx + 2] = 0.22 * Math.sin(8 * radius);

      // 3. CONSTELLATION: 3D Fibonacci sphere graph
      const y = 1 - (2 * i) / (count - 1);
      const radY = Math.sqrt(Math.max(0, 1 - y * y));
      const phi = goldenAngle * i;
      const sphereR = 1.48;
      posConstellation[idx] = Math.cos(phi) * radY * sphereR;
      posConstellation[idx + 1] = y * sphereR;
      posConstellation[idx + 2] = Math.sin(phi) * radY * sphereR;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(posStruct, 3));
    geometry.setAttribute('aRipple', new THREE.BufferAttribute(posRipple, 3));
    geometry.setAttribute('aConstellation', new THREE.BufferAttribute(posConstellation, 3));

    const weights = new THREE.Vector3().copy(targetWeightsRef.current);
    const pointer = new THREE.Vector2(99, 99);

    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uWeights: { value: weights },
        uPointer: { value: pointer },
        uPulse: { value: 0 },
      },
      vertexShader: `
        attribute vec3 aRipple;
        attribute vec3 aConstellation;
        uniform float uTime;
        uniform vec3 uWeights;
        uniform vec2 uPointer;
        uniform float uPulse;
        varying float vGlow;

        void main() {
          vec3 base = position * uWeights.x + aRipple * uWeights.y + aConstellation * uWeights.z;
          float wave = sin(length(base.xy) * 8.5 - uTime * 2.3) * 0.5 + 0.5;
          base.z += wave * 0.09;

          float dPtr = length(base.xy - uPointer);
          float ripple = sin(dPtr * 7.0 - uTime * 4.0) * exp(-dPtr * 1.4) * 0.18;
          base.z += ripple;

          float expand = 1.0 + uPulse * 0.14;
          base.xy *= expand;

          vec4 mvPosition = modelViewMatrix * vec4(base, 1.0);
          gl_PointSize = clamp(${isMobile ? '11.0' : '14.0'} / -mvPosition.z, 1.4, 4.2);
          gl_Position = projectionMatrix * mvPosition;
          vGlow = clamp(wave * 0.72 + abs(ripple) * 3.0 + uPulse * 0.4, 0.0, 1.0);
        }
      `,
      fragmentShader: `
        varying float vGlow;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float alpha = smoothstep(0.5, 0.08, d) * (0.48 + vGlow * 0.52);
          vec3 col = mix(vec3(0.68, 0.65, 0.59), vec3(1.0, 0.48, 0.22), smoothstep(0.45, 0.9, vGlow));
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const onPointerMove = (e: PointerEvent) => {
      const r = container.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
      const ny = -((e.clientY - r.top) / Math.max(1, r.height)) * 2 + 1;
      pointer.set(nx * 1.8, ny * 1.4);
    };

    const onPointerLeave = () => pointer.set(99, 99);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', onResize);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let lastDraw = 0;
    const startTime = performance.now();

    const animate = (now: number) => {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      if (!motionEnabled) {
        weights.copy(targetWeightsRef.current);
        material.uniforms.uPulse.value = 0;
        renderer.render(scene, camera);
        cancelAnimationFrame(rafId);
        return;
      }

      if (now - lastDraw < 32) return;
      lastDraw = now;

      const t = (now - startTime) * 0.001;
      weights.lerp(targetWeightsRef.current, 0.075);
      pulseRef.current *= 0.88;

      material.uniforms.uTime.value = t;
      material.uniforms.uPulse.value = pulseRef.current;
      points.rotation.y = 0.22 * Math.sin(t * 0.45);
      points.rotation.x = 0.06 * Math.cos(t * 0.35);

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      io.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [boxed, motionEnabled, activeIdx]);

  const controlsBlock = (
    <>
      <div className="signal-tabs" role="tablist" aria-label="Engineering perspectives">
        {SIGNAL_MODES.map((mode, idx) => (
          <button
            key={mode.id}
            type="button"
            role="tab"
            aria-selected={activeIdx === idx}
            data-active={activeIdx === idx}
            className="signal-tab"
            onClick={() => handleSelect(idx)}
          >
            <span>{mode.label}</span>
            <ArrowUpRight size={14} />
          </button>
        ))}
      </div>

      <h3 className="signal-title">{activeMode.title}</h3>
      <p className="signal-desc">{activeMode.description}</p>
      <Link to={activeMode.linkHref} className="editorial-link">
        <span>{activeMode.linkLabel}</span>
        <ArrowUpRight size={15} />
      </Link>
    </>
  );

  const visualBlock = (
    <div ref={wrapRef} className="signal-canvas-wrap">
      <canvas ref={canvasRef} className="signal-canvas" />
      <span className="signal-mode-tag">
        <SignalText text={activeMode.modeTag} triggerOnHover={false} />
      </span>
    </div>
  );

  if (boxed) {
    return (
      <div className="signal-panel boxed">
        <div className="signal-header" style={{ gridColumn: '1 / -1', marginBottom: 8 }}>
          <SignalText text={headerLeft} triggerOnHover={false} />
          <span>{activeMode.code}</span>
        </div>
        <div>{controlsBlock}</div>
        <div>{visualBlock}</div>
      </div>
    );
  }

  return (
    <div className="signal-panel">
      <div className="signal-header">
        <SignalText text={headerLeft} triggerOnHover={false} />
        <span>{activeMode.code}</span>
      </div>
      {visualBlock}
      {controlsBlock}
    </div>
  );
};
