// src/components/Particles.tsx
"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type ParticlesProps = {
  count?: number;           // number of particles
  size?: number;            // particle size
  color?: number | string;  // particle color
};

export default function Particles({ count = 700, size = 1.6, color = 0xffffff }: ParticlesProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 120;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);


    // Resize handler
    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", onResize);

    // Geometry
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // spread particles in a spherical-ish volume
      const r = THREE.MathUtils.randFloat(10, 200);
      const theta = THREE.MathUtils.randFloatSpread(360) * (Math.PI / 180);
      const phi = THREE.MathUtils.randFloatSpread(360) * (Math.PI / 180);

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // each particle has a slight speed modifier for subtle motion
      speeds[i] = THREE.MathUtils.randFloat(0.0005, 0.0035);
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));

    // Material
    const material = new THREE.PointsMaterial({
      size,
      sizeAttenuation: true,
      color,
      transparent: true,
      opacity: 0.85,
    });

    // Points
    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // subtle fog for depth (optional)
    scene.fog = new THREE.FogExp2(0x000000, 0.0008);

    // Animation loop
    let time = 0;
    const tick = () => {
      time += 0.5;

      // rotate whole field slowly
      points.rotation.y = time * 0.0005;
      points.rotation.x = Math.sin(time * 0.0002) * 0.05;

      // subtle per-particle radial movement
      const pos = geometry.getAttribute("position") as THREE.BufferAttribute;
      const spd = geometry.getAttribute("aSpeed") as THREE.BufferAttribute;

      for (let i = 0; i < pos.count; i++) {
        const ix = i * 3;
        let x = pos.array[ix];
        let y = pos.array[ix + 1];
        let z = pos.array[ix + 2];

        // move particles very slightly outward/inward to create depth motion
        const speed = spd.getX(i);
        const factor = 1 + Math.sin(time * speed + i) * 0.0008;
        pos.array[ix] = x * factor;
        pos.array[ix + 1] = y * factor;
        pos.array[ix + 2] = z * factor;
      }
      pos.needsUpdate = true;

      renderer.render(scene, camera);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    // cleanup
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentElement) {
        renderer.domElement.parentElement.removeChild(renderer.domElement);
      }
    };
  }, [count, size, color]);

  // container is absolutely positioned in the page so it doesn't affect layout
  return (
    <div
      ref={containerRef}
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none", // allow clicks through
        width: "100%",
        height: "100%",
      }}
    />
  );
}
