import { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Compass,
  Expand,
  Pause,
  Play,
  RotateCcw,
  ScanLine,
} from 'lucide-react';
import { PLANT_3D_NODES, type Plant3DNodeInfo } from '../data/projectData';

interface PlantVisualization3DProps {
  focusedNodeId: string | null;
  onJumpToModule: (moduleId: string) => void;
  embedded?: boolean;
}

interface ProjectedLabel {
  id: string;
  x: number;
  y: number;
  visible: boolean;
}

export function PlantVisualization3D({
  focusedNodeId,
  onJumpToModule,
  embedded = false,
}: PlantVisualization3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<string>('wash-vessels');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [exploded, setExploded] = useState(false);
  const [scanMode, setScanMode] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [webglError, setWebglError] = useState(false);
  const [labels, setLabels] = useState<ProjectedLabel[]>([]);

  // Refs for reading fresh state inside animation loop
  const explodedRef = useRef(exploded);
  const scanModeRef = useRef(scanMode);
  const autoRotateRef = useRef(autoRotate);
  const selectedIdRef = useRef(selectedId);
  const hoveredIdRef = useRef(hoveredId);
  const resetTriggerRef = useRef(0);
  const focusRequestRef = useRef<string | null>(null);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);
  useEffect(() => {
    scanModeRef.current = scanMode;
  }, [scanMode]);
  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);
  useEffect(() => {
    selectedIdRef.current = selectedId;
  }, [selectedId]);
  useEffect(() => {
    hoveredIdRef.current = hoveredId;
  }, [hoveredId]);

  useEffect(() => {
    if (focusedNodeId) {
      setSelectedId(focusedNodeId);
      focusRequestRef.current = focusedNodeId;
    }
  }, [focusedNodeId]);

  const activeNode: Plant3DNodeInfo =
    PLANT_3D_NODES.find((n) => n.id === (hoveredId || selectedId)) ?? PLANT_3D_NODES[0];

  const handleReset = useCallback(() => {
    resetTriggerRef.current += 1;
    setExploded(false);
    setScanMode(false);
    setAutoRotate(true);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 560;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setClearColor(0x060a10, 1);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060a10, 0.017);

    const defaultCamPos = new THREE.Vector3(24, 15.5, 25);
    const defaultTarget = new THREE.Vector3(0, 2.2, 0);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.5, 180);
    camera.position.copy(defaultCamPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 12;
    controls.maxDistance = 48;
    controls.maxPolarAngle = Math.PI * 0.475;
    controls.minPolarAngle = 0.22;
    controls.target.copy(defaultTarget);
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.55;

    // Lighting rig — cool metallic blue-hour industrial lighting
    const hemi = new THREE.HemisphereLight(0x88b9dc, 0x0b121b, 0.72);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xd9e8f5, 2.1);
    keyLight.position.set(18, 28, 16);
    scene.add(keyLight);

    const rimCyan = new THREE.DirectionalLight(0x00c8ff, 1.5);
    rimCyan.position.set(-22, 12, -16);
    scene.add(rimCyan);

    const fillBlue = new THREE.PointLight(0x104c78, 2.6, 55);
    fillBlue.position.set(0, 6, 12);
    scene.add(fillBlue);

    // Base coordinate grid & industrial datum plate
    const gridPrimary = new THREE.GridHelper(60, 30, 0x1c3a52, 0x0e1d2b);
    gridPrimary.position.y = -0.02;
    scene.add(gridPrimary);

    const slabGeo = new THREE.BoxGeometry(30, 0.25, 20);
    const slabMat = new THREE.MeshStandardMaterial({
      color: 0x0c131c,
      metalness: 0.35,
      roughness: 0.78,
      transparent: true,
      opacity: 0.88,
    });
    const baseSlab = new THREE.Mesh(slabGeo, slabMat);
    baseSlab.position.y = -0.14;
    scene.add(baseSlab);

    // Subtle perimeter coordinate ring
    const ringGeo = new THREE.RingGeometry(19.6, 19.72, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00c8ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.22,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.01;
    scene.add(ring);

    // Shared materials (we track wireable materials for scan/wireframe toggle)
    const wireToggleMats: THREE.MeshStandardMaterial[] = [];

    const makeMetalMat = (color: number, metalness = 0.78, roughness = 0.32, emissive = 0x000000) => {
      const m = new THREE.MeshStandardMaterial({
        color,
        metalness,
        roughness,
        emissive,
        emissiveIntensity: 0.0,
      });
      wireToggleMats.push(m);
      return m;
    };

    const unitGroups: Record<
      string,
      {
        group: THREE.Group;
        basePos: THREE.Vector3;
        explodeOffset: THREE.Vector3;
        anchor: THREE.Vector3;
        accentMats: THREE.MeshStandardMaterial[];
      }
    > = {};

    const pickables: THREE.Object3D[] = [];

    const registerUnit = (
      id: string,
      group: THREE.Group,
      basePos: THREE.Vector3,
      explodeOffset: THREE.Vector3,
      anchor: THREE.Vector3,
      accentMats: THREE.MeshStandardMaterial[]
    ) => {
      group.position.copy(basePos);
      group.userData.unitId = id;
      group.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          child.userData.unitId = id;
          pickables.push(child);
        }
      });
      scene.add(group);
      unitGroups[id] = { group, basePos, explodeOffset, anchor, accentMats };
    };

    // Helper: create vertical vessel with domed caps and flanged rings
    const createVessel = (radius: number, height: number, mat: THREE.Material, flangeMat: THREE.Material) => {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, 28), mat);
      body.position.y = height / 2 + 1.2;
      g.add(body);

      const topCap = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2),
        mat
      );
      topCap.position.y = height + 1.2;
      g.add(topCap);

      const botCap = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 24, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
        mat
      );
      botCap.position.y = 1.2;
      g.add(botCap);

      const skirt = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.88, radius * 0.96, 1.2, 20),
        flangeMat
      );
      skirt.position.y = 0.6;
      g.add(skirt);

      // Horizontal structural rings
      const rings = Math.max(2, Math.floor(height / 2.2));
      for (let i = 1; i < rings; i++) {
        const torus = new THREE.Mesh(
          new THREE.TorusGeometry(radius + 0.06, 0.06, 8, 28),
          flangeMat
        );
        torus.rotation.x = Math.PI / 2;
        torus.position.y = 1.2 + (height / rings) * i;
        g.add(torus);
      }

      return g;
    };

    // ============================================
    // UNIT 01 — Wash Vessels & LPG / Polymer Recovery
    // ============================================
    const u1 = new THREE.Group();
    const u1Steel = makeMetalMat(0x9fb0bf, 0.82, 0.28, 0x00c8ff);
    const u1Dark = makeMetalMat(0x283544, 0.65, 0.45, 0x0077a8);

    const wvA = createVessel(0.95, 5.2, u1Steel, u1Dark);
    wvA.position.set(-1.7, 0, -0.8);
    u1.add(wvA);

    const wvB = createVessel(0.95, 5.2, u1Steel, u1Dark);
    wvB.position.set(0.7, 0, -0.8);
    u1.add(wvB);

    const recoveryCol = createVessel(1.15, 8.6, u1Steel, u1Dark);
    recoveryCol.position.set(-0.5, 0, 1.9);
    u1.add(recoveryCol);

    // Subtle aviation/status beacon on recovery column
    const beaconGeo = new THREE.SphereGeometry(0.16, 12, 12);
    const beaconMat = new THREE.MeshBasicMaterial({ color: 0x00c8ff });
    const beacon = new THREE.Mesh(beaconGeo, beaconMat);
    beacon.position.set(-0.5, 11.2, 1.9);
    u1.add(beacon);

    // Structural platform deck around vessels
    const deck = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.16, 5.6), u1Dark);
    deck.position.set(-0.5, 3.6, 0.5);
    u1.add(deck);

    // Corner truss legs
    for (const lx of [-3.1, 2.1]) {
      for (const lz of [-2.1, 3.1]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.6, 0.2), u1Dark);
        leg.position.set(lx, 1.8, lz);
        u1.add(leg);
      }
    }

    registerUnit(
      'wash-vessels',
      u1,
      new THREE.Vector3(-6.2, 0, -1.2),
      new THREE.Vector3(-3.8, 1.8, -1.2),
      new THREE.Vector3(-0.5, 11.8, 0.5),
      [u1Steel, u1Dark]
    );

    // ============================================
    // UNIT 02 — Cooling Water Network (Plant 1 & 2)
    // ============================================
    const u2 = new THREE.Group();
    const u2Body = makeMetalMat(0x6f8599, 0.55, 0.42, 0x00a8e8);
    const u2Trim = makeMetalMat(0x213244, 0.72, 0.36, 0x0088c2);

    // Cooling Tower Block
    const ctBlock = new THREE.Mesh(new THREE.BoxGeometry(6.8, 4.1, 4.4), u2Body);
    ctBlock.position.set(0, 2.05, 0);
    u2.add(ctBlock);

    // Horizontal cooling louver ribs
    for (let y = 0.6; y <= 3.6; y += 0.6) {
      const louver = new THREE.Mesh(new THREE.BoxGeometry(6.95, 0.12, 4.55), u2Trim);
      louver.position.set(0, y, 0);
      u2.add(louver);
    }

    // Two top fan shrouds + rotating fan blades
    const fans: THREE.Group[] = [];
    for (const fx of [-1.75, 1.75]) {
      const shroudMat = u2Trim.clone();
      shroudMat.side = THREE.DoubleSide;
      wireToggleMats.push(shroudMat);
      const shroud = new THREE.Mesh(
        new THREE.CylinderGeometry(1.15, 1.38, 1.1, 24, 1, true),
        shroudMat
      );
      shroud.position.set(fx, 4.65, 0);
      u2.add(shroud);

      const fanGroup = new THREE.Group();
      fanGroup.position.set(fx, 4.45, 0);
      for (let b = 0; b < 4; b++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 1.95), u2Body);
        blade.rotation.y = (b * Math.PI) / 4;
        fanGroup.add(blade);
      }
      u2.add(fanGroup);
      fans.push(fanGroup);
    }

    // Elevated pipe rack portal bents leading left
    for (const rx of [-5.2, -7.8, -10.4]) {
      const colA = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.2, 0.18), u2Trim);
      colA.position.set(rx, 1.6, -1.1);
      u2.add(colA);
      const colB = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.2, 0.18), u2Trim);
      colB.position.set(rx, 1.6, 1.1);
      u2.add(colB);
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 2.6), u2Trim);
      beam.position.set(rx, 3.2, 0);
      u2.add(beam);
    }

    registerUnit(
      'cooling-network',
      u2,
      new THREE.Vector3(7.4, 0, -2.2),
      new THREE.Vector3(3.4, 2.0, -2.0),
      new THREE.Vector3(0, 6.2, 0),
      [u2Body, u2Trim]
    );

    // ============================================
    // UNIT 03 — Underground Cooling Water Inlet & Outlet
    // ============================================
    const u3 = new THREE.Group();
    const u3Frame = makeMetalMat(0x2d4357, 0.65, 0.45, 0x0ea5e9);
    const u3PipeIn = new THREE.MeshStandardMaterial({
      color: 0x00c8ff,
      metalness: 0.4,
      roughness: 0.25,
      emissive: 0x00c8ff,
      emissiveIntensity: 0.55,
    });
    const u3PipeOut = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      metalness: 0.45,
      roughness: 0.3,
      emissive: 0x2563eb,
      emissiveIntensity: 0.45,
    });

    // Excavated glass trench rim sitting just on ground
    const trenchMat = new THREE.MeshStandardMaterial({
      color: 0x081624,
      transparent: true,
      opacity: 0.65,
      roughness: 0.2,
      metalness: 0.6,
    });
    const trenchFloor = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.14, 3.6), trenchMat);
    trenchFloor.position.set(0, -1.65, 0);
    u3.add(trenchFloor);

    // Translucent cyan perimeter cutout box
    const cutoutEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(10.2, 1.75, 3.6));
    const cutoutLine = new THREE.LineSegments(
      cutoutEdges,
      new THREE.LineBasicMaterial({ color: 0x00c8ff, transparent: true, opacity: 0.5 })
    );
    cutoutLine.position.set(0, -0.82, 0);
    u3.add(cutoutLine);

    // Separate inlet pipe (cyan)
    const inPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 9.6, 18), u3PipeIn);
    inPipe.rotation.z = Math.PI / 2;
    inPipe.position.set(0, -0.75, -0.85);
    u3.add(inPipe);

    // Separate outlet pipe (steel blue)
    const outPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 9.6, 18), u3PipeOut);
    outPipe.rotation.z = Math.PI / 2;
    outPipe.position.set(0, -1.05, 0.85);
    u3.add(outPipe);

    // Concrete thrust saddles
    for (const sx of [-3.6, 0, 3.6]) {
      const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.6, 2.8), u3Frame);
      saddle.position.set(sx, -1.35, 0);
      u3.add(saddle);
    }

    // Above-ground feed preparation condenser skid
    const condenser = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.6, 2.4), u3Frame);
    condenser.position.set(-2.6, 0.85, 0);
    u3.add(condenser);

    registerUnit(
      'underground-lines',
      u3,
      new THREE.Vector3(0.4, 0, 5.4),
      new THREE.Vector3(0, -1.8, 3.6),
      new THREE.Vector3(0, 2.5, 0),
      [u3Frame]
    );

    // ============================================
    // UNIT 04 — Laser Scanning & 3D Modelling Zone
    // ============================================
    const u4 = new THREE.Group();
    const u4WireMat = makeMetalMat(0x5288a8, 0.5, 0.4, 0x00c8ff);

    // Stylized translucent structure being scanned
    const scanTowerGeo = new THREE.BoxGeometry(2.6, 6.4, 2.6);
    const scanTowerEdges = new THREE.EdgesGeometry(scanTowerGeo);
    const scanTowerWire = new THREE.LineSegments(
      scanTowerEdges,
      new THREE.LineBasicMaterial({ color: 0x00c8ff, transparent: true, opacity: 0.72 })
    );
    scanTowerWire.position.set(0, 3.2, 0);
    u4.add(scanTowerWire);

    const ghostTower = new THREE.Mesh(
      scanTowerGeo,
      new THREE.MeshBasicMaterial({ color: 0x00c8ff, transparent: true, opacity: 0.08 })
    );
    ghostTower.position.set(0, 3.2, 0);
    u4.add(ghostTower);

    // Point cloud particles forming a scanned volume
    const cloudCount = 340;
    const cloudPositions = new Float32Array(cloudCount * 3);
    for (let i = 0; i < cloudCount; i++) {
      const layer = i / cloudCount;
      const angle = i * 2.39996;
      const radius = 1.65 + (Math.sin(i * 1.7) * 0.45);
      cloudPositions[i * 3] = Math.cos(angle) * radius;
      cloudPositions[i * 3 + 1] = layer * 6.8 + 0.3;
      cloudPositions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    const cloudGeo = new THREE.BufferGeometry();
    cloudGeo.setAttribute('position', new THREE.BufferAttribute(cloudPositions, 3));
    const cloudMat = new THREE.PointsMaterial({
      color: 0x67e8f9,
      size: 0.14,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const pointCloud = new THREE.Points(cloudGeo, cloudMat);
    u4.add(pointCloud);

    // Sweeping laser scan plane ring
    const scanRing = new THREE.Mesh(
      new THREE.RingGeometry(2.0, 2.18, 48),
      new THREE.MeshBasicMaterial({
        color: 0x00c8ff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.78,
      })
    );
    scanRing.rotation.x = -Math.PI / 2;
    scanRing.position.y = 2.0;
    u4.add(scanRing);

    // Small base plinth so raycasting hits easily
    const u4Base = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.25, 3.2), u4WireMat);
    u4Base.position.y = 0.12;
    u4.add(u4Base);

    registerUnit(
      'lidar-zone',
      u4,
      new THREE.Vector3(-0.2, 0, -5.6),
      new THREE.Vector3(0, 2.6, -3.5),
      new THREE.Vector3(0, 7.6, 0),
      [u4WireMat]
    );

    // ============================================
    // UNIT 05 — LPG Loading & Unloading Gantry Bay
    // ============================================
    const u5 = new THREE.Group();
    const u5Steel = makeMetalMat(0x8fa3b5, 0.78, 0.34, 0x3b82f6);
    const u5Dark = makeMetalMat(0x1f2f3f, 0.7, 0.42, 0x1d4ed8);

    // Overhead Gantry Canopy
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.28, 3.8), u5Dark);
    canopy.position.set(-0.4, 3.4, 0);
    u5.add(canopy);

    for (const gx of [-2.8, 2.0]) {
      for (const gz of [-1.6, 1.6]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.4, 0.18), u5Steel);
        post.position.set(gx, 1.7, gz);
        u5.add(post);
      }
    }

    // Cyan strip accent under canopy
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(5.0, 0.08, 0.12),
      new THREE.MeshBasicMaterial({ color: 0x00c8ff })
    );
    strip.position.set(-0.4, 3.24, 0);
    u5.add(strip);

    // Two horizontal LPG pressurized storage bullets beside gantry
    for (const bz of [-1.25, 1.25]) {
      const bullet = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.85, 3.2, 12, 24),
        u5Steel
      );
      bullet.rotation.z = Math.PI / 2;
      bullet.position.set(1.8, 1.65, bz + 3.8);
      u5.add(bullet);

      const pierA = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.9, 1.2), u5Dark);
      pierA.position.set(0.6, 0.45, bz + 3.8);
      u5.add(pierA);
      const pierB = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.9, 1.2), u5Dark);
      pierB.position.set(3.0, 0.45, bz + 3.8);
      u5.add(pierB);
    }

    registerUnit(
      'lpg-gantry',
      u5,
      new THREE.Vector3(8.0, 0, 3.6),
      new THREE.Vector3(3.6, 1.4, 2.6),
      new THREE.Vector3(0.4, 4.5, 1.0),
      [u5Steel, u5Dark]
    );

    // ============================================
    // INTERCONNECTING PIPELINES + FLOW PARTICLES
    // ============================================
    const curves = [
      // Cooling tower supply -> Process unit
      {
        curve: new THREE.CatmullRomCurve3([
          new THREE.Vector3(4.0, 3.35, -2.2),
          new THREE.Vector3(0.0, 3.35, -2.2),
          new THREE.Vector3(-4.0, 3.35, -1.8),
        ]),
        color: 0x00c8ff,
      },
      // Cooling tower return <- Process unit
      {
        curve: new THREE.CatmullRomCurve3([
          new THREE.Vector3(-4.0, 3.65, -0.8),
          new THREE.Vector3(0.2, 3.65, -1.0),
          new THREE.Vector3(4.0, 3.65, -1.2),
        ]),
        color: 0x60a5fa,
      },
      // Process unit -> Underground condenser
      {
        curve: new THREE.CatmullRomCurve3([
          new THREE.Vector3(-5.2, 2.2, 1.8),
          new THREE.Vector3(-4.2, 1.1, 4.4),
          new THREE.Vector3(-2.4, 1.1, 5.4),
        ]),
        color: 0x00c8ff,
      },
      // Process unit -> LPG Gantry header
      {
        curve: new THREE.CatmullRomCurve3([
          new THREE.Vector3(-4.5, 2.8, 0.2),
          new THREE.Vector3(1.5, 2.8, 2.6),
          new THREE.Vector3(5.6, 3.2, 3.6),
        ]),
        color: 0x93c5fd,
      },
    ];

    interface FlowParticle {
      mesh: THREE.Mesh;
      curve: THREE.CatmullRomCurve3;
      t: number;
      speed: number;
    }
    const flowParticles: FlowParticle[] = [];
    const particleGeo = new THREE.SphereGeometry(0.11, 10, 10);

    curves.forEach(({ curve, color }) => {
      const tubeGeo = new THREE.TubeGeometry(curve, 36, 0.08, 10, false);
      const tubeMat = new THREE.MeshStandardMaterial({
        color,
        metalness: 0.6,
        roughness: 0.3,
        emissive: color,
        emissiveIntensity: 0.25,
        transparent: true,
        opacity: 0.72,
      });
      scene.add(new THREE.Mesh(tubeGeo, tubeMat));

      const pMat = new THREE.MeshBasicMaterial({ color: 0xe0f7ff });
      for (let i = 0; i < 4; i++) {
        const mesh = new THREE.Mesh(particleGeo, pMat);
        scene.add(mesh);
        flowParticles.push({
          mesh,
          curve,
          t: i / 4,
          speed: 0.14 + (i % 2) * 0.03,
        });
      }
    });

    // Raycaster for pointer hover & click
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-99, -99);

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pickables, false);
      const hitUnit = hits[0]?.object?.userData?.unitId ?? null;
      setHoveredId(hitUnit);
      renderer.domElement.style.cursor = hitUnit ? 'pointer' : 'grab';
    };

    const onPointerDown = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pickables, false);
      if (hits[0]?.object?.userData?.unitId) {
        setSelectedId(hits[0].object.userData.unitId);
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);

    // Resize observer
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    const onControlStart = () => {
      focusRequestRef.current = null;
    };
    controls.addEventListener('start', onControlStart);

    // Animation loop
    let raf = 0;
    let lastReset = 0;
    const clock = new THREE.Clock();
    const targetPosVec = new THREE.Vector3();
    const desiredCamPos = new THREE.Vector3();
    const projVec = new THREE.Vector3();
    let labelTick = 0;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      // Handle reset camera trigger
      if (resetTriggerRef.current !== lastReset) {
        lastReset = resetTriggerRef.current;
        focusRequestRef.current = null;
        controls.target.copy(defaultTarget);
        camera.position.copy(defaultCamPos);
      }

      // Smoothly move camera if focused from module button
      if (focusRequestRef.current && unitGroups[focusRequestRef.current]) {
        const u = unitGroups[focusRequestRef.current];
        const center = u.basePos.clone().add(new THREE.Vector3(0, 2.2, 0));
        desiredCamPos.copy(center).add(new THREE.Vector3(12, 8.5, 13));
        camera.position.lerp(desiredCamPos, 0.08);
        controls.target.lerp(center, 0.08);
        if (camera.position.distanceTo(desiredCamPos) < 0.6) {
          focusRequestRef.current = null;
        }
      }

      controls.autoRotate = autoRotateRef.current && !focusRequestRef.current;
      controls.update();

      // Update exploded view & emissive highlight per unit
      const isExploded = explodedRef.current;
      const isScan = scanModeRef.current;
      const activeId = hoveredIdRef.current || selectedIdRef.current;

      Object.entries(unitGroups).forEach(([id, u]) => {
        targetPosVec.copy(u.basePos);
        if (isExploded) {
          targetPosVec.add(u.explodeOffset);
        }
        u.group.position.lerp(targetPosVec, 0.08);

        const isHighlighted = id === activeId;
        const targetEmissive = isHighlighted ? 0.34 : isScan ? 0.16 : 0.04;
        u.accentMats.forEach((m) => {
          m.emissiveIntensity += (targetEmissive - m.emissiveIntensity) * 0.12;
        });
      });

      // Toggle wireframe mode smoothly
      wireToggleMats.forEach((m) => {
        m.wireframe = isScan;
      });

      // Rotate cooling tower fans
      fans.forEach((fan, idx) => {
        fan.rotation.y += dt * (idx === 0 ? 2.4 : -2.1);
      });

      // Sweep LiDAR scan ring + shimmer point cloud
      scanRing.position.y = 3.2 + Math.sin(elapsed * 1.4) * 2.9;
      pointCloud.rotation.y = elapsed * 0.18;
      beaconMat.color.setHex(Math.sin(elapsed * 3.2) > 0 ? 0x00c8ff : 0x0d5c78);

      // Animate flow particles along curves
      flowParticles.forEach((p) => {
        p.t = (p.t + dt * p.speed) % 1;
        p.curve.getPointAt(p.t, p.mesh.position);
      });

      renderer.render(scene, camera);

      // Project 2D anchor tags every 2 frames for silky performance
      labelTick++;
      if (labelTick % 2 === 0) {
        const w = container.clientWidth;
        const h = container.clientHeight;
        const nextLabels: ProjectedLabel[] = PLANT_3D_NODES.map((node) => {
          const u = unitGroups[node.id];
          if (!u) return { id: node.id, x: 0, y: 0, visible: false };
          projVec.copy(u.group.position).add(u.anchor);
          projVec.project(camera);
          const visible = projVec.z < 1 && projVec.x > -1.05 && projVec.x < 1.05 && projVec.y > -1.05 && projVec.y < 1.05;
          return {
            id: node.id,
            x: (projVec.x * 0.5 + 0.5) * w,
            y: (-projVec.y * 0.5 + 0.5) * h,
            visible,
          };
        });
        setLabels(nextLabels);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      id="visualization"
      className={`relative overflow-hidden ${
        embedded
          ? 'bg-transparent py-6 sm:py-8'
          : 'border-t border-[#C5CDD5]/10 bg-[#080B10] py-24 sm:py-32 lg:py-36'
      }`}
    >
      {!embedded && <div className="pointer-events-none absolute inset-0 blueprint-grid opacity-30" />}

      <div className={`relative z-10 mx-auto max-w-[1440px] ${embedded ? 'px-5 sm:px-8' : 'px-6 sm:px-10 lg:px-14'}`}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className={`grid grid-cols-1 items-end gap-6 border-b border-[#C5CDD5]/12 lg:grid-cols-12 ${
            embedded ? 'mb-6 pb-5' : 'mb-12 gap-8 pb-9'
          }`}
        >
          <div className="lg:col-span-8">
            <div className="mb-5 flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#00C8FF] uppercase">
              <span className="h-[1px] w-8 bg-[#00C8FF]" />
              <span>03 // Interactive Engineering Visualization</span>
            </div>
            <h2 className="font-display text-[clamp(2.25rem,4.9vw,4.4rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-[#F4F7FA]">
              Beyond Drawings.
              <span className="mt-1 block text-metallic">
                Into Dimensional Reality.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4">
            <div className="border-l border-[#00C8FF]/45 pl-5">
              <div className="font-mono text-[10px] tracking-[0.2em] text-[#00C8FF] uppercase">
                Conceptual 3D Visualization
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#8995A3] sm:text-sm">
                This interactive WebGL environment is a stylized conceptual model representing the
                five engineering study categories — not an as-built model of Kothari Petrochemical
                Plant.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Interactive 3D Stage */}
        <div className="relative overflow-hidden border border-[#C5CDD5]/15 bg-[#060A10] reticle-corners">
          {/* Top Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C5CDD5]/12 bg-[#0A1018]/90 px-4 py-3 backdrop-blur-md sm:px-6">
            <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-[#C5CDD5]">
              <Compass className="h-3.5 w-3.5 text-[#00C8FF]" />
              <span className="uppercase">Drag to Orbit · Scroll to Zoom · Click Unit</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setExploded((v) => !v)}
                className={`inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase transition-all ${
                  exploded
                    ? 'border-[#00C8FF] bg-[#00C8FF] text-[#080B10]'
                    : 'border-[#C5CDD5]/20 bg-[#101720]/70 text-[#C5CDD5] hover:border-[#00C8FF]/60 hover:text-[#F4F7FA]'
                }`}
              >
                <Expand className="h-3 w-3" />
                <span>Exploded</span>
              </button>

              <button
                type="button"
                onClick={() => setScanMode((v) => !v)}
                className={`inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase transition-all ${
                  scanMode
                    ? 'border-[#00C8FF] bg-[#00C8FF] text-[#080B10]'
                    : 'border-[#C5CDD5]/20 bg-[#101720]/70 text-[#C5CDD5] hover:border-[#00C8FF]/60 hover:text-[#F4F7FA]'
                }`}
              >
                <ScanLine className="h-3 w-3" />
                <span>Wireframe</span>
              </button>

              <button
                type="button"
                onClick={() => setAutoRotate((v) => !v)}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#C5CDD5]/20 bg-[#101720]/70 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#C5CDD5] uppercase transition-all hover:border-[#00C8FF]/60 hover:text-[#F4F7FA]"
                aria-label={autoRotate ? 'Pause auto rotation' : 'Resume auto rotation'}
              >
                {autoRotate ? <Pause className="h-3 w-3 text-[#00C8FF]" /> : <Play className="h-3 w-3 text-[#00C8FF]" />}
                <span>{autoRotate ? 'Auto' : 'Paused'}</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#C5CDD5]/20 bg-[#101720]/70 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#C5CDD5] uppercase transition-all hover:border-[#00C8FF]/60 hover:text-[#F4F7FA]"
                aria-label="Reset 3D view"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Canvas + Overlay HUD Grid */}
          <div className="relative grid grid-cols-1 lg:grid-cols-12">
            {/* WebGL Canvas Area */}
            <div className="relative h-[460px] w-full sm:h-[540px] lg:col-span-9 lg:h-[600px]">
              {webglError ? (
                <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                  <p className="font-mono text-xs tracking-[0.2em] text-[#00C8FF] uppercase">
                    WebGL Unavailable
                  </p>
                  <p className="mt-2 max-w-md text-sm text-[#8995A3]">
                    Your device or browser disabled WebGL rendering. You can still inspect all five
                    engineering disciplines in the scope section above.
                  </p>
                </div>
              ) : (
                <>
                  <div ref={containerRef} className="h-full w-full" />

                  {/* Projected 3D Labels */}
                  <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    {labels.map((lbl) => {
                      if (!lbl.visible) return null;
                      const info = PLANT_3D_NODES.find((n) => n.id === lbl.id);
                      if (!info) return null;
                      const isActive = info.id === (hoveredId || selectedId);
                      return (
                        <button
                          key={lbl.id}
                          type="button"
                          onClick={() => setSelectedId(lbl.id)}
                          style={{
                            transform: `translate(${lbl.x}px, ${lbl.y}px) translate(-50%, -100%)`,
                          }}
                          className={`pointer-events-auto absolute left-0 top-0 inline-flex cursor-pointer items-center gap-1.5 border px-2 py-1 font-mono text-[9px] tracking-[0.14em] uppercase transition-colors duration-200 ${
                            isActive
                              ? 'z-20 border-[#00C8FF] bg-[#080B10]/95 text-[#00C8FF] shadow-[0_0_16px_rgba(0,200,255,0.3)]'
                              : 'z-10 border-[#C5CDD5]/25 bg-[#080B10]/75 text-[#C5CDD5]/85 backdrop-blur-sm hover:border-[#00C8FF]/70 hover:text-[#F4F7FA]'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isActive ? 'bg-[#00C8FF]' : 'bg-[#8995A3]'
                            }`}
                          />
                          <span className="whitespace-nowrap">{info.code}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Subtle Bottom-Left Legend */}
                  <div className="pointer-events-none absolute bottom-4 left-4 hidden items-center gap-5 border border-[#C5CDD5]/15 bg-[#080B10]/80 px-3.5 py-2 font-mono text-[9px] tracking-[0.16em] text-[#8995A3] backdrop-blur-md sm:flex">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#00C8FF]" /> CW Inlet / Scan
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#3B82F6]" /> CW Return / Transfer
                    </span>
                    <span className="text-[#C5CDD5]/70">CONCEPTUAL MODEL</span>
                  </div>
                </>
              )}
            </div>

            {/* Right Inspector HUD */}
            <aside className="flex flex-col justify-between border-t border-[#C5CDD5]/12 bg-[#0A1018]/95 p-6 lg:col-span-3 lg:border-l lg:border-t-0">
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#8995A3] uppercase">
                  <span>Selected Unit</span>
                  <span className="text-[#00C8FF]">{activeNode.code}</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold leading-tight text-[#F4F7FA]">
                  {activeNode.label}
                </h3>
                <div className="mt-1.5 font-mono text-[10px] tracking-[0.16em] text-[#00C8FF] uppercase">
                  {activeNode.subtitle}
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#C5CDD5]/85 sm:text-sm">
                  {activeNode.description}
                </p>

                <button
                  type="button"
                  onClick={() => onJumpToModule(activeNode.moduleId)}
                  className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-[#00C8FF]/55 bg-[#00C8FF]/10 px-4 py-2.5 font-mono text-[10px] tracking-[0.18em] text-[#00C8FF] uppercase transition-all hover:bg-[#00C8FF] hover:text-[#080B10]"
                >
                  <span>Open Module {activeNode.moduleNumber}</span>
                  <ArrowDownRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Unit Selector List */}
              <div className="mt-8 border-t border-[#C5CDD5]/10 pt-5">
                <div className="mb-3 font-mono text-[9px] tracking-[0.22em] text-[#8995A3] uppercase">
                  Subsystem Index
                </div>
                <div className="space-y-1.5">
                  {PLANT_3D_NODES.map((node) => {
                    const isSel = node.id === selectedId;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(node.id);
                          focusRequestRef.current = node.id;
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between border px-3 py-2 text-left transition-all ${
                          isSel
                            ? 'border-[#00C8FF]/60 bg-[#102B40]/50 text-[#F4F7FA]'
                            : 'border-transparent text-[#8995A3] hover:border-[#C5CDD5]/15 hover:bg-[#101720]/50 hover:text-[#C5CDD5]'
                        }`}
                      >
                        <span className="truncate font-mono text-[10px] tracking-[0.12em] uppercase">
                          {node.moduleNumber} · {node.label}
                        </span>
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            isSel ? 'bg-[#00C8FF]' : 'bg-[#C5CDD5]/25'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
