'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function createPageEdgeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#F5F0E6';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let y = 0; y < canvas.height; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? 'rgba(30, 24, 20, 0.16)' : 'rgba(30, 24, 20, 0.06)';
    ctx.fillRect(0, y, canvas.width, 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

function createBookplateTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  // Parchment base
  ctx.fillStyle = '#F5F0E6';
  ctx.fillRect(0, 0, 512, 640);

  // Outer espresso border
  ctx.strokeStyle = '#1E1814';
  ctx.lineWidth = 10;
  ctx.strokeRect(24, 24, 464, 592);

  // Inner oxblood hairline border
  ctx.strokeStyle = '#8B261D';
  ctx.lineWidth = 4;
  ctx.strokeRect(42, 42, 428, 556);

  // Corner registration ticks
  ctx.fillStyle = '#8B261D';
  const corners = [
    [56, 56],
    [456, 56],
    [56, 584],
    [456, 584],
  ];
  corners.forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Central diamond emblem
  ctx.save();
  ctx.translate(256, 320);
  ctx.rotate(Math.PI / 4);
  ctx.strokeStyle = '#1E1814';
  ctx.lineWidth = 6;
  ctx.strokeRect(-48, -48, 96, 96);
  ctx.fillStyle = '#8B261D';
  ctx.fillRect(-22, -22, 44, 44);
  ctx.restore();

  // Horizontal decorative rules
  ctx.strokeStyle = '#1E1814';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(116, 170);
  ctx.lineTo(396, 170);
  ctx.moveTo(116, 470);
  ctx.lineTo(396, 470);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function Book3DCanvas() {
  const containerRef = useRef(null);
  const [webglReady, setWebglReady] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const isOpenRef = useRef(false);

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      queueMicrotask(() => setWebglReady(false));
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';
    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.setAttribute('role', 'img');
    renderer.domElement.setAttribute('aria-label', 'Interactive 3D cloth-bound book');

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      28,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0.35, 7.2);

    // Lighting: warm key, soft fill, and Oxblood rim light
    const keyLight = new THREE.DirectionalLight('#FFF8EC', 2.4);
    keyLight.position.set(3.5, 4.5, 5.0);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#F5F0E6', 0.95);
    fillLight.position.set(-4.0, 1.5, 3.0);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight('#8B261D', 4.5, 16);
    rimLight.position.set(-3.2, -1.8, -2.5);
    scene.add(rimLight);

    // Book dimensions
    const bookW = 2.05;
    const bookH = 2.75;
    const boardThick = 0.065;
    const pagesThick = 0.34;
    const spineOffset = -bookW / 2;

    // Materials (strict 3-color palette)
    const clothEspressoMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1E1814'),
      roughness: 0.78,
      metalness: 0.04,
      sheen: 0.45,
      sheenRoughness: 0.7,
      sheenColor: new THREE.Color('#3A2E26'),
    });

    const oxbloodMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#8B261D'),
      roughness: 0.58,
      metalness: 0.08,
      clearcoat: 0.15,
    });

    const pageEdgeTex = createPageEdgeTexture();
    const pagesMat = new THREE.MeshStandardMaterial({
      map: pageEdgeTex,
      color: new THREE.Color('#F5F0E6'),
      roughness: 0.9,
      metalness: 0.0,
    });

    const bookplateTex = createBookplateTexture();
    const bookplateMat = new THREE.MeshStandardMaterial({
      map: bookplateTex,
      roughness: 0.86,
      metalness: 0.0,
    });

    // Root Book Group
    const bookGroup = new THREE.Group();
    bookGroup.rotation.set(0.18, -0.42, -0.05);
    scene.add(bookGroup);

    // Back Board
    const backBoardGeo = new THREE.BoxGeometry(bookW, bookH, boardThick);
    const backBoard = new THREE.Mesh(backBoardGeo, clothEspressoMat);
    backBoard.position.set(0, 0, -pagesThick / 2 - boardThick / 2);
    bookGroup.add(backBoard);

    // Page Block
    const pageBlockGeo = new THREE.BoxGeometry(bookW - 0.1, bookH - 0.12, pagesThick);
    const pageBlock = new THREE.Mesh(pageBlockGeo, pagesMat);
    pageBlock.position.set(-0.02, 0, 0);
    bookGroup.add(pageBlock);

    // Rounded Spine
    const spineGeo = new THREE.CylinderGeometry(
      pagesThick / 2 + boardThick,
      pagesThick / 2 + boardThick,
      bookH,
      24,
      1,
      false,
      Math.PI / 2,
      Math.PI
    );
    const spineMesh = new THREE.Mesh(spineGeo, clothEspressoMat);
    spineMesh.position.set(spineOffset, 0, 0);
    bookGroup.add(spineMesh);

    // Raised Oxblood Spine Bands
    const bandGeo = new THREE.CylinderGeometry(
      pagesThick / 2 + boardThick + 0.018,
      pagesThick / 2 + boardThick + 0.018,
      0.06,
      24,
      1,
      false,
      Math.PI / 2,
      Math.PI
    );
    const bandYPositions = [-1.02, -0.34, 0.34, 1.02];
    bandYPositions.forEach((by) => {
      const band = new THREE.Mesh(bandGeo, oxbloodMat);
      band.position.set(spineOffset, by, 0);
      bookGroup.add(band);
    });

    // Hanging Oxblood Bookmark Ribbon
    const ribbonGeo = new THREE.BoxGeometry(0.11, 0.65, 0.016);
    const ribbonMesh = new THREE.Mesh(ribbonGeo, oxbloodMat);
    ribbonMesh.position.set(0.32, -bookH / 2 - 0.24, 0.04);
    ribbonMesh.rotation.z = 0.06;
    bookGroup.add(ribbonMesh);

    // Front Cover Pivot (hinged at spine)
    const coverPivot = new THREE.Group();
    coverPivot.position.set(spineOffset, 0, pagesThick / 2 + boardThick / 2);
    bookGroup.add(coverPivot);

    const frontBoardGeo = new THREE.BoxGeometry(bookW, bookH, boardThick);
    const frontBoard = new THREE.Mesh(frontBoardGeo, clothEspressoMat);
    frontBoard.position.set(bookW / 2, 0, 0);
    coverPivot.add(frontBoard);

    // Inset Parchment Bookplate on Front Cover
    const plateGeo = new THREE.BoxGeometry(bookW * 0.64, bookH * 0.58, 0.012);
    const plateMesh = new THREE.Mesh(plateGeo, bookplateMat);
    plateMesh.position.set(bookW / 2 + 0.04, 0, boardThick / 2 + 0.005);
    coverPivot.add(plateMesh);

    // Subtle Oxblood Corner Frame Accent on Cover
    const innerPageGeo = new THREE.BoxGeometry(bookW - 0.14, bookH - 0.16, 0.01);
    const innerPage = new THREE.Mesh(innerPageGeo, pagesMat);
    innerPage.position.set(bookW / 2 - 0.02, 0, -boardThick / 2 - 0.004);
    coverPivot.add(innerPage);

    // Soft Ground Shadow Plane
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d');
    const grad = sCtx.createRadialGradient(128, 128, 10, 128, 128, 120);
    grad.addColorStop(0, 'rgba(30, 24, 20, 0.28)');
    grad.addColorStop(0.55, 'rgba(30, 24, 20, 0.1)');
    grad.addColorStop(1, 'rgba(30, 24, 20, 0)');
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, 256, 256);

    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowGeo = new THREE.PlaneGeometry(3.8, 1.5);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -1.78, 0);
    scene.add(shadowPlane);

    // Interaction state
    let isDragging = false;
    let movedDistance = 0;
    let lastX = 0;
    let lastY = 0;
    let targetRotX = 0.18;
    let targetRotY = -0.42;
    let hoverX = 0;
    let hoverY = 0;
    let currentCoverAngle = 0;

    const canvasEl = renderer.domElement;

    const onPointerDown = (e) => {
      isDragging = true;
      movedDistance = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      canvasEl.style.cursor = 'grabbing';
      canvasEl.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e) => {
      const rect = canvasEl.getBoundingClientRect();
      hoverX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      hoverY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;

      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      movedDistance += Math.abs(dx) + Math.abs(dy);
      lastX = e.clientX;
      lastY = e.clientY;

      targetRotY += dx * 0.008;
      targetRotX = Math.max(-0.65, Math.min(0.65, targetRotX + dy * 0.006));
    };

    const onPointerUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      canvasEl.style.cursor = 'grab';
      if (canvasEl.hasPointerCapture(e.pointerId)) {
        canvasEl.releasePointerCapture(e.pointerId);
      }
      if (movedDistance < 6) {
        setIsOpen((prev) => !prev);
      }
    };

    const onPointerLeave = () => {
      hoverX = 0;
      hoverY = 0;
    };

    const onContextLost = (e) => {
      e.preventDefault();
      setWebglReady(false);
    };

    canvasEl.addEventListener('pointerdown', onPointerDown);
    canvasEl.addEventListener('pointermove', onPointerMove);
    canvasEl.addEventListener('pointerup', onPointerUp);
    canvasEl.addEventListener('pointerleave', onPointerLeave);
    canvasEl.addEventListener('webglcontextlost', onContextLost);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Animation loop
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const animate = (now) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      const swayY = reducedMotion ? 0 : Math.sin(elapsed * 0.9) * 0.045;
      const swayX = reducedMotion ? 0 : Math.cos(elapsed * 0.7) * 0.02;

      const desiredX = targetRotX + hoverY * 0.12 + swayX;
      const desiredY = targetRotY + hoverX * 0.18 + swayY;

      const factor = reducedMotion ? 1 : 1 - Math.exp(-dt * 7);
      bookGroup.rotation.x += (desiredX - bookGroup.rotation.x) * factor;
      bookGroup.rotation.y += (desiredY - bookGroup.rotation.y) * factor;

      const targetCoverAngle = isOpenRef.current ? -Math.PI * 0.58 : 0;
      currentCoverAngle += (targetCoverAngle - currentCoverAngle) * factor;
      coverPivot.rotation.y = currentCoverAngle;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      canvasEl.removeEventListener('pointerdown', onPointerDown);
      canvasEl.removeEventListener('pointermove', onPointerMove);
      canvasEl.removeEventListener('pointerup', onPointerUp);
      canvasEl.removeEventListener('pointerleave', onPointerLeave);
      canvasEl.removeEventListener('webglcontextlost', onContextLost);

      [backBoardGeo, pageBlockGeo, spineGeo, bandGeo, ribbonGeo, frontBoardGeo, plateGeo, innerPageGeo, shadowGeo].forEach((g) => g.dispose());
      [clothEspressoMat, oxbloodMat, pagesMat, bookplateMat, shadowMat].forEach((m) => m.dispose());
      [pageEdgeTex, bookplateTex, shadowTex].forEach((t) => t.dispose());
      envRT.dispose();
      renderer.dispose();
      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, []);

  if (!webglReady) {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1.5px solid var(--espresso)',
          backgroundColor: 'var(--parchment-raised)',
        }}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        minHeight: '300px',
        position: 'relative',
      }}
    />
  );
}
