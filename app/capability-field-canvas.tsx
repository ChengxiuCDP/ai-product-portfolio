"use client";

import { useEffect, useRef } from "react";
import type { PointsMaterial } from "three";
import type { HomepageSkill } from "./home-capability-field.data";

type ProjectPosition = Record<string, { x: number; y: number; depth: number }>;

type CapabilityFieldCanvasProps = {
  skills: readonly HomepageSkill[];
  projects: ProjectPosition;
  progress: number;
};

function toWorld(value: number) {
  return (value / 100 - 0.5) * 12;
}

/**
 * Ambient-only WebGL layer. Text, routes and interactive state remain in the
 * HTML overlay so the Field remains readable and keyboard accessible.
 */
export function CapabilityFieldCanvas({ skills, projects, progress }: CapabilityFieldCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const materialRef = useRef<PointsMaterial | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    if (!host || window.matchMedia("(max-width: 900px)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const setup = async () => {
      const THREE = await import("three");
      if (cancelled || !host.isConnected) return;

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 100);
      camera.position.set(0, 0, 13);
      const constellation = new THREE.Group();
      scene.add(constellation);

      const computed = getComputedStyle(host);
      const pointColor = new THREE.Color(computed.getPropertyValue("--field-signal").trim());
      const lineColor = new THREE.Color(computed.getPropertyValue("--field-line").trim());

      const nodePositions: number[] = [];
      for (const skill of skills) nodePositions.push(toWorld(skill.x), -toWorld(skill.y), -skill.depth * 0.85);
      for (const position of Object.values(projects)) nodePositions.push(toWorld(position.x), -toWorld(position.y), -position.depth * 0.85);

      const pointsGeometry = new THREE.BufferGeometry();
      pointsGeometry.setAttribute("position", new THREE.Float32BufferAttribute(nodePositions, 3));
      const pointsMaterial = new THREE.PointsMaterial({
      color: pointColor,
      size: 0.085,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      });
      materialRef.current = pointsMaterial;
      constellation.add(new THREE.Points(pointsGeometry, pointsMaterial));

      const projectPositions = new Map(Object.entries(projects));
      const edgePositions: number[] = [];
      for (const skill of skills) {
        for (const projectSlug of skill.projects) {
          const project = projectPositions.get(projectSlug);
          if (!project) continue;
          edgePositions.push(toWorld(skill.x), -toWorld(skill.y), -skill.depth * 0.85, toWorld(project.x), -toWorld(project.y), -project.depth * 0.85);
        }
      }
      const edgeGeometry = new THREE.BufferGeometry();
      edgeGeometry.setAttribute("position", new THREE.Float32BufferAttribute(edgePositions, 3));
      constellation.add(new THREE.LineSegments(edgeGeometry, new THREE.LineBasicMaterial({
      color: lineColor,
      transparent: true,
      opacity: 0.13,
      depthWrite: false,
      })));

      const dust = new THREE.BufferGeometry();
      const dustPositions = new Float32Array(150 * 3);
      for (let index = 0; index < 150; index += 1) {
      const base = index * 3;
      dustPositions[base] = (Math.sin(index * 11.7) * 0.5 + (index % 9) / 9 - 0.5) * 17;
      dustPositions[base + 1] = (Math.cos(index * 7.9) * 0.5 + (index % 13) / 13 - 0.5) * 11;
      dustPositions[base + 2] = -2.4 - (index % 5) * 0.45;
      }
      dust.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
      constellation.add(new THREE.Points(dust, new THREE.PointsMaterial({
      color: pointColor,
      size: 0.025,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      })));

      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;
      let frame = 0;
      const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(1, height);
      camera.updateProjectionMatrix();
      };
      const onPointerMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 0.18;
      targetY = ((event.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 0.14;
      };
      const render = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      constellation.rotation.y = currentX;
      constellation.rotation.x = -currentY;
      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(render);
      };
      resize();
      render();
      window.addEventListener("resize", resize);
      host.addEventListener("pointermove", onPointerMove);
      dispose = () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      host.removeEventListener("pointermove", onPointerMove);
      pointsGeometry.dispose();
      pointsMaterial.dispose();
      edgeGeometry.dispose();
      dust.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      materialRef.current = null;
      };
    };
    void setup();
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [projects, skills]);

  useEffect(() => {
    if (materialRef.current) materialRef.current.opacity = 0.12 + progress * 0.24;
  }, [progress]);

  return <div ref={hostRef} aria-hidden="true" className="capability-field__canvas" />;
}
