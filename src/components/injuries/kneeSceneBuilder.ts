import * as THREE from "three";
import type { KneeStructureId } from "@/data/knee-anatomy";

export interface StructureVisualState {
  id: KneeStructureId;
  meshes: THREE.Mesh[];
  material: THREE.MeshStandardMaterial;
  baseColor: THREE.Color;
  baseOpacity: number;
  baseTransparent: boolean;
  baseRoughness: number;
}

export interface KneeAssemblyHandle {
  root: THREE.Group;
  structures: Record<KneeStructureId, StructureVisualState>;
  pickableMeshes: THREE.Mesh[];
  dispose: () => void;
}

const HIGHLIGHT_COLOR = new THREE.Color(0xf59e0b);
const HIGHLIGHT_EMISSIVE = new THREE.Color(0xef4444);
const HOVER_EMISSIVE = new THREE.Color(0x38bdf8);
const BLACK = new THREE.Color(0x000000);

function tagMesh(
  mesh: THREE.Mesh,
  id: KneeStructureId,
  bucket: THREE.Mesh[],
  pickables: THREE.Mesh[]
): THREE.Mesh {
  mesh.userData.structureId = id;
  bucket.push(mesh);
  pickables.push(mesh);
  return mesh;
}

function createMaterial(
  hex: number,
  roughness: number,
  metalness = 0.04,
  opacity = 1
): THREE.MeshStandardMaterial {
  const transparent = opacity < 0.99;
  return new THREE.MeshStandardMaterial({
    color: hex,
    roughness,
    metalness,
    transparent,
    opacity,
    side: THREE.FrontSide,
  });
}

function createTubeMesh(
  points: [number, number, number][],
  radius: number,
  material: THREE.Material,
  tubularSegments = 32,
  radialSegments = 14
): THREE.Mesh {
  const curve = new THREE.CatmullRomCurve3(
    points.map(([x, y, z]) => new THREE.Vector3(x, y, z))
  );
  const geom = new THREE.TubeGeometry(
    curve,
    tubularSegments,
    radius,
    radialSegments,
    false
  );
  return new THREE.Mesh(geom, material);
}

function createPatellaGeometry(): THREE.BufferGeometry {
  const geom = new THREE.SphereGeometry(0.42, 32, 24);
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Taper inferior apex and slightly widen superior base like a real patella
    const t = THREE.MathUtils.clamp((y + 0.42) / 0.84, 0, 1);
    const widthScale = 0.54 + 0.56 * Math.sin(t * Math.PI * 0.72 + 0.22);
    x *= widthScale;
    y *= 1.06;

    // Flatten anteroposteriorly with gentle posterior ridge
    if (z < 0) {
      z *= 0.44;
      z -= (1 - Math.min(Math.abs(x) / 0.34, 1)) * 0.045;
    } else {
      z *= 0.5;
    }

    pos.setXYZ(i, x, y, z);
  }
  geom.computeVertexNormals();
  return geom;
}

function createMeniscusArc(
  centerX: number,
  radiusX: number,
  radiusZ: number,
  startAngle: number,
  endAngle: number,
  tubeRadius: number,
  material: THREE.Material
): THREE.Mesh[] {
  const pts: [number, number, number][] = [];
  const steps = 10;
  for (let i = 0; i <= steps; i += 1) {
    const a = THREE.MathUtils.lerp(startAngle, endAngle, i / steps);
    pts.push([
      centerX + Math.cos(a) * radiusX,
      -0.11,
      -0.04 + Math.sin(a) * radiusZ,
    ]);
  }
  const arc = createTubeMesh(pts, tubeRadius, material, 40, 14);
  arc.scale.set(1, 0.58, 1);

  const capGeom = new THREE.SphereGeometry(tubeRadius * 0.94, 14, 12);
  const startCap = new THREE.Mesh(capGeom, material);
  startCap.position.set(pts[0][0], pts[0][1], pts[0][2]);
  startCap.scale.set(1, 0.58, 1);

  const endPt = pts[pts.length - 1];
  const endCap = new THREE.Mesh(capGeom.clone(), material);
  endCap.position.set(endPt[0], endPt[1], endPt[2]);
  endCap.scale.set(1, 0.58, 1);

  return [arc, startCap, endCap];
}

