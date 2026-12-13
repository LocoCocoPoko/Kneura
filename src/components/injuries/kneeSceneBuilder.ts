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

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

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

/**
 * Sculpted anatomical distal femur:
 * - Sleek gradually flaring shaft with no spherical condyle blobs
 * - Subtle concave anterior trochlear groove for the patella to seat inside
 * - Low-profile, flattened inferior articular surfaces with a posterior intercondylar notch
 */
function createFemurGeometry(): THREE.BufferGeometry {
  // Multi-ring Lathe profile so the flat articular base and distal flare shade smoothly
  const profile: THREE.Vector2[] = [
    // Top cap
    new THREE.Vector2(0.0, 2.82),
    new THREE.Vector2(0.18, 2.82),
    new THREE.Vector2(0.35, 2.81),
    // Sleek diaphysis (shaft)
    new THREE.Vector2(0.35, 2.45),
    new THREE.Vector2(0.33, 2.02),
    new THREE.Vector2(0.34, 1.62),
    // Gradual metaphyseal flare toward the knee joint
    new THREE.Vector2(0.39, 1.32),
    new THREE.Vector2(0.46, 1.06),
    new THREE.Vector2(0.55, 0.82),
    new THREE.Vector2(0.61, 0.62),
    new THREE.Vector2(0.62, 0.46),
    // Low-profile bevel turning smoothly into the flat articular underside
    new THREE.Vector2(0.57, 0.35),
    new THREE.Vector2(0.46, 0.29),
    new THREE.Vector2(0.33, 0.275),
    new THREE.Vector2(0.2, 0.28),
    new THREE.Vector2(0.09, 0.29),
    new THREE.Vector2(0.0, 0.295),
  ];

  const geom = new THREE.LatheGeometry(profile, 64);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i += 1) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Distal weight: 1 near the knee joint, 0 up on the upper shaft
    const distalFactor = 1 - smoothstep(0.55, 1.55, y);

    // Sleek anatomical cross-section: gently wider mediolaterally, narrower anteroposteriorly
    const xScale = THREE.MathUtils.lerp(1.0, 1.04, distalFactor);
    const zScale = THREE.MathUtils.lerp(0.95, 0.72, distalFactor);
    x *= xScale;
    z *= zScale;

    // Slight posterior offset of the distal articular surface like a real distal femur
    const postShift = (1 - smoothstep(0.3, 1.15, y)) * 0.055;
    z -= postShift;

    // Anterior trochlear groove (concave vertical channel in front for the patella)
    const trochleaYMask =
      smoothstep(0.28, 0.44, y) * (1 - smoothstep(0.88, 1.24, y));
    if (z > 0 && trochleaYMask > 0.001) {
      const frontMask = smoothstep(0.04, 0.26, z);
      const centerGroove = Math.exp(-Math.pow(x / 0.24, 2));
      // Pull central anterior surface inward to form the concave trochlear groove
      z -= 0.135 * trochleaYMask * frontMask * centerGroove;

      // Subtle lateral & medial trochlear lips framing the groove (lateral slightly higher)
      const lateralLip = Math.exp(-Math.pow((x - 0.34) / 0.16, 2));
      const medialLip = Math.exp(-Math.pow((x + 0.33) / 0.16, 2));
      z += 0.042 * trochleaYMask * frontMask * lateralLip;
      z += 0.03 * trochleaYMask * frontMask * medialLip;
    }

    // Posterior intercondylar notch & low-profile articular flattening
    const bottomMask = 1 - smoothstep(0.27, 0.62, y);
    if (bottomMask > 0.001) {
      const centerNotch = Math.exp(-Math.pow(x / 0.18, 2));
      const backWeight = smoothstep(0.18, -0.2, z);
      // Carve clean intercondylar notch between medial & lateral articular surfaces
      y += 0.145 * bottomMask * centerNotch * (0.45 + 0.55 * backWeight);
      if (z < 0.05) {
        z += 0.14 * bottomMask * centerNotch * backWeight;
      }

      // Gently flatten the low-profile medial & lateral bottom articular facets
      const facetMask =
        Math.exp(-Math.pow((Math.abs(x) - 0.36) / 0.22, 2)) *
        (1 - smoothstep(0.27, 0.37, y));
      y = THREE.MathUtils.lerp(y, 0.285, facetMask * 0.55);
    }

    pos.setXYZ(i, x, y, z);
  }

  geom.computeVertexNormals();
  return geom;
}

/**
 * Sculpted anatomical proximal tibia:
 * - Sleek shaft gently flaring up to a flat-topped oval tibial plateau
 * - Clean horizontal table so the cyan meniscus pads sit flat on top
 * - Subtle sculpted anterior tibial tuberosity without floating sphere blobs
 */
