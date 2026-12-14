import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ParticlePortraitProps {
  imageSrc: string;
  motionEnabled: boolean;
}

export const ParticlePortrait: React.FC<ParticlePortraitProps> = ({
  imageSrc,
  motionEnabled,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const backdropImg = imgRef.current;
    if (!canvas || !backdropImg || !motionEnabled) return;

    let animationId = 0;
    let disposed = false;

    const scene = new THREE.Scene();
    const fov = 40;
    const camera = new THREE.PerspectiveCamera(
      fov,
      Math.max(1, canvas.clientWidth) / Math.max(1, canvas.clientHeight),
      0.1,
      100
    );
    camera.position.z = 5.0;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: 'high-performance',
    });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

    let points: THREE.Points | null = null;
    let geometry: THREE.BufferGeometry | null = null;
    let material: THREE.ShaderMaterial | null = null;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollProgress = 0;

    const syncPortraitAlignment = () => {
      if (!canvas || !backdropImg || !points) return;
      const stageRect = canvas.getBoundingClientRect();
      const boxRect = backdropImg.getBoundingClientRect();
      if (stageRect.width === 0 || stageRect.height === 0 || boxRect.height === 0) return;

      camera.aspect = stageRect.width / stageRect.height;
      camera.updateProjectionMatrix();
      renderer.setSize(stageRect.width, stageRect.height, false);

      // Compute rendered image size under object-fit: contain + object-position: center top
      const natW = backdropImg.naturalWidth || 864;
      const natH = backdropImg.naturalHeight || 1152;
      const natAspect = natW / natH;
      const boxAspect = boxRect.width / boxRect.height;

      let renderedW = boxRect.width;
      let renderedH = boxRect.height;
      if (boxAspect > natAspect) {
        renderedH = boxRect.height;
        renderedW = renderedH * natAspect;
      } else {
        renderedW = boxRect.width;
        renderedH = renderedW / natAspect;
      }

      // object-position: center top -> top aligns with boxRect.top
      const imgCenterX = boxRect.left + boxRect.width * 0.5;
      const imgCenterY = boxRect.top + renderedH * 0.5;

      const worldH = 2 * Math.tan(THREE.MathUtils.degToRad(fov / 2)) * camera.position.z;
      const worldW = worldH * camera.aspect;

      const planeH = (renderedH / stageRect.height) * worldH;
      const planeW = (renderedW / stageRect.width) * worldW;

      const ndcX = ((imgCenterX - stageRect.left) / stageRect.width - 0.5) * worldW;
      const ndcY = -((imgCenterY - stageRect.top) / stageRect.height - 0.5) * worldH;

      points.scale.set(planeW, planeH, 1);
      points.position.set(ndcX, ndcY, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      pointer.ty = -((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    };

    const onScroll = () => {
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.68)));
    };

    const onResize = () => syncPortraitAlignment();

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (disposed) return;

      const isCompact = window.innerWidth <= 700;
      const sampleW = isCompact ? 180 : 300;
      const sampleH = isCompact ? 225 : 375;

      const off = document.createElement('canvas');
      off.width = sampleW;
      off.height = sampleH;
      const ctx = off.getContext('2d');
      if (!ctx) return;

      ctx.drawImage(img, 0, 0, sampleW, sampleH);
      const data = ctx.getImageData(0, 0, sampleW, sampleH).data;

      const posArr: number[] = [];
      const colArr: number[] = [];
      const lumArr: number[] = [];
      const seedArr: number[] = [];

      for (let y = 0; y < sampleH; y += 1) {
        for (let x = 0; x < sampleW; x += 1) {
          const i = (y * sampleW + x) * 4;
          const r = data[i] / 255;
          const g = data[i + 1] / 255;
          const b = data[i + 2] / 255;
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;

          if (lum < 0.04) continue;

          // Normalized plane coordinates [-0.5, 0.5] -> scaled cleanly by syncPortraitAlignment()
          const nx = x / (sampleW - 1) - 0.5;
          const ny = 0.5 - y / (sampleH - 1);
          const nz = lum * 0.03;

          posArr.push(nx, ny, nz);
          colArr.push(Math.min(1, r * 1.24), Math.min(1, g * 1.24), Math.min(1, b * 1.24));
          lumArr.push(lum);
          seedArr.push(Math.random() * Math.PI * 2);
        }
      }

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(posArr), 3));
      geometry.setAttribute('aColor', new THREE.BufferAttribute(new Float32Array(colArr), 3));
      geometry.setAttribute('aLum', new THREE.BufferAttribute(new Float32Array(lumArr), 1));
      geometry.setAttribute('aSeed', new THREE.BufferAttribute(new Float32Array(seedArr), 1));

      material = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        uniforms: {
          uDpr: { value: dpr },
          uTime: { value: 0 },
          uProgress: { value: 0 },
        },
        vertexShader: `
          attribute vec3 aColor;
          attribute float aLum;
          attribute float aSeed;
          varying vec3 vColor;
          varying float vAlpha;
          uniform float uDpr;
          uniform float uTime;
          uniform float uProgress;

          void main() {
            // Keep center facial features (eyes, glasses, nose) razor-sharp at rest
            float edge = smoothstep(0.19, 0.48, abs(position.x));
            vec3 pos = position;

            // Gentle outer silhouette breathing only on the edge
            pos.x += sin(uTime * 0.75 + aSeed) * 0.0045 * edge;
            pos.y += cos(uTime * 0.62 + aSeed) * 0.0035 * edge;

            // Scroll dispersion morph (matches editorial scroll transition)
            float radial = length(position.xy) + 0.001;
            vec2 dir = normalize(position.xy);
            pos.xy += dir * uProgress * (0.28 + 0.45 * fract(aSeed));
            pos.z += uProgress * sin(aSeed * 3.0) * 0.35;

            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_PointSize = (1.15 + aLum * 0.92) * uDpr;
            gl_Position = projectionMatrix * mvPosition;

            vec3 scatterTint = vec3(1.0, 0.44, 0.18);
            vColor = mix(aColor, scatterTint, uProgress * 0.72);
            // Smooth bottom-chest fade matching CSS linear-gradient mask
            float bottomFade = smoothstep(-0.48, -0.14, position.y);
            vAlpha = (0.22 + aLum * 0.78) * bottomFade * (1.0 - uProgress * 0.65);
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          varying float vAlpha;
          void main() {
            float d = length(gl_PointCoord - vec2(0.5));
            if (d > 0.5) discard;
            float alpha = smoothstep(0.5, 0.27, d) * vAlpha;
            gl_FragColor = vec4(vColor, alpha);
          }
        `,
      });

      points = new THREE.Points(geometry, material);
      scene.add(points);
      if (backdropImg.complete) {
        syncPortraitAlignment();
      } else {
        backdropImg.addEventListener('load', syncPortraitAlignment, { once: true });
      }

      const clock = new THREE.Clock();
      const animate = () => {
        if (disposed) return;
        const t = clock.getElapsedTime();

        pointer.x += (pointer.tx - pointer.x) * 0.06;
        pointer.y += (pointer.ty - pointer.y) * 0.06;

        if (material) {
          material.uniforms.uTime.value = t;
          material.uniforms.uProgress.value +=
            (scrollProgress - material.uniforms.uProgress.value) * 0.1;
        }

        if (points) {
          points.rotation.y = pointer.x * 0.038;
          points.rotation.x = pointer.y * 0.022;
        }

        renderer.render(scene, camera);
        animationId = requestAnimationFrame(animate);
      };
      animate();
    };
    img.src = imageSrc;

    return () => {
      disposed = true;
      cancelAnimationFrame(animationId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      geometry?.dispose();
      material?.dispose();
      renderer.dispose();
    };
  }, [imageSrc, motionEnabled]);

  return (
    <div className="hero-portrait-stage" aria-hidden="true">
      <img
        ref={imgRef}
        className="hero-portrait-backdrop"
        src={imageSrc}
        alt=""
        loading="eager"
      />
      {motionEnabled && <canvas ref={canvasRef} className="hero-webgl-canvas" />}
    </div>
  );
};