export function buildKneeAssembly(): KneeAssemblyHandle {
  const root = new THREE.Group();
  const pickableMeshes: THREE.Mesh[] = [];
  const disposables: Array<{ dispose: () => void }> = [];

  const registerStructure = (
    id: KneeStructureId,
    material: THREE.MeshStandardMaterial
  ): StructureVisualState => {
    disposables.push(material);
    return {
      id,
      meshes: [],
      material,
      baseColor: material.color.clone(),
      baseOpacity: material.opacity,
      baseTransparent: material.transparent,
      baseRoughness: material.roughness,
    };
  };

  // Materials tuned for crisp clinical contrast against #0F172A slate
  const femurState = registerStructure("femur", createMaterial(0xede3d2, 0.46));
  const tibiaState = registerStructure("tibia", createMaterial(0xe5dac8, 0.48));
  const fibulaState = registerStructure("fibula", createMaterial(0xdcd1be, 0.52));
  const patellaState = registerStructure("patella", createMaterial(0xf5ede0, 0.42));
  const tendonState = registerStructure(
    "patellar-tendon",
    createMaterial(0xcbd5e1, 0.34, 0.06, 0.68)
  );
  const aclState = registerStructure("acl", createMaterial(0x2dd4bf, 0.34, 0.06));
  const pclState = registerStructure("pcl", createMaterial(0x60a5fa, 0.36, 0.06));
  const collateralsState = registerStructure(
    "collaterals",
    createMaterial(0x818cf8, 0.38, 0.05)
  );
  const meniscusState = registerStructure(
    "meniscus",
    createMaterial(0x38bdf8, 0.24, 0.05, 0.88)
  );

  const add = (mesh: THREE.Mesh, state: StructureVisualState) => {
    disposables.push(mesh.geometry);
    tagMesh(mesh, state.id, state.meshes, pickableMeshes);
    root.add(mesh);
    return mesh;
  };

  // 1. FEMUR (Thigh Bone) — shaft flare + medial & lateral condyles + trochlear bridge
  const femurProfile = [
    new THREE.Vector2(0.0, 2.82),
    new THREE.Vector2(0.39, 2.82),
    new THREE.Vector2(0.37, 2.18),
    new THREE.Vector2(0.41, 1.56),
    new THREE.Vector2(0.54, 1.15),
    new THREE.Vector2(0.71, 0.88),
    new THREE.Vector2(0.62, 0.72),
    new THREE.Vector2(0.0, 0.72),
  ];
  const femurShaft = new THREE.Mesh(
    new THREE.LatheGeometry(femurProfile, 36),
    femurState.material
  );
  femurShaft.scale.set(1.04, 1, 0.86);
  add(femurShaft, femurState);

  const medialCondyle = new THREE.Mesh(
    new THREE.SphereGeometry(0.44, 32, 24),
    femurState.material
  );
  medialCondyle.position.set(-0.43, 0.45, -0.06);
  medialCondyle.scale.set(0.88, 1.04, 1.32);
  add(medialCondyle, femurState);

  const lateralCondyle = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 32, 24),
    femurState.material
  );
  lateralCondyle.position.set(0.43, 0.48, -0.04);
  lateralCondyle.scale.set(0.86, 1.02, 1.28);
  add(lateralCondyle, femurState);

  const trochlearBridge = new THREE.Mesh(
    new THREE.SphereGeometry(0.44, 28, 20),
    femurState.material
  );
  trochlearBridge.position.set(0, 0.78, 0.16);
  trochlearBridge.scale.set(1.16, 0.74, 0.72);
  add(trochlearBridge, femurState);

  const medialEpicondyle = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 18, 14),
    femurState.material
  );
  medialEpicondyle.position.set(-0.62, 0.7, -0.05);
  medialEpicondyle.scale.set(0.82, 0.92, 0.88);
  add(medialEpicondyle, femurState);

  const lateralEpicondyle = new THREE.Mesh(
    new THREE.SphereGeometry(0.19, 18, 14),
    femurState.material
  );
  lateralEpicondyle.position.set(0.61, 0.7, -0.06);
  lateralEpicondyle.scale.set(0.82, 0.92, 0.88);
  add(lateralEpicondyle, femurState);

  // 2. TIBIA (Shin Bone) — flared oval plateau + eminence + tibial tuberosity
  const tibiaProfile = [
    new THREE.Vector2(0.0, -2.84),
    new THREE.Vector2(0.34, -2.84),
    new THREE.Vector2(0.36, -2.1),
    new THREE.Vector2(0.41, -1.35),
    new THREE.Vector2(0.56, -0.82),
    new THREE.Vector2(0.79, -0.44),
    new THREE.Vector2(0.84, -0.32),
    new THREE.Vector2(0.74, -0.23),
    new THREE.Vector2(0.0, -0.22),
  ];
  const tibiaBody = new THREE.Mesh(
    new THREE.LatheGeometry(tibiaProfile, 38),
    tibiaState.material
  );
  tibiaBody.scale.set(1.06, 1, 0.82);
  add(tibiaBody, tibiaState);

  const eminence = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 20, 14),
    tibiaState.material
  );
  eminence.position.set(0, -0.21, -0.04);
  eminence.scale.set(1.15, 0.42, 1.45);
  add(eminence, tibiaState);

  const tibialTuberosity = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 20, 16),
    tibiaState.material
  );
  tibialTuberosity.position.set(0, -0.82, 0.43);
  tibialTuberosity.scale.set(0.96, 1.32, 0.74);
  add(tibialTuberosity, tibiaState);

  // 3. FIBULA (Posterolateral Outer Bone)
  const fibulaProfile = [
    new THREE.Vector2(0.0, -2.84),
    new THREE.Vector2(0.13, -2.84),
    new THREE.Vector2(0.14, -1.65),
    new THREE.Vector2(0.16, -0.94),
    new THREE.Vector2(0.24, -0.66),
    new THREE.Vector2(0.22, -0.52),
    new THREE.Vector2(0.12, -0.44),
    new THREE.Vector2(0.0, -0.43),
  ];
  const fibulaMesh = new THREE.Mesh(
    new THREE.LatheGeometry(fibulaProfile, 26),
    fibulaState.material
  );
  fibulaMesh.position.set(0.86, 0, -0.26);
  add(fibulaMesh, fibulaState);

  // 4. MEDIAL & LATERAL MENISCUS PADS (C-shaped cartilage wedges on tibial plateau)
  const medialMeniscus = createMeniscusArc(
    -0.44,
    0.39,
    0.44,
    Math.PI * 0.28,
    Math.PI * 1.72,
    0.11,
    meniscusState.material
  );
  for (const m of medialMeniscus) add(m, meniscusState);

  const lateralMeniscus = createMeniscusArc(
    0.43,
    0.35,
    0.4,
    -Math.PI * 0.78,
    Math.PI * 0.78,
    0.105,
    meniscusState.material
  );
  for (const m of lateralMeniscus) add(m, meniscusState);

  // 5. ACL (Anterior Cruciate Ligament) — anterior-medial tibia -> lateral femoral condyle
  const aclBundleAM = createTubeMesh(
    [
      [-0.08, -0.22, 0.25],
      [0.01, 0.02, 0.08],
      [0.12, 0.26, -0.08],
      [0.23, 0.48, -0.22],
    ],
    0.072,
    aclState.material
  );
  add(aclBundleAM, aclState);

  const aclBundlePL = createTubeMesh(
    [
      [-0.02, -0.22, 0.19],
      [0.08, 0.0, 0.02],
      [0.18, 0.22, -0.14],
      [0.26, 0.42, -0.26],
    ],
    0.06,
    aclState.material
  );
  add(aclBundlePL, aclState);

  // 6. PCL (Posterior Cruciate Ligament) — posterior tibia -> medial femoral condyle
  const pclMain = createTubeMesh(
    [
      [0.06, -0.28, -0.44],
      [-0.02, -0.02, -0.28],
      [-0.12, 0.24, -0.1],
      [-0.22, 0.46, 0.04],
    ],
    0.09,
    pclState.material
  );
  add(pclMain, pclState);

  const pclSecondary = createTubeMesh(
    [
      [0.11, -0.26, -0.39],
      [0.03, -0.01, -0.22],
      [-0.08, 0.22, -0.04],
      [-0.18, 0.42, 0.08],
    ],
    0.056,
    pclState.material
  );
  add(pclSecondary, pclState);

  // 7. MCL (broad medial ribbon) & LCL (cord-like lateral ligament to fibular head)
  const mclZOffsets = [-0.11, -0.02, 0.07];
  for (const zOff of mclZOffsets) {
    const band = createTubeMesh(
      [
        [-0.68, 0.7, zOff - 0.03],
        [-0.88, 0.16, zOff - 0.02],
        [-0.86, -0.26, zOff],
        [-0.6, -0.78, zOff + 0.03],
        [-0.43, -1.24, zOff + 0.04],
      ],
      0.056,
      collateralsState.material
    );
    band.scale.set(0.92, 1, 1);
    add(band, collateralsState);
  }

  const lclCord = createTubeMesh(
    [
      [0.67, 0.7, -0.08],
      [0.84, 0.24, -0.14],
      [0.89, -0.16, -0.2],
      [0.87, -0.52, -0.25],
    ],
    0.076,
    collateralsState.material
  );
  add(lclCord, collateralsState);

  // 8. PATELLA (Kneecap)
  const patellaMesh = new THREE.Mesh(
    createPatellaGeometry(),
    patellaState.material
  );
  patellaMesh.position.set(0, 0.58, 0.85);
  add(patellaMesh, patellaState);

  // 9. QUADRICEPS & PATELLAR TENDON
  const quadXOffsets = [-0.14, 0, 0.14];
  for (const xOff of quadXOffsets) {
    const quadBand = createTubeMesh(
      [
        [xOff * 1.15, 2.08, 0.39],
        [xOff * 1.05, 1.48, 0.62],
        [xOff * 0.92, 1.04, 0.78],
        [xOff * 0.82, 0.76, 0.84],
      ],
      0.062,
      tendonState.material
    );
    add(quadBand, tendonState);
  }

  const patellarXOffsets = [-0.1, 0, 0.1];
  for (const xOff of patellarXOffsets) {
    const ptBand = createTubeMesh(
      [
        [xOff * 0.85, 0.32, 0.83],
        [xOff * 0.9, -0.08, 0.75],
        [xOff * 0.84, -0.46, 0.62],
        [xOff * 0.7, -0.82, 0.49],
      ],
      0.056,
      tendonState.material
    );
    add(ptBand, tendonState);
  }

  // Subtle clinical reference rings beneath the lower tibia for spatial grounding
  const ringGroup = new THREE.Group();
  const ringRadii = [1.25, 1.85];
  for (const r of ringRadii) {
    const ringGeom = new THREE.RingGeometry(r - 0.012, r, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringGeom, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -2.84;
    ringGroup.add(ring);
    disposables.push(ringGeom, ringMat);
  }
  root.add(ringGroup);

  const structures: Record<KneeStructureId, StructureVisualState> = {
    femur: femurState,
    tibia: tibiaState,
    fibula: fibulaState,
    patella: patellaState,
    "patellar-tendon": tendonState,
    acl: aclState,
    pcl: pclState,
    collaterals: collateralsState,
    meniscus: meniscusState,
  };

  return {
    root,
    structures,
    pickableMeshes,
    dispose: () => {
      for (const item of disposables) {
        item.dispose();
      }
    },
  };
}

