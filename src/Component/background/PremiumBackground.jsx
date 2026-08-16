import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

gsap.registerPlugin(ScrollTrigger);

const ScrollAnimatedDnaBackground = () => {
  const mountRef = useRef(null);
  const animationIdRef = useRef(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // Scene Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2("#2b1a07", 0.06);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 40);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x2b1a07, 1);
    currentMount.appendChild(renderer.domElement);

    // DNA Group
    const dnaGroup = new THREE.Group();
    scene.add(dnaGroup);

    // Helix Parameters
    const helixRadius = 5;
    const helixHeight = 30;
    const helixTurns = 6;
    const tubeRadius = 0.22;
    const segments = 250;

    // Create Helix Points
    const helixPoints1 = [];
    const helixPoints2 = [];
    for (let i = 0; i <= segments; i++) {
      const t = (i / segments) * Math.PI * 2 * helixTurns;
      const y = (helixHeight / (2 * Math.PI * helixTurns)) * t - helixHeight / 2;
      helixPoints1.push(
        new THREE.Vector3(
          helixRadius * Math.cos(t),
          y,
          helixRadius * Math.sin(t)
        )
      );
      helixPoints2.push(
        new THREE.Vector3(
          helixRadius * Math.cos(t + Math.PI),
          y,
          helixRadius * Math.sin(t + Math.PI)
        )
      );
    }

    const displacementAmplitude = 0.1;
    const displacementFrequency = 6;

    function createWavyTube(points, colorHex) {
      const curve = new THREE.CatmullRomCurve3(points);
      const geometry = new THREE.TubeGeometry(curve, segments, tubeRadius, 8, false);

      const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(colorHex),
        emissive: new THREE.Color(colorHex).multiplyScalar(0.3),
        roughness: 0.3,
        metalness: 0.7,
      });

      return { geometry, material, mesh: new THREE.Mesh(geometry, material) };
    }

    const wave1 = createWavyTube(helixPoints1, "#d3914c"); // brandCinnamon-400
    const wave2 = createWavyTube(helixPoints2, "#953f28"); // brandCinnamon-700

    // Store original positions to apply non-cumulative displacement
    const originalPositions = {
      wave1: wave1.geometry.attributes.position.clone(),
      wave2: wave2.geometry.attributes.position.clone(),
    };

    dnaGroup.add(wave1.mesh, wave2.mesh);

    // DNA Rungs
    const rungs = []; // Store rungs for animation and cleanup
    const rungsMaterial = new THREE.LineBasicMaterial({
      color: "#c97235",
      linewidth: 2,
    });
    for (let i = 0; i < helixPoints1.length; i += 10) {
      const rungGeometry = new THREE.BufferGeometry().setFromPoints([
        helixPoints1[i],
        helixPoints2[i],
      ]);
      const rung = new THREE.Line(rungGeometry, rungsMaterial);
      dnaGroup.add(rung);
      rungs.push(rung);
    }

    // Floating Particles
    const particlesCount = 150;
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesPositions = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount; i++) {
      particlesPositions[i * 3] = (Math.random() - 0.5) * 50;
      particlesPositions[i * 3 + 1] = (Math.random() - 0.5) * 50;
      particlesPositions[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    particlesGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(particlesPositions, 3)
    );

    const particlesMaterial = new THREE.PointsMaterial({
      color: "#d0a160",
      size: 0.15,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.4));
    const pointLight1 = new THREE.PointLight("#d3914c", 1.3, 100);
    pointLight1.position.set(10, 10, 25);
    scene.add(pointLight1);
    const pointLight2 = new THREE.PointLight("#c97235", 0.7, 80);
    pointLight2.position.set(-15, -10, 10);
    scene.add(pointLight2);

    // Postprocessing Bloom
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      1.8,
      0.4,
      0.85
    );
    composer.addPass(bloomPass);

    // Responsive
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      composer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    // GSAP / ScrollTrigger Animations
    // Animate dnaGroup rotation based on scroll progress
    gsap.to(dnaGroup.rotation, {
      y: "+=Math.PI * 2",
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      },
    });

    // Camera z-position animates on scroll for zoom effect
    gsap.to(camera.position, {
      z: 25,
      ease: "power1.out",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      },
    });

    // Animate particles rotation subtly with scroll
    gsap.to(particles.rotation, {
      y: "+=Math.PI * 0.5",
      ease: "power1.out",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      },
    });

    // Animate loop with wave displacement update
    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate);

      const time = Date.now() * 0.002;

      const geometriesToUpdate = [
        { geom: wave1.geometry, original: originalPositions.wave1 },
        { geom: wave2.geometry, original: originalPositions.wave2 },
      ];

      geometriesToUpdate.forEach(({ geom, original }) => {
        const currentPositions = geom.attributes.position;
        for (let i = 0; i < currentPositions.count; i++) {
          // Use original Y for a stable wave calculation
          const originalY = original.getY(i);
          const wave = Math.sin(originalY * displacementFrequency + time) * displacementAmplitude;

          // Apply wave to original X and Z to prevent cumulative changes
          const originalX = original.getX(i);
          const originalZ = original.getZ(i);
          currentPositions.setXYZ(i, originalX + wave / 2, originalY, originalZ + wave / 2);
        }
        currentPositions.needsUpdate = true;
      });

      // Animate rungs to follow the helix wave
      rungs.forEach((rung, index) => {
        const helixPointIndex = index * 10;
        const p1 = helixPoints1[helixPointIndex];
        const p2 = helixPoints2[helixPointIndex];

        // The wave is the same for both ends of the rung as they share the same Y coordinate
        const wave = Math.sin(p1.y * displacementFrequency + time) * displacementAmplitude;

        const positions = rung.geometry.attributes.position;
        // Update start and end points of the rung
        positions.setXYZ(0, p1.x + wave / 2, p1.y, p1.z + wave / 2);
        positions.setXYZ(1, p2.x + wave / 2, p2.y, p2.z + wave / 2);
        positions.needsUpdate = true;
      });

      composer.render();
    };
    animate();

    return () => {
      cancelAnimationFrame(animationIdRef.current);
      window.removeEventListener("resize", onResize);
      ScrollTrigger.getAll().forEach((st) => st.kill());
      // Dispose of geometries and materials to prevent memory leaks
      wave1.geometry.dispose();
      wave1.material.dispose();
      wave2.geometry.dispose();
      wave2.material.dispose();
      rungs.forEach((rung) => rung.geometry.dispose());
      rungsMaterial.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      currentMount.removeChild(renderer.domElement);
      renderer.dispose();
      gsap.killTweensOf([dnaGroup.rotation, camera.position, particles.rotation]);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -1,
        pointerEvents: "none",
        userSelect: "none",
      }}
    />
  );
};

const PremiumBackground=ScrollAnimatedDnaBackground;
export default PremiumBackground;
