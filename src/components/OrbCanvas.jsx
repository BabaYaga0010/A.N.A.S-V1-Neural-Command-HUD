import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from '../store/useStore';

export default function OrbCanvas() {
  const mountRef = useRef(null);
  
  // We subscribe to appState to change colors/behavior dynamically
  const appState = useStore((state) => state.appState); 

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // 1. Core Scene Initialization
    const scene = new THREE.Scene();
    
    // 2. Camera Setup (Perspective for 3D depth)
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 15;

    // 3. Renderer Setup (Hardware accelerated, alpha true for transparent background)
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Cap pixel ratio for resource efficiency
    currentMount.appendChild(renderer.domElement);

    // 4. Geometry & Material (A dense sphere of particles)
    const particleCount = 2000;
    const geometry = new THREE.SphereGeometry(4, 64, 64);
    
    // Store the original positions of the vertices so we can calculate distortions safely
    const basePositions = new Float32Array(geometry.attributes.position.array);
    
    const material = new THREE.PointsMaterial({
      size: 0.05,
      color: 0x00d2ff, // Matrix Cyan baseline
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending // Creates a luminous, glowing effect when particles overlap
    });

    const particlesMesh = new THREE.Points(geometry, material);
    scene.add(particlesMesh);

    // 5. Parallax Mouse Tracking Variables
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    const onDocumentMouseMove = (event) => {
      mouseX = (event.clientX - windowHalfX);
      mouseY = (event.clientY - windowHalfY);
    };
    document.addEventListener('mousemove', onDocumentMouseMove);

    // 6. Handle Window Resizing smoothly
    const onWindowResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onWindowResize);

    // 7. The Master Animation Loop
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Fetch live audio array from Zustand (Muted safely if AI is speaking)
      const audioData = useStore.getState().getAudioData();
      const positions = particlesMesh.geometry.attributes.position.array;

      // Calculate Target Colors and Rotations based on State
      const currentState = useStore.getState().appState;
      let targetColor = new THREE.Color(0x00d2ff); // IDLE: Cyan
      let rotationSpeed = 0.001;

      if (currentState === 'LISTENING') {
        targetColor = new THREE.Color(0x00ff66); // LISTENING: Green
        rotationSpeed = 0.003;
      } else if (currentState === 'THINKING') {
        targetColor = new THREE.Color(0xff9900); // THINKING: Orange
        rotationSpeed = 0.02; // Fast spin
      } else if (currentState === 'RESPONDING') {
        targetColor = new THREE.Color(0xd1f4ff); // RESPONDING: Brilliant White/Cyan
        rotationSpeed = 0.005;
      }

      // Smoothly interpolate the color
      material.color.lerp(targetColor, 0.05);

      // Distort vertices based on Audio Frequency Data
      if (audioData) {
        for (let i = 0; i < positions.length; i += 3) {
          // Map vertex index to audio frequency bin
          const audioIndex = Math.floor((i / positions.length) * audioData.length);
          const frequencyAmplitude = audioData[audioIndex] / 255.0; // Normalized 0-1

          // Calculate a directional vector from the center (0,0,0)
          const vector = new THREE.Vector3(basePositions[i], basePositions[i+1], basePositions[i+2]).normalize();
          
          // Apply a base breathing scale + audio distortion
          const baseScale = 4.0 + Math.sin(elapsedTime * 2.0) * 0.1; 
          const audioScale = frequencyAmplitude * 1.5; 
          
          let finalScale = baseScale + audioScale;

          // Push the vertices out along their normal vector
          positions[i] = vector.x * finalScale;
          positions[i+1] = vector.y * finalScale;
          positions[i+2] = vector.z * finalScale;
        }
        particlesMesh.geometry.attributes.position.needsUpdate = true;
      }

      // Apply Mouse Parallax Physics (Linear Interpolation for smooth lag)
      targetX = mouseX * 0.001;
      targetY = mouseY * 0.001;
      
      particlesMesh.rotation.y += rotationSpeed + (targetX - particlesMesh.rotation.y) * 0.02;
      particlesMesh.rotation.x += rotationSpeed + (targetY - particlesMesh.rotation.x) * 0.02;

      renderer.render(scene, camera);
    };

    animate();

    // 8. Memory Cleanup on Unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      document.removeEventListener('mousemove', onDocumentMouseMove);
      window.removeEventListener('resize', onWindowResize);
      currentMount.removeChild(renderer.domElement);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []); // Empty dependency array ensures Three.js only mounts exactly once

  return (
    <div 
      ref={mountRef} 
      className="w-full h-full absolute inset-0 pointer-events-auto"
      style={{ filter: 'drop-shadow(0px 0px 10px rgba(0, 210, 255, 0.2))' }}
    />
  );
}