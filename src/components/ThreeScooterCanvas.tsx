import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ThreeScooterCanvasProps {
  currentColorHex?: string;
  autoRotate?: boolean;
  interactiveHotspots?: boolean;
  className?: string;
}

export const ThreeScooterCanvas: React.FC<ThreeScooterCanvasProps> = ({
  currentColorHex = '#002147',
  autoRotate = true,
  interactiveHotspots = true,
  className = 'w-full h-[500px]'
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const bodyMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const headlightLightRef = useRef<THREE.SpotLight | null>(null);
  const wheelsGroupRef = useRef<THREE.Group[]>([]);
  const chassisGroupRef = useRef<THREE.Group | null>(null);

  const [headlightOn, setHeadlightOn] = useState(true);
  const [isRotating, setIsRotating] = useState(autoRotate);
  const [isEngineRunning, setIsEngineRunning] = useState(false);
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null);
  const [paintColor, setPaintColor] = useState(currentColorHex);

  // Sync color changes
  useEffect(() => {
    setPaintColor(currentColorHex);
    if (bodyMaterialRef.current) {
      bodyMaterialRef.current.color.set(currentColorHex);
    }
  }, [currentColorHex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene Setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#f3f3f3');
    scene.fog = new THREE.FogExp2('#f3f3f3', 0.03);

    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(3.2, 1.6, 3.8);
    camera.lookAt(0, 0.5, 0);

    // 3. Renderer Setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    container.appendChild(renderer.domElement);

    // 4. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.8);
    dirLight1.position.set(5, 8, 5);
    dirLight1.castShadow = true;
    dirLight1.shadow.mapSize.width = 1024;
    dirLight1.shadow.mapSize.height = 1024;
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xd1e3ff, 0.8);
    dirLight2.position.set(-5, 4, -5);
    scene.add(dirLight2);

    const studioRimLight = new THREE.PointLight(0xfff0dd, 1.5, 10);
    studioRimLight.position.set(0, 3, -3);
    scene.add(studioRimLight);

    // Studio Floor
    const floorGeo = new THREE.CircleGeometry(6, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xe8e8e8,
      roughness: 0.2,
      metalness: 0.1
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = true;
    scene.add(floor);

    // Grid accent lines
    const grid = new THREE.GridHelper(10, 20, 0x002147, 0xcccccc);
    grid.position.y = 0.001;
    scene.add(grid);

    // 5. Build Procedural 3D Vespa Scooter Group
    const vespaGroup = new THREE.Group();
    chassisGroupRef.current = vespaGroup;
    vespaGroup.position.y = 0.38;

    // Materials
    const bodyMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(paintColor),
      roughness: 0.2,
      metalness: 0.5,
    });
    bodyMaterialRef.current = bodyMat;

    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.95,
      roughness: 0.08
    });

    const blackRubberMat = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a,
      roughness: 0.8,
      metalness: 0.05
    });

    const leatherSeatMat = new THREE.MeshStandardMaterial({
      color: 0x5c3a21, // Vintage brown leather
      roughness: 0.6,
      metalness: 0.1
    });

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.9,
      opacity: 1,
      transparent: true,
      roughness: 0.05,
      ior: 1.5
    });

    // A. Main Body / Monocoque Frame
    const frameGeo = new THREE.CylinderGeometry(0.35, 0.45, 1.1, 16);
    const frameMesh = new THREE.Mesh(frameGeo, bodyMat);
    frameMesh.rotation.z = Math.PI / 2.8;
    frameMesh.position.set(0, 0.45, -0.1);
    frameMesh.castShadow = true;
    vespaGroup.add(frameMesh);

    // Leg Shield (Front Curved Plate)
    const shieldShape = new THREE.Shape();
    shieldShape.moveTo(-0.35, -0.4);
    shieldShape.quadraticCurveTo(0, -0.45, 0.35, -0.4);
    shieldShape.quadraticCurveTo(0.42, 0.2, 0.3, 0.6);
    shieldShape.quadraticCurveTo(0, 0.65, -0.3, 0.6);
    shieldShape.quadraticCurveTo(-0.42, 0.2, -0.35, -0.4);

    const shieldExtrude = new THREE.ExtrudeGeometry(shieldShape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.02,
      bevelThickness: 0.02
    });
    const shieldMesh = new THREE.Mesh(shieldExtrude, bodyMat);
    shieldMesh.position.set(0.65, 0.4, 0);
    shieldMesh.rotation.y = Math.PI / 2;
    shieldMesh.castShadow = true;
    vespaGroup.add(shieldMesh);

    // Front Chrome Grille (Signature Vespa Horn Cover)
    const grilleGeo = new THREE.BoxGeometry(0.08, 0.4, 0.12);
    const grilleMesh = new THREE.Mesh(grilleGeo, chromeMat);
    grilleMesh.position.set(0.7, 0.65, 0);
    vespaGroup.add(grilleMesh);

    // Vespa Emblem
    const badgeGeo = new THREE.BoxGeometry(0.02, 0.05, 0.1);
    const badgeMesh = new THREE.Mesh(badgeGeo, chromeMat);
    badgeMesh.position.set(0.71, 0.8, 0);
    vespaGroup.add(badgeMesh);

    // Floorboard
    const floorboardGeo = new THREE.BoxGeometry(0.8, 0.05, 0.45);
    const floorboardMesh = new THREE.Mesh(floorboardGeo, bodyMat);
    floorboardMesh.position.set(0.2, 0.18, 0);
    floorboardMesh.castShadow = true;
    vespaGroup.add(floorboardMesh);

    // Rubber floor runners
    for (let i = -0.15; i <= 0.15; i += 0.08) {
      const stripGeo = new THREE.BoxGeometry(0.7, 0.02, 0.02);
      const stripMesh = new THREE.Mesh(stripGeo, blackRubberMat);
      stripMesh.position.set(0.2, 0.21, i);
      vespaGroup.add(stripMesh);
    }

    // Rear Cowls (Teardrop Engine Covers)
    const cowlLeftGeo = new THREE.SphereGeometry(0.38, 16, 16);
    cowlLeftGeo.scale(1.2, 0.7, 0.6);
    const cowlLeft = new THREE.Mesh(cowlLeftGeo, bodyMat);
    cowlLeft.position.set(-0.35, 0.45, 0.22);
    cowlLeft.castShadow = true;
    vespaGroup.add(cowlLeft);

    const cowlRight = cowlLeft.clone();
    cowlRight.position.z = -0.22;
    vespaGroup.add(cowlRight);

    // B. Leather Dual Saddle / Seat
    const seatGeo = new THREE.BoxGeometry(0.7, 0.15, 0.32);
    const seatMesh = new THREE.Mesh(seatGeo, leatherSeatMat);
    seatMesh.position.set(-0.15, 0.72, 0);
    seatMesh.rotation.z = -0.05;
    seatMesh.castShadow = true;
    vespaGroup.add(seatMesh);

    // Chrome Rear Luggage Rack
    const rackBarGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.4);
    const rackBar = new THREE.Mesh(rackBarGeo, chromeMat);
    rackBar.position.set(-0.55, 0.75, 0);
    rackBar.rotation.x = Math.PI / 2;
    vespaGroup.add(rackBar);

    // C. Steering Column, Handlebars & Headlight
    const steeringStemGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.8);
    const steeringStem = new THREE.Mesh(steeringStemGeo, chromeMat);
    steeringStem.position.set(0.6, 0.5, 0);
    steeringStem.rotation.z = -0.2;
    vespaGroup.add(steeringStem);

    // Handlebar Cowling
    const barCowlGeo = new THREE.BoxGeometry(0.18, 0.12, 0.55);
    const barCowl = new THREE.Mesh(barCowlGeo, bodyMat);
    barCowl.position.set(0.52, 0.95, 0);
    barCowl.castShadow = true;
    vespaGroup.add(barCowl);

    // Handlebar Grips
    const gripGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.15);
    const leftGrip = new THREE.Mesh(gripGeo, blackRubberMat);
    leftGrip.position.set(0.52, 0.95, 0.33);
    leftGrip.rotation.x = Math.PI / 2;
    vespaGroup.add(leftGrip);

    const rightGrip = leftGrip.clone();
    rightGrip.position.z = -0.33;
    vespaGroup.add(rightGrip);

    // Chrome Brake Levers
    const leverGeo = new THREE.BoxGeometry(0.01, 0.02, 0.12);
    const leftLever = new THREE.Mesh(leverGeo, chromeMat);
    leftLever.position.set(0.56, 0.94, 0.32);
    vespaGroup.add(leftLever);
    const rightLever = leftLever.clone();
    rightLever.position.z = -0.32;
    vespaGroup.add(rightLever);

    // Round Chrome Headlight
    const headlightRimGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.06, 32);
    const headlightRim = new THREE.Mesh(headlightRimGeo, chromeMat);
    headlightRim.position.set(0.61, 0.96, 0);
    headlightRim.rotation.z = Math.PI / 2;
    vespaGroup.add(headlightRim);

    const headlightLensGeo = new THREE.SphereGeometry(0.08, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    const headlightLens = new THREE.Mesh(headlightLensGeo, glassMat);
    headlightLens.position.set(0.64, 0.96, 0);
    headlightLens.rotation.z = -Math.PI / 2;
    vespaGroup.add(headlightLens);

    // Headlight SpotLight Beam
    const spotLight = new THREE.SpotLight(0xfff5e6, 4, 8, Math.PI / 6, 0.4, 1);
    spotLight.position.set(0.65, 0.96, 0);
    spotLight.target.position.set(5, 0, 0);
    vespaGroup.add(spotLight);
    vespaGroup.add(spotLight.target);
    headlightLightRef.current = spotLight;

    // Round Mirrors
    const mirrorStemGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.25);
    const mirrorDiscGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.01, 24);

    const leftMirrorGroup = new THREE.Group();
    const mirrorStemL = new THREE.Mesh(mirrorStemGeo, chromeMat);
    mirrorStemL.rotation.z = -0.3;
    const mirrorDiscL = new THREE.Mesh(mirrorDiscGeo, chromeMat);
    mirrorDiscL.position.set(-0.05, 0.12, 0);
    leftMirrorGroup.add(mirrorStemL, mirrorDiscL);
    leftMirrorGroup.position.set(0.52, 1.05, 0.22);
    vespaGroup.add(leftMirrorGroup);

    const rightMirrorGroup = leftMirrorGroup.clone();
    rightMirrorGroup.position.z = -0.22;
    vespaGroup.add(rightMirrorGroup);

    // D. Front & Rear Wheels
    const createWheel = (x: number, z: number) => {
      const wheelGroup = new THREE.Group();
      wheelGroup.position.set(x, 0, z);

      // Rubber Tire
      const tireGeo = new THREE.TorusGeometry(0.24, 0.08, 16, 32);
      const tireMesh = new THREE.Mesh(tireGeo, blackRubberMat);
      tireMesh.castShadow = true;
      wheelGroup.add(tireMesh);

      // Silver Rim Hub
      const rimGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.1, 24);
      const rimMesh = new THREE.Mesh(rimGeo, chromeMat);
      rimMesh.rotation.x = Math.PI / 2;
      wheelGroup.add(rimMesh);

      // Center cap
      const capGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.12, 16);
      const capMesh = new THREE.Mesh(capGeo, bodyMat);
      capMesh.rotation.x = Math.PI / 2;
      wheelGroup.add(capMesh);

      wheelsGroupRef.current.push(wheelGroup);
      return wheelGroup;
    };

    const frontWheel = createWheel(0.6, 0);
    frontWheel.position.y = 0.24;
    vespaGroup.add(frontWheel);

    const rearWheel = createWheel(-0.45, 0);
    rearWheel.position.y = 0.24;
    vespaGroup.add(rearWheel);

    // Front Fender
    const fenderGeo = new THREE.SphereGeometry(0.28, 16, 16, 0, Math.PI, 0, Math.PI / 1.8);
    const fenderMesh = new THREE.Mesh(fenderGeo, bodyMat);
    fenderMesh.position.set(0.6, 0.32, 0);
    fenderMesh.rotation.z = Math.PI / 4;
    fenderMesh.castShadow = true;
    vespaGroup.add(fenderMesh);

    // Chrome Exhaust Pipe
    const exhaustGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.5);
    const exhaustMesh = new THREE.Mesh(exhaustGeo, chromeMat);
    exhaustMesh.position.set(-0.4, 0.18, -0.25);
    exhaustMesh.rotation.z = Math.PI / 2;
    vespaGroup.add(exhaustMesh);

    scene.add(vespaGroup);

    // 6. Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      // Auto-rotation when active
      if (isRotating && vespaGroup) {
        vespaGroup.rotation.y += delta * 0.4;
      }

      // Wheel spinning animation when engine running or rotating
      wheelsGroupRef.current.forEach((wheel) => {
        wheel.rotation.z -= delta * (isEngineRunning ? 8 : isRotating ? 2 : 0);
      });

      // Subtle engine vibration
      if (isEngineRunning && vespaGroup) {
        vespaGroup.position.y = 0.38 + Math.sin(elapsedTime * 45) * 0.003;
      } else if (vespaGroup) {
        vespaGroup.position.y = 0.38;
      }

      renderer.render(scene, camera);
    };

    animate();

    // 7. Simple Mouse Drag Rotation Controls
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging || !vespaGroup) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      vespaGroup.rotation.y += deltaX * 0.01;
      camera.position.y = Math.max(0.5, Math.min(3.5, camera.position.y - deltaY * 0.01));
      camera.lookAt(0, 0.5, 0);

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // Touch support
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging = true;
        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging || !vespaGroup || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - previousMousePosition.x;
      vespaGroup.rotation.y += deltaX * 0.01;
      previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const onTouchEnd = () => {
      isDragging = false;
    };

    domElement.addEventListener('touchstart', onTouchStart);
    domElement.addEventListener('touchmove', onTouchMove);
    domElement.addEventListener('touchend', onTouchEnd);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      domElement.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      domElement.removeEventListener('touchstart', onTouchStart);
      domElement.removeEventListener('touchmove', onTouchMove);
      domElement.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Toggle Headlight
  useEffect(() => {
    if (headlightLightRef.current) {
      headlightLightRef.current.intensity = headlightOn ? 4 : 0;
    }
  }, [headlightOn]);

  const paintOptions = [
    { name: 'Deep Navy', hex: '#002147' },
    { name: 'Vintage Mint', hex: '#63987E' },
    { name: 'Celeste Blue', hex: '#77A3C1' },
    { name: 'Cream White', hex: '#F5F1E6' },
    { name: 'Racing Red', hex: '#B22222' },
    { name: 'Titanium Silver', hex: '#A8A9AD' },
    { name: 'Nero Black', hex: '#1C1C1E' }
  ];

  return (
    <div className="relative w-full rounded-xl overflow-hidden bg-[#eeeeee] border border-[#c4c6cf]/50 shadow-inner group">
      {/* Three.js Canvas Container */}
      <div ref={containerRef} className={className} />

      {/* Floating 3D Studio Controls overlay */}
      <div className="absolute top-4 left-4 right-4 flex flex-wrap justify-between items-center gap-2 z-10 pointer-events-none">
        <div className="bg-[#ffffff]/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-[#c4c6cf]/40 shadow-sm flex items-center gap-2 pointer-events-auto">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-[#Montserrat] text-xs font-semibold text-[#000a1e] tracking-wider uppercase">
            3D Studio View
          </span>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            onClick={() => setHeadlightOn(!headlightOn)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 shadow-sm border ${
              headlightOn
                ? 'bg-[#002147] text-white border-[#002147]'
                : 'bg-white/90 text-[#44474e] border-[#c4c6cf]/60 hover:bg-white'
            }`}
            title="Toggle Headlight Beam"
          >
            <span className="material-symbols-outlined text-sm">lightbulb</span>
            {headlightOn ? 'Light ON' : 'Light OFF'}
          </button>

          <button
            onClick={() => setIsEngineRunning(!isEngineRunning)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 shadow-sm border ${
              isEngineRunning
                ? 'bg-amber-600 text-white border-amber-600 animate-pulse'
                : 'bg-white/90 text-[#44474e] border-[#c4c6cf]/60 hover:bg-white'
            }`}
            title="Start Engine Idle Sound & Vibration"
          >
            <span className="material-symbols-outlined text-sm">toys</span>
            {isEngineRunning ? 'Engine Idle' : 'Start Engine'}
          </button>

          <button
            onClick={() => setIsRotating(!isRotating)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 shadow-sm border ${
              isRotating
                ? 'bg-[#002147] text-white border-[#002147]'
                : 'bg-white/90 text-[#44474e] border-[#c4c6cf]/60 hover:bg-white'
            }`}
            title="Toggle 3D Turntable Spin"
          >
            <span className="material-symbols-outlined text-sm">sync</span>
            {isRotating ? 'Spinning' : 'Pause Spin'}
          </button>
        </div>
      </div>

      {/* Color Customizer Swatches at Bottom */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-full border border-[#c4c6cf]/50 shadow-lg z-10 flex items-center gap-3">
        <span className="text-[11px] font-semibold text-[#44474e] uppercase tracking-wider hidden sm:inline">
          Finish:
        </span>
        <div className="flex items-center gap-2">
          {paintOptions.map((opt) => (
            <button
              key={opt.hex}
              onClick={() => {
                setPaintColor(opt.hex);
                if (bodyMaterialRef.current) {
                  bodyMaterialRef.current.color.set(opt.hex);
                }
              }}
              className={`w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 ${
                paintColor === opt.hex ? 'border-[#002147] scale-110 shadow-md ring-2 ring-[#002147]/20' : 'border-white'
              }`}
              style={{ backgroundColor: opt.hex }}
              title={opt.name}
            />
          ))}
        </div>
      </div>

      {/* Drag instruction overlay hint */}
      <div className="absolute bottom-4 right-4 text-[10px] text-[#74777f] bg-white/70 backdrop-blur-sm px-2.5 py-1 rounded-full hidden md:block">
        Drag to orbit 360° • Scroll to zoom
      </div>

      {/* Interactive Hotspots Info Panel */}
      {interactiveHotspots && selectedHotspot && (
        <div className="absolute top-16 right-4 max-w-xs bg-white/95 backdrop-blur-md p-4 rounded-lg border border-[#c4c6cf]/60 shadow-xl z-20 animate-fadeIn">
          <div className="flex justify-between items-center mb-2">
            <h4 className="font-[#Playfair Display] font-bold text-sm text-[#000a1e]">
              {selectedHotspot === 'engine' && '300cc HPE Engine'}
              {selectedHotspot === 'seat' && 'Italian Leather Saddle'}
              {selectedHotspot === 'grille' && 'Chrome Front Horn Cover'}
            </h4>
            <button
              onClick={() => setSelectedHotspot(null)}
              className="text-gray-400 hover:text-gray-600"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
          <p className="text-xs text-[#44474e] leading-relaxed">
            {selectedHotspot === 'engine' &&
              'High Performance Engine delivering 23.8 HP with optimized fuel efficiency and whisper-quiet idle.'}
            {selectedHotspot === 'seat' &&
              'Hand-crafted genuine Italian leather with ergonomic padding for superior touring comfort.'}
            {selectedHotspot === 'grille' &&
              'Iconic polished chrome front tie grille embodying 75+ years of Italian heritage styling.'}
          </p>
        </div>
      )}
    </div>
  );
};