function createTibiaGeometry(): THREE.BufferGeometry {
  const profile: THREE.Vector2[] = [
    // Bottom cap
    new THREE.Vector2(0.0, -2.84),
    new THREE.Vector2(0.16, -2.84),
    new THREE.Vector2(0.31, -2.83),
    // Slender tibial shaft
    new THREE.Vector2(0.32, -2.2),
    new THREE.Vector2(0.35, -1.52),
    new THREE.Vector2(0.41, -1.04),
    // Gentle metaphyseal flare up to the plateau rim
    new THREE.Vector2(0.51, -0.7),
    new THREE.Vector2(0.62, -0.44),
    new THREE.Vector2(0.67, -0.31),
    // Crisp beveled edge onto a flat tibial plateau
    new THREE.Vector2(0.66, -0.245),
    new THREE.Vector2(0.6, -0.222),
    new THREE.Vector2(0.46, -0.22),
    new THREE.Vector2(0.3, -0.22),
    new THREE.Vector2(0.15, -0.218),
    new THREE.Vector2(0.0, -0.215),
  ];

  const geom = new THREE.LatheGeometry(profile, 64);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i += 1) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const proximalFactor = smoothstep(-1.45, -0.35, y);

    // Gently wider mediolaterally, flatter anteroposteriorly at the plateau
    x *= THREE.MathUtils.lerp(0.98, 1.05, proximalFactor);
    z *= THREE.MathUtils.lerp(0.98, 0.76, proximalFactor);

    // Keep the top plateau surface decisively flat with a tiny central intercondylar spine
    if (y > -0.235) {
      const centralSpine =
        Math.exp(-Math.pow(x / 0.1, 2)) * Math.exp(-Math.pow((z + 0.03) / 0.16, 2));
      y = -0.22 + centralSpine * 0.028;
    }

    // Subtle anatomical anterior tibial tuberosity crest for patellar tendon attachment
    if (z > 0.08) {
      const tuberosityY = Math.exp(-Math.pow((y + 0.76) / 0.24, 2));
      const tuberosityX = Math.exp(-Math.pow(x / 0.18, 2));
      z += 0.085 * tuberosityY * tuberosityX;
    }

    // Slight triangular shin crest along the front shaft
    if (z > 0.05 && y < -1.05) {
      const crestX = Math.exp(-Math.pow(x / 0.14, 2));
      z += 0.03 * crestX;
    }

    pos.setXYZ(i, x, y, z);
  }

  geom.computeVertexNormals();
  return geom;
}

/**
 * Sculpted anatomical patella:
 * - Smooth, thin shield-like oval disc seated neatly in front of the femur trochlear groove
 * - Slightly broader rounded top tapering smoothly to a gentle inferior apex
 */