export function applyStructureVisualStates(
  structures: Record<KneeStructureId, StructureVisualState>,
  selectedId: KneeStructureId,
  hoveredId: KneeStructureId | null,
  pulseFactor: number,
  selectedIsInternal: boolean
) {
  (Object.keys(structures) as KneeStructureId[]).forEach((id) => {
    const state = structures[id];
    const mat = state.material;
    const isSelected = id === selectedId;
    const isHovered = id === hoveredId && !isSelected;

    if (isSelected) {
      mat.color.copy(HIGHLIGHT_COLOR);
      mat.emissive.copy(HIGHLIGHT_EMISSIVE);
      mat.emissiveIntensity = 0.46 + 0.34 * pulseFactor;
      mat.roughness = 0.28;
      mat.transparent = false;
      mat.opacity = 1;
      mat.depthWrite = true;
    } else {
      mat.color.copy(state.baseColor);
      mat.roughness = state.baseRoughness;

      if (isHovered) {
        mat.emissive.copy(HOVER_EMISSIVE);
        mat.emissiveIntensity = 0.28;
      } else {
        mat.emissive.copy(BLACK);
        mat.emissiveIntensity = 0;
      }

      // Gently peel back anterior patella & tendon opacity when inspecting internal cruciates/meniscus
      if (selectedIsInternal && id === "patella") {
        mat.transparent = true;
        mat.opacity = isHovered ? 0.56 : 0.32;
        mat.depthWrite = false;
      } else if (selectedIsInternal && id === "patellar-tendon") {
        mat.transparent = true;
        mat.opacity = isHovered ? 0.45 : 0.2;
        mat.depthWrite = false;
      } else {
        mat.transparent = state.baseTransparent;
        mat.opacity = state.baseOpacity;
        mat.depthWrite = !state.baseTransparent || state.baseOpacity > 0.78;
      }
    }
  });
}
