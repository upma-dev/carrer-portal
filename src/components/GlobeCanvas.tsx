/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function GlobeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;

    // Get exact bounding box dimensions for responsive calculations
    let width = container.clientWidth || 300;
    let height = container.clientHeight || 300;

    // Create scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 15;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Groups to hold elements and allow rotation
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // 1. Core Sphere (holographic/wireframe)
    // Saffron Orange/Amber Core
    const sphereGeom = new THREE.SphereGeometry(4.5, 30, 30);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x1e3a8a, // Deep Navy Blue
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });
    const mainSphere = new THREE.Mesh(sphereGeom, sphereMat);
    worldGroup.add(mainSphere);

    // 2. Latitude/Longitude Grid lines (Indian Tricolor theme accents)
    // Saffron lines
    const saffronGeom = new THREE.RingGeometry(4.6, 4.62, 64);
    const saffronMat = new THREE.MeshBasicMaterial({
      color: 0xf97316, // Saffron orange
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.6,
    });
    const ring1 = new THREE.Mesh(saffronGeom, saffronMat);
    ring1.rotation.x = Math.PI / 4;
    worldGroup.add(ring1);

    // Emerald Green lines
    const greenMat = new THREE.MeshBasicMaterial({
      color: 0x22c55e, // Emerald Green
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.6,
    });
    const ring2 = new THREE.Mesh(saffronGeom, greenMat);
    ring2.rotation.y = Math.PI / 3;
    worldGroup.add(ring2);

    // 3. Floating jobs/opportunities stars (particles)
    const particleCount = 120;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    // Tri-color distribution (Saffron, White/Cyan, Green)
    const activeColors = [
      new THREE.Color('#f97316'), // Saffron orange
      new THREE.Color('#3b82f6'), // Royal blue (Ashoka Chakra)
      new THREE.Color('#22c55e'), // Emerald Green
    ];

    for (let i = 0; i < particleCount; i++) {
      // Position particles randomly on a slightly larger sphere
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 4.8 + Math.random() * 0.4; // Radius between 4.8 and 5.2

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      // Choose a color
      const color = activeColors[Math.floor(Math.random() * activeColors.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Custom Canvas Round Particle Marker
    const generateParticleTexture = () => {
      const size = 16;
      const canvasTex = document.createElement('canvas');
      canvasTex.width = size;
      canvasTex.height = size;
      const ctx = canvasTex.getContext('2d');
      if (ctx) {
        const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
        grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
        grad.addColorStop(0.4, 'rgba(200, 200, 255, 0.8)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, size, size);
      }
      return new THREE.CanvasTexture(canvasTex);
    };

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.35,
      vertexColors: true,
      map: generateParticleTexture(),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    worldGroup.add(particles);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 1.2, 100);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);

    // Handle mouse movement to rotate sphere slightly
    let targetRotationY = 0;
    let targetRotationX = 0;
    let currentRotationY = 0;
    let currentRotationX = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / width) * 2 - 1;
      const y = -((event.clientY - rect.top) / height) * 2 + 1;
      targetRotationY = x * 0.5;
      targetRotationX = y * 0.5;
    };

    container.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let animationId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Smooth rotate globe
      worldGroup.rotation.y = elapsedTime * 0.12;
      worldGroup.rotation.x = elapsedTime * 0.05;

      // Mouse drag response interpolative dampening
      currentRotationY += (targetRotationY - currentRotationY) * 0.05;
      currentRotationX += (targetRotationX - currentRotationX) * 0.05;
      worldGroup.rotation.y += currentRotationY;
      worldGroup.rotation.x += currentRotationX;

      // Pulse floating ring scale
      const pulse = 1.0 + Math.sin(elapsedTime * 2) * 0.03;
      ring1.scale.set(pulse, pulse, pulse);
      ring2.scale.set(pulse, pulse, pulse);

      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };

    animate();

    // Resize observer
    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const entry = entries[0];
      width = entry.contentRect.width;
      height = entry.contentRect.height;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
    });
    
    resizeObserver.observe(container);

    // Cleanups
    return () => {
      cancelAnimationFrame(animationId);
      container.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      
      // Dispose materials/geometry to prevent memory leak
      sphereGeom.dispose();
      sphereMat.dispose();
      saffronGeom.dispose();
      saffronMat.dispose();
      greenMat.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div id="globe-container" ref={containerRef} className="w-full h-full relative cursor-grab active:cursor-grabbing flex items-center justify-center">
      <canvas id="globe-canvas" ref={canvasRef} className="max-w-full max-h-full block" />
      {/* Absolute Overlay badges for national/opportunity representation */}
      <div className="absolute bottom-4 left-4 right-4 flex justify-between gap-2 pointer-events-none text-[10px] font-mono text-slate-400">
        <span className="flex items-center gap-1">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse" /> Saffron Opportunities
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" /> National Gateway
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" /> Golden Careeres
        </span>
      </div>
    </div>
  );
}