function createPatellaGeometry(): THREE.BufferGeometry {
  const geom = new THREE.SphereGeometry(0.35, 36, 28);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i += 1) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Normalized vertical position from inferior apex (0) to superior base (1)
    const t = THREE.MathUtils.clamp((y + 0.35) / 0.7, 0, 1);
    // Shield-like oval silhouette: wider smoothly near upper-middle, gently tapered bottom apex
    const widthProfile = 0.56 + 0.42 * Math.sin(Math.pow(t, 0.82) * Math.PI * 0.82 + 0.18);
    x *= widthProfile * 0.92;
    y *= 1.02;

    // Thin disc profile: sleek gently curved anterior face, soft posterior ridge fitting the groove
    if (z >= 0) {
      z *= 0.26;
    } else {
      z *= 0.21;
      const centralRidge = Math.exp(-Math.pow(x / 0.16, 2));
      z -= centralRidge * 0.028;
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
  const steps = 12;
  for (let i = 0; i <= steps; i += 1) {
    const a = THREE.MathUtils.lerp(startAngle, endAngle, i / steps);
    pts.push([
      centerX + Math.cos(a) * radiusX,
      -0.17,
      -0.02 + Math.sin(a) * radiusZ,
    ]);
  }
  const arc = createTubeMesh(pts, tubeRadius, material, 44, 14);
  arc.scale.set(1, 0.46, 1);

  const capGeom = new THREE.SphereGeometry(tubeRadius * 0.92, 14, 12);
  const startCap = new THREE.Mesh(capGeom, material);
  startCap.position.set(pts[0][0], pts[0][1], pts[0][2]);
  startCap.scale.set(1, 0.46, 1);

  const endPt = pts[pts.length - 1];
  const endCap = new THREE.Mesh(capGeom.clone(), material);
  endCap.position.set(endPt[0], endPt[1], endPt[2]);
  endCap.scale.set(1, 0.46, 1);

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

  // 1. FEMUR (Thigh Bone) — single sculpted anatomical shaft with concave trochlear groove
  const femurMesh = new THREE.Mesh(createFemurGeometry(), femurState.material);
  add(femurMesh, femurState);

  // 2. TIBIA (Shin Bone) — single sculpted shaft with flat-topped oval tibial plateau
  const tibiaMesh = new THREE.Mesh(createTibiaGeometry(), tibiaState.material);
  add(tibiaMesh, tibiaState);

  // 3. FIBULA (Posterolateral Outer Bone)
  const fibulaProfile = [
    new THREE.Vector2(0.0, -2.84),
    new THREE.Vector2(0.12, -2.84),
    new THREE.Vector2(0.13, -1.65),
    new THREE.Vector2(0.145, -0.94),
    new THREE.Vector2(0.21, -0.66),
    new THREE.Vector2(0.19, -0.52),
    new THREE.Vector2(0.11, -0.44),
    new THREE.Vector2(0.0, -0.43),
  ];
  const fibulaMesh = new THREE.Mesh(
    new THREE.LatheGeometry(fibulaProfile, 26),
    fibulaState.material
  );
  fibulaMesh.position.set(0.76, 0, -0.22);
  add(fibulaMesh, fibulaState);

  // 4. MEDIAL & LATERAL MENISCUS PADS resting flat on top of the tibial plateau
  const medialMeniscus = createMeniscusArc(
    -0.35,
    0.29,
    0.34,
    Math.PI * 0.28,
    Math.PI * 1.72,
    0.095,
    meniscusState.material
  );
  for (const m of medialMeniscus) add(m, meniscusState);

  const lateralMeniscus = createMeniscusArc(
    0.35,
    0.27,
    0.31,
    -Math.PI * 0.78,
    Math.PI * 0.78,
    0.09,
    meniscusState.material
  );
  for (const m of lateralMeniscus) add(m, meniscusState);

  // 5. ACL (Anterior Cruciate Ligament) — anterior-medial tibia -> lateral femoral notch
  const aclBundleAM = createTubeMesh(
    [
      [-0.07, -0.22, 0.2],
      [0.01, 0.0, 0.06],
      [0.1, 0.22, -0.07],
      [0.18, 0.42, -0.18],
    ],
    0.064,
    aclState.material
  );
  add(aclBundleAM, aclState);

  const aclBundlePL = createTubeMesh(
    [
      [-0.01, -0.22, 0.14],
      [0.07, -0.01, 0.01],
      [0.15, 0.19, -0.12],
      [0.21, 0.37, -0.22],
    ],
    0.052,
    aclState.material
  );
  add(aclBundlePL, aclState);

  // 6. PCL (Posterior Cruciate Ligament) — posterior tibia -> medial femoral notch
  const pclMain = createTubeMesh(
    [
      [0.05, -0.25, -0.36],
      [-0.01, -0.02, -0.22],
      [-0.1, 0.2, -0.08],
      [-0.18, 0.4, 0.02],
    ],
    0.078,
    pclState.material
  );
  add(pclMain, pclState);

  const pclSecondary = createTubeMesh(
    [
      [0.09, -0.24, -0.31],
      [0.03, -0.01, -0.17],
      [-0.06, 0.19, -0.03],
      [-0.14, 0.36, 0.06],
    ],
    0.05,
    pclState.material
  );
  add(pclSecondary, pclState);

  // 7. MCL (broad medial ribbon) & LCL (cord-like lateral ligament to fibular head)
  const mclZOffsets = [-0.09, -0.01, 0.07];
  for (const zOff of mclZOffsets) {
    const band = createTubeMesh(
      [
        [-0.59, 0.64, zOff - 0.03],
        [-0.7, 0.14, zOff - 0.02],
        [-0.7, -0.25, zOff],
        [-0.51, -0.74, zOff + 0.02],
        [-0.38, -1.2, zOff + 0.03],
      ],
      0.048,
      collateralsState.material
    );
    band.scale.set(0.9, 1, 1);
    add(band, collateralsState);
  }

  const lclCord = createTubeMesh(
    [
      [0.58, 0.64, -0.07],
      [0.71, 0.22, -0.12],
      [0.76, -0.16, -0.18],
      [0.76, -0.5, -0.22],
    ],
    0.068,
    collateralsState.material
  );
  add(lclCord, collateralsState);

  // 8. PATELLA (Kneecap) — thin shield-like disc seated neatly in front of the trochlear groove
  const patellaMesh = new THREE.Mesh(
    createPatellaGeometry(),
    patellaState.material
  );
  patellaMesh.position.set(0, 0.62, 0.44);
  add(patellaMesh, patellaState);

  // 9. QUADRICEPS & PATELLAR TENDON
  const quadXOffsets = [-0.11, 0, 0.11];
  for (const xOff of quadXOffsets) {
    const quadBand = createTubeMesh(
      [
        [xOff * 1.15, 2.04, 0.33],
        [xOff * 1.05, 1.46, 0.38],
        [xOff * 0.94, 1.02, 0.42],
        [xOff * 0.84, 0.82, 0.44],
      ],
      0.052,
      tendonState.material
    );
    add(quadBand, tendonState);
  }

  const patellarXOffsets = [-0.085, 0, 0.085];
  for (const xOff of patellarXOffsets) {
    const ptBand = createTubeMesh(
      [
        [xOff * 0.85, 0.36, 0.44],
        [xOff * 0.88, -0.02, 0.45],
        [xOff * 0.82, -0.42, 0.44],
        [xOff * 0.72, -0.76, 0.39],
      ],
      0.048,
      tendonState.material
    );
    add(ptBand, tendonState);
  }

  // Subtle clinical reference rings beneath the lower tibia for spatial grounding
  const ringGroup = new THREE.Group();
  const ringRadii = [1.2, 1.75];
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
