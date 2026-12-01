import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js WebGL stage tailored for the Classic White Gallery theme:
 * bright pearl faceted icosahedron, refined royal-violet wireframe, charcoal orbital ring,
 * and floating violet/slate particles reacting to pointer movement.
 */
export const HeroWebGL: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.z = 7.5;

    // Studio Lighting for Light Gallery look
    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const violetLight = new THREE.PointLight(0x7c3aed, 5, 22);
    violetLight.position.set(3.5, 2.5, 4);
    scene.add(violetLight);

    // Core pearl/porcelain faceted mesh
    const coreGeo = new THREE.IcosahedronGeometry(1.9, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xf4f4f6,
      roughness: 0.35,
      metalness: 0.15,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.set(1.6, 0.2, 0);
    scene.add(coreMesh);

    // Refined royal violet wireframe shell
    const wireGeo = new THREE.IcosahedronGeometry(2.15, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x7c3aed,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    wireMesh.position.copy(coreMesh.position);
    scene.add(wireMesh);

    // Delicate charcoal orbital ring
    const ringGeo = new THREE.TorusGeometry(2.9, 0.014, 16, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x18181b,
      transparent: true,
      opacity: 0.15,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.copy(coreMesh.position);
    ringMesh.rotation.x = Math.PI / 2.6;
    ringMesh.rotation.y = 0.35;
    scene.add(ringMesh);

    // Subtle floating particle field
    const particleCount = 340;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x7c3aed,
      size: 0.042,
      transparent: true,
      opacity: 0.38,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      coreMesh.rotation.y = t * 0.22 + pointer.x * 0.45;
      coreMesh.rotation.x = t * 0.12 + pointer.y * 0.35;

      wireMesh.rotation.y = -t * 0.16 + pointer.x * 0.5;
      wireMesh.rotation.x = t * 0.1 + pointer.y * 0.3;

      ringMesh.rotation.z = t * 0.18;
      ringMesh.rotation.x = Math.PI / 2.6 + pointer.y * 0.2;

      particles.rotation.y = t * 0.03 + pointer.x * 0.08;
      particles.rotation.x = pointer.y * 0.06;

      renderer?.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-0 opacity-90"
      aria-hidden="true"
    />
  );
};
