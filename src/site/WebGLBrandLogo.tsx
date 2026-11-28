import React, { useEffect, useRef, useState } from "react";
import Logo from "../components/Logo";
import type { MaterialPreset } from "./cmsData";

interface WebGLBrandLogoProps {
  enabled: boolean;
  material: MaterialPreset;
  rotationSpeed: number;
  tiltStrength: number;
  colors: {
    c1: string;
    c2: string;
    c3: string;
    c4: string;
    c5: string;
    c6: string;
  };
  companyName: string;
}

/**
 * STAGE 1 ONLY — 3D WebGL Brand Logo
 * - Dynamically imports Three.js only when mounted on the homepage Stage 1
 * - Instant flat SVG logo visible immediately; cross-fades to 3D when ready
 * - Extrudes the exact 4-rounded-square TameerOS logo geometry
 * - Pauses rendering when off-screen or tab hidden; respects prefers-reduced-motion
 * - Full WebGL cleanup & disposal on unmount
 */
export default function WebGLBrandLogo({
  enabled,
  material,
  rotationSpeed,
  tiltStrength,
  colors,
  companyName,
}: WebGLBrandLogoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [ready3D, setReady3D] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setReady3D(false);
      return;
    }

    const container = containerRef.current;
    if (!container || typeof window === "undefined") return;

    // Respect reduced motion & low-end device constraints
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lowCores = typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 2;
    if (prefersReduced || lowCores) {
      setReady3D(false);
      return;
    }

    // Check WebGL availability cleanly
    const testCanvas = document.createElement("canvas");
    const gl = testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
    if (!gl) {
      setReady3D(false);
      return;
    }

    let disposed = false;
    let rafId = 0;
    let isVisible = true;
    let isDocHidden = document.hidden;
    let renderer: any = null;
    let scene: any = null;
    let geometries: any[] = [];
    let materials: any[] = [];
    let io: IntersectionObserver | null = null;

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      pointer.targetX = Math.max(-1, Math.min(1, nx));
      pointer.targetY = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    const handleVisibility = () => {
      isDocHidden = document.hidden;
    };

    // Defer Three.js import slightly so HTML hero & LCP image render first
    const initTimer = window.setTimeout(async () => {
      if (disposed) return;
      try {
        const THREE = await import("three");
        if (disposed || !container) return;

        const width = container.clientWidth || 320;
        const height = container.clientHeight || 320;

        scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
        camera.position.set(0, 0, 6.2);

        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;

        const canvasEl = renderer.domElement;
        canvasEl.style.width = "100%";
        canvasEl.style.height = "100%";
        canvasEl.style.display = "block";
        canvasEl.setAttribute("role", "img");
        canvasEl.setAttribute("aria-label", `${companyName} 3D architectural logo`);

        container.innerHTML = "";
        container.appendChild(canvasEl);

        // Studio lighting tuned to architectural warm mineral + cool slate rim
        const ambient = new THREE.AmbientLight(0xf8f4ec, 0.85);
        scene.add(ambient);

        const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.1);
        keyLight.position.set(4.5, 5.5, 6);
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0x9ec0e6, 0.95);
        fillLight.position.set(-5, -2, 4);
        scene.add(fillLight);

        const rimLight = new THREE.PointLight(0xe87250, 1.4, 18);
        rimLight.position.set(-2.5, 3.5, -3.5);
        scene.add(rimLight);

        // Build exact 4-rounded-square TameerOS logo geometry
        const makeRoundedSquare = (size: number, radius: number) => {
          const s = new THREE.Shape();
          const h = size / 2;
          s.moveTo(-h + radius, -h);
          s.lineTo(h - radius, -h);
          s.quadraticCurveTo(h, -h, h, -h + radius);
          s.lineTo(h, h - radius);
          s.quadraticCurveTo(h, h, h - radius, h);
          s.lineTo(-h + radius, h);
          s.quadraticCurveTo(-h, h, -h, h - radius);
          s.lineTo(-h, -h + radius);
          s.quadraticCurveTo(-h, -h, -h + radius, -h);
          return s;
        };

        const createMaterial = (hex: string) => {
          const color = new THREE.Color(hex);
          if (material === "glass") {
            return new THREE.MeshPhysicalMaterial({
              color,
              roughness: 0.14,
              metalness: 0.08,
              transmission: 0.35,
              thickness: 0.6,
              clearcoat: 1.0,
              clearcoatRoughness: 0.1,
            });
          }
          if (material === "stone") {
            return new THREE.MeshStandardMaterial({
              color,
              roughness: 0.78,
              metalness: 0.06,
            });
          }
          if (material === "satin") {
            return new THREE.MeshStandardMaterial({
              color,
              roughness: 0.38,
              metalness: 0.25,
            });
          }
          // Default: brushed architectural metal
          return new THREE.MeshPhysicalMaterial({
            color,
            roughness: 0.26,
            metalness: 0.72,
            clearcoat: 0.45,
            clearcoatRoughness: 0.22,
          });
        };

        const logoGroup = new THREE.Group();
        const blockShape = makeRoundedSquare(1.06, 0.28);
        const extrudeSettings = {
          depth: 0.34,
          bevelEnabled: true,
          bevelThickness: 0.075,
          bevelSize: 0.06,
          bevelSegments: 5,
          curveSegments: 16,
        };

        const blocks = [
          { x: -0.66, y: 0.66, color: colors.c1, delay: 0 },
          { x: 0.66, y: 0.66, color: colors.c2, delay: 0.08 },
          { x: -0.66, y: -0.66, color: colors.c3, delay: 0.16 },
          { x: 0.66, y: -0.66, color: colors.c5, delay: 0.24 },
        ];

        const meshes: { mesh: any; targetPos: [number, number, number]; delay: number }[] = [];

        blocks.forEach((b) => {
          const geom = new THREE.ExtrudeGeometry(blockShape, extrudeSettings);
          geom.center();
          const mat = createMaterial(b.color);
          const mesh = new THREE.Mesh(geom, mat);
          mesh.position.set(b.x * 1.18, b.y * 1.18, -0.8);
          mesh.scale.setScalar(0.82);
          logoGroup.add(mesh);
          geometries.push(geom);
          materials.push(mat);
          meshes.push({ mesh, targetPos: [b.x, b.y, 0], delay: b.delay });
        });

        scene.add(logoGroup);

        // Resize observer
        const handleResize = () => {
          if (!container || !renderer) return;
          const w = container.clientWidth || 320;
          const h = container.clientHeight || 320;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener("resize", handleResize);
        window.addEventListener("pointermove", handlePointerMove, { passive: true });
        container.addEventListener("pointerleave", handlePointerLeave);
        document.addEventListener("visibilitychange", handleVisibility);

        io = new IntersectionObserver(
          (entries) => {
            isVisible = entries[0]?.isIntersecting ?? true;
          },
          { threshold: 0.05 }
        );
        io.observe(container);

        const startTime = performance.now();
        setReady3D(true);

        const animate = (now: number) => {
          if (disposed) return;
          rafId = requestAnimationFrame(animate);
          if (!isVisible || isDocHidden) return;

          const elapsed = (now - startTime) / 1000;

          // Principle 2 (Anticipation) + Principle 4 (Pose-to-Pose):
          // Subtle -14deg counter-rotation wind-up in first 0.22s, then smooth ease-out into hero pose
          const introT = Math.min(1, elapsed / 1.25);
          let windUpY = 0;
          if (introT < 0.2) {
            const w = introT / 0.2;
            windUpY = -0.24 * Math.sin(w * Math.PI * 0.5);
          } else {
            const settle = (introT - 0.2) / 0.8;
            const easeOut = 1 - Math.pow(1 - settle, 3);
            windUpY = -0.24 * (1 - easeOut);
          }

          // Smooth 1.15s entrance assembly
          meshes.forEach(({ mesh, targetPos, delay }) => {
            const t = Math.max(0, Math.min(1, (elapsed - delay) / 1.05));
            const ease = 1 - Math.pow(1 - t, 3);
            mesh.position.x = targetPos[0] * (1.18 - 0.18 * ease);
            mesh.position.y = targetPos[1] * (1.18 - 0.18 * ease);
            mesh.position.z = -0.75 * (1 - ease);
            mesh.scale.setScalar(0.84 + 0.16 * ease);
          });

          // Smooth pointer lerp
          pointer.x += (pointer.targetX - pointer.x) * 0.065;
          pointer.y += (pointer.targetY - pointer.y) * 0.065;

          const speed = Math.max(0.1, Math.min(1.5, rotationSpeed));
          const tilt = Math.max(0, Math.min(1, tiltStrength));

          // Principle 7 (Arcs): Curved Lissajous idle float + subtle mouse tilt
          logoGroup.position.x = Math.sin(elapsed * 0.55 * speed) * 0.055;
          logoGroup.position.y = Math.sin(elapsed * 1.1 * speed) * 0.085;
          logoGroup.rotation.y = windUpY + Math.sin(elapsed * 0.45 * speed) * 0.2 + pointer.x * 0.34 * tilt;
          logoGroup.rotation.x = Math.cos(elapsed * 0.38 * speed) * 0.08 - pointer.y * 0.24 * tilt;

          // Subtle scroll scale-down as visitor moves toward Stage 2
          const scrollRatio = Math.min(1, window.scrollY / Math.max(window.innerHeight, 600));
          const scrollScale = 1 - scrollRatio * 0.12;
          logoGroup.scale.setScalar(scrollScale);

          renderer.render(scene, camera);
        };

        rafId = requestAnimationFrame(animate);

        // Attach cleanup references
        (container as any).__cleanup = () => {
          window.removeEventListener("resize", handleResize);
          window.removeEventListener("pointermove", handlePointerMove);
          container.removeEventListener("pointerleave", handlePointerLeave);
          document.removeEventListener("visibilitychange", handleVisibility);
        };
      } catch {
        setReady3D(false);
      }
    }, 120);

    return () => {
      disposed = true;
      window.clearTimeout(initTimer);
      if (rafId) cancelAnimationFrame(rafId);
      if (io) io.disconnect();
      if ((container as any)?.__cleanup) {
        (container as any).__cleanup();
      }
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      if (renderer) {
        renderer.dispose();
      }
    };
  }, [enabled, material, rotationSpeed, tiltStrength, colors.c1, colors.c2, colors.c3, colors.c5, companyName]);

  return (
    <div className="relative w-full aspect-square max-w-[340px] sm:max-w-[380px] lg:max-w-[420px] mx-auto flex items-center justify-center select-none">
      {/* Instant flat SVG fallback — always visible immediately, fades out once 3D is live */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ${
          ready3D ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
        aria-hidden={ready3D}
      >
        <div className="p-8 rounded-3xl liquid-glass">
          <Logo
            size={168}
            color1={colors.c1}
            color2={colors.c2}
            color3={colors.c3}
            color4={colors.c4}
            color5={colors.c5}
            color6={colors.c6}
          />
        </div>
      </div>

      {/* 3D WebGL Canvas Target (Stage 1 ONLY) */}
      <div
        ref={containerRef}
        className={`w-full h-full transition-opacity duration-700 ${
          ready3D ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
