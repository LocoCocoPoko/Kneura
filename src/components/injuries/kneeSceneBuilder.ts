import * as THREE from "three";
import type { KneeStructureId } from "@/data/knee-anatomy";

export interface MaterialVisualEntry {
  material: THREE.MeshStandardMaterial;
  baseColor: THREE.Color;
  baseOpacity: number;
  baseTransparent: boolean;
  baseRoughness: number;
}

export interface StructureVisualState {
  id: KneeStructureId;
  meshes: THREE.Mesh[];
  material: THREE.MeshStandardMaterial;
  baseColor: THREE.Color;
  baseOpacity: number;
  baseTransparent: boolean;
  baseRoughness: number;
  extraMaterials?: MaterialVisualEntry[];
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
 * - Compact, natural proportion brought close to the tibial plateau
 * - Smoothly flaring shaft with concave anterior trochlear groove for the shield patella
 * - Distinct central intercondylar notch for the crossing ACL & PCL bands
 */
function createFemurGeometry(): THREE.BufferGeometry {
  const profile: THREE.Vector2[] = [
    // Top cap
    new THREE.Vector2(0.0, 2.66),
    new THREE.Vector2(0.18, 2.66),
    new THREE.Vector2(0.35, 2.65),
    // Sleek diaphysis (shaft)
    new THREE.Vector2(0.35, 2.26),
    new THREE.Vector2(0.34, 1.84),
    new THREE.Vector2(0.36, 1.46),
    // Smooth natural metaphyseal flare toward the knee joint
    new THREE.Vector2(0.43, 1.14),
    new THREE.Vector2(0.53, 0.86),
    new THREE.Vector2(0.63, 0.6),
    new THREE.Vector2(0.68, 0.38),
    new THREE.Vector2(0.66, 0.22),
    // Compact low-profile bevel into the distal articular underside
    new THREE.Vector2(0.59, 0.12),
    new THREE.Vector2(0.47, 0.08),
    new THREE.Vector2(0.34, 0.075),
    new THREE.Vector2(0.2, 0.095),
    new THREE.Vector2(0.09, 0.12),
    new THREE.Vector2(0.0, 0.13),
  ];

  const geom = new THREE.LatheGeometry(profile, 64);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i += 1) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const distalFactor = 1 - smoothstep(0.35, 1.38, y);

    // Compact anatomical width-to-depth proportion
    x *= THREE.MathUtils.lerp(1.0, 1.04, distalFactor);
    z *= THREE.MathUtils.lerp(0.95, 0.72, distalFactor);

    // Subtle posterior shift of the distal condyles
    const postShift = (1 - smoothstep(0.08, 1.0, y)) * 0.05;
    z -= postShift;

    // Anterior trochlear groove (concave vertical channel in front for the patella)
    const trochleaYMask =
      smoothstep(0.14, 0.32, y) * (1 - smoothstep(0.76, 1.12, y));
    if (z > 0 && trochleaYMask > 0.001) {
      const frontMask = smoothstep(0.04, 0.26, z);
      const centerGroove = Math.exp(-Math.pow(x / 0.25, 2));
      z -= 0.135 * trochleaYMask * frontMask * centerGroove;

      const lateralLip = Math.exp(-Math.pow((x - 0.37) / 0.17, 2));
      const medialLip = Math.exp(-Math.pow((x + 0.36) / 0.17, 2));
      z += 0.045 * trochleaYMask * frontMask * lateralLip;
      z += 0.032 * trochleaYMask * frontMask * medialLip;
    }

    // Intercondylar notch opening cleanly in the center between medial & lateral condyles
    const bottomMask = 1 - smoothstep(0.07, 0.44, y);
    if (bottomMask > 0.001) {
      const centerNotch = Math.exp(-Math.pow(x / 0.19, 2));
      const notchDepth = 0.6 + 0.4 * smoothstep(0.24, -0.2, z);
      y += 0.19 * bottomMask * centerNotch * notchDepth;
      if (z < 0.1) {
        z += 0.12 * bottomMask * centerNotch * smoothstep(0.1, -0.24, z);
      }

      // Gentle low-profile medial & lateral condyle seats directly above the cartilage caps
      const condyleMask =
        Math.exp(-Math.pow((Math.abs(x) - 0.38) / 0.22, 2)) *
        (1 - smoothstep(0.07, 0.18, y));
      y = THREE.MathUtils.lerp(y, 0.085, condyleMask * 0.5);
    }

    pos.setXYZ(i, x, y, z);
  }

  geom.computeVertexNormals();
  return geom;
}

/**
 * Smooth low-profile femoral condyle articular cartilage cushion (medial or lateral):
 * Warm pinkish-ivory rounded cap tucked cleanly under & along the lower front condyle,
 * resting directly onto the meniscus wedge below with a clean central notch taper.
 */
function createCondyleCartilageGeometry(side: -1 | 1): THREE.BufferGeometry {
  const geom = new THREE.SphereGeometry(0.32, 36, 26);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i += 1) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Wide, low-profile anatomical cushion (sleek vertical height, curved anteroposteriorly)
    x *= 1.02;
    y *= 0.62;
    z *= 1.24;

    // Curve slightly upward on the anterior face so it hugs the lower femur smoothly
    const frontFactor = smoothstep(-0.08, 0.36, z);
    y += frontFactor * 0.09;

    // Taper smoothly upward toward the central intercondylar notch (inner edge)
    const innerEdge = smoothstep(0.04, 0.32, -side * x);
    y += innerEdge * 0.1;

    // Flatten the very bottom contact surface gently where it meets the meniscus crescent
    if (y < -0.11) {
      y = -0.11 + (y + 0.11) * 0.35;
    }

    pos.setXYZ(i, x, y, z);
  }

  geom.computeVertexNormals();
  return geom;
}

/**
 * Sculpted anatomical proximal tibia:
 * - Compact vertical position (plateau top at y = -0.14) closing the central joint gap
 * - Flat oval tibial plateau supporting the fuller wedge-shaped menisci
 * - Subtle sculpted anterior tibial tuberosity crest
 */
function createTibiaGeometry(): THREE.BufferGeometry {
  const profile: THREE.Vector2[] = [
    // Bottom cap
    new THREE.Vector2(0.0, -2.68),
    new THREE.Vector2(0.16, -2.68),
    new THREE.Vector2(0.32, -2.67),
    // Slender tibial shaft
    new THREE.Vector2(0.33, -2.06),
    new THREE.Vector2(0.36, -1.42),
    new THREE.Vector2(0.43, -0.94),
    // Smooth proximal flare up to the flat plateau rim
    new THREE.Vector2(0.55, -0.6),
    new THREE.Vector2(0.66, -0.36),
    new THREE.Vector2(0.71, -0.23),
    // Crisp bevel onto the flat tibial plateau at y = -0.14
    new THREE.Vector2(0.69, -0.165),
    new THREE.Vector2(0.63, -0.142),
    new THREE.Vector2(0.48, -0.14),
    new THREE.Vector2(0.31, -0.14),
    new THREE.Vector2(0.15, -0.138),
    new THREE.Vector2(0.0, -0.136),
  ];

  const geom = new THREE.LatheGeometry(profile, 64);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i += 1) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const proximalFactor = smoothstep(-1.35, -0.26, y);

    x *= THREE.MathUtils.lerp(0.98, 1.05, proximalFactor);
    z *= THREE.MathUtils.lerp(0.98, 0.74, proximalFactor);

    // Keep the top plateau decisively flat with a minimal central intercondylar spine
    if (y > -0.155) {
      const centralSpine =
        Math.exp(-Math.pow(x / 0.1, 2)) *
        Math.exp(-Math.pow((z + 0.02) / 0.16, 2));
      y = -0.14 + centralSpine * 0.025;
    }

    // Subtle anatomical anterior tibial tuberosity crest
    if (z > 0.08) {
      const tuberosityY = Math.exp(-Math.pow((y + 0.68) / 0.24, 2));
      const tuberosityX = Math.exp(-Math.pow(x / 0.18, 2));
      z += 0.08 * tuberosityY * tuberosityX;
    }

    if (z > 0.05 && y < -0.95) {
      const crestX = Math.exp(-Math.pow(x / 0.14, 2));
      z += 0.03 * crestX;
    }

    pos.setXYZ(i, x, y, z);
  }

  geom.computeVertexNormals();
  return geom;
}

/**
 * Tapered shield-shaped patella (kneecap) matching the reference diagram:
 * - Clearly wider and smoothly rounded across the superior top
 * - Smoothly tapered down to a gently pointed inferior apex above the central notch
 * - Sleek thin disc profile seated neatly in front of the femoral trochlear groove
 */
function createPatellaGeometry(): THREE.BufferGeometry {
  const geom = new THREE.SphereGeometry(0.36, 40, 30);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i += 1) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Normalized height from inferior apex (0) to superior base (1)
    const t = THREE.MathUtils.clamp((y + 0.36) / 0.72, 0, 1);

    // Tapered shield silhouette: broader rounded superior top (~1.16) tapering cleanly to a gentle inferior point (~0.32)
    const shieldWidth =
      0.3 +
      0.86 * Math.pow(Math.sin(Math.pow(t, 0.72) * Math.PI * 0.66 + 0.08), 0.9);
    x *= shieldWidth;

    // Flatten the superior border slightly and gently elongate the inferior apex
    if (y > 0.18) {
      y = 0.18 + (y - 0.18) * 0.82;
    } else if (y < -0.14) {
      y *= 1.06;
    }

    // Thin anatomical shield thickness with a soft posterior ridge nesting into the trochlear groove
    if (z >= 0) {
      z *= 0.28;
    } else {
      z *= 0.22;
      const medianRidge = Math.exp(-Math.pow(x / 0.15, 2));
      z -= medianRidge * 0.032;
    }

    pos.setXYZ(i, x, y, z);
  }

  geom.computeVertexNormals();
  return geom;
}

/**
 * Fuller, realistic wedge-shaped crescent meniscus cushion:
 * - Flat underside resting directly on the tibial plateau (y = -0.142)
 * - Tall rounded outer peripheral rim (rising to y ≈ +0.025) cradling the femoral condyle cartilage
 * - Concave sloped upper face tapering down to a thin rounded inner edge
 */
function createMeniscusWedgeGeometry(
  centerX: number,
  outerRadiusX: number,
  outerRadiusZ: number,
  innerRadiusX: number,
  innerRadiusZ: number,
  startAngle: number,
  endAngle: number,
  yBase = -0.142
): THREE.BufferGeometry {
  const arcSteps = 34;

  // Wedge cross-section profile in local (radialFraction u in [0..1] from inner to outer, height h)
  // Ordered counter-clockwise around the cross-section for clean outward normals
  const profilePoints: Array<[number, number]> = [
    [0.0, 0.02], // thin rounded inner lip
    [0.08, 0.003], // inner flat bottom
    [0.5, 0.0], // mid flat bottom resting on tibial plateau
    [0.9, 0.004], // outer bottom bevel
    [1.0, 0.042], // outer lower rim
    [1.0, 0.125], // tall outer peripheral wall
    [0.9, 0.168], // upper outer rounded rim cradling condyle
    [0.68, 0.132], // concave upper dish slope
    [0.42, 0.086], // mid concave dish
    [0.18, 0.052], // inner slope
    [0.04, 0.036], // upper inner lip
  ];

  const ringLen = profilePoints.length;
  const positions: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= arcSteps; i += 1) {
    const frac = i / arcSteps;
    const angle = THREE.MathUtils.lerp(startAngle, endAngle, frac);
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);

    // Gently taper the anterior & posterior horns so the ends tuck smoothly into the central plateau
    const hornTaper = 0.52 + 0.48 * Math.sin(frac * Math.PI);
    const heightScale = 0.72 + 0.28 * Math.sin(frac * Math.PI);

    for (let j = 0; j < ringLen; j += 1) {
      const [uRaw, hRaw] = profilePoints[j];
      // Narrow slightly at horns while keeping the crescent body lush and full
      const u = THREE.MathUtils.lerp(0.32, uRaw, hornTaper);
      const rx = THREE.MathUtils.lerp(innerRadiusX, outerRadiusX, u);
      const rz = THREE.MathUtils.lerp(innerRadiusZ, outerRadiusZ, u);

      const x = centerX + cosA * rx;
      const z = -0.02 + sinA * rz;
      const y = yBase + hRaw * heightScale;
      positions.push(x, y, z);
    }
  }

  for (let i = 0; i < arcSteps; i += 1) {
    const rowA = i * ringLen;
    const rowB = (i + 1) * ringLen;
    for (let j = 0; j < ringLen; j += 1) {
      const jNext = (j + 1) % ringLen;
      const a = rowA + j;
      const b = rowB + j;
      const c = rowB + jNext;
      const d = rowA + jNext;
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  // Cap anterior & posterior horn ends cleanly
  const addEndCap = (ringStart: number, flip: boolean) => {
    let cx = 0;
    let cy = 0;
    let cz = 0;
    for (let j = 0; j < ringLen; j += 1) {
      const idx = (ringStart + j) * 3;
      cx += positions[idx];
      cy += positions[idx + 1];
      cz += positions[idx + 2];
    }
    const centerIdx = positions.length / 3;
    positions.push(cx / ringLen, cy / ringLen, cz / ringLen);

    for (let j = 0; j < ringLen; j += 1) {
      const jNext = (j + 1) % ringLen;
      if (flip) {
        indices.push(centerIdx, ringStart + jNext, ringStart + j);
      } else {
        indices.push(centerIdx, ringStart + j, ringStart + jNext);
      }
    }
  };

  addEndCap(0, true);
  addEndCap(arcSteps * ringLen, false);

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

export function buildKneeAssembly(): KneeAssemblyHandle {
  const root = new THREE.Group();
  const pickableMeshes: THREE.Mesh[] = [];
  const disposables: Array<{ dispose: () => void }> = [];

  const registerStructure = (
    id: KneeStructureId,
    material: THREE.MeshStandardMaterial,
    extraMaterials?: THREE.MeshStandardMaterial[]
  ): StructureVisualState => {
    disposables.push(material);
    const extras: MaterialVisualEntry[] | undefined = extraMaterials?.map(
      (mat) => {
        disposables.push(mat);
        return {
          material: mat,
          baseColor: mat.color.clone(),
          baseOpacity: mat.opacity,
          baseTransparent: mat.transparent,
          baseRoughness: mat.roughness,
        };
      }
    );
    return {
      id,
      meshes: [],
      material,
      baseColor: material.color.clone(),
      baseOpacity: material.opacity,
      baseTransparent: material.transparent,
      baseRoughness: material.roughness,
      extraMaterials: extras,
    };
  };

  // Materials tuned for crisp clinical contrast against #0F172A slate
  const femoralCartilageMaterial = createMaterial(0xf1b4a6, 0.28, 0.05);
  const femurState = registerStructure(
    "femur",
    createMaterial(0xede3d2, 0.46),
    [femoralCartilageMaterial]
  );
  const tibiaState = registerStructure("tibia", createMaterial(0xe5dac8, 0.48));
  const fibulaState = registerStructure("fibula", createMaterial(0xdcd1be, 0.52));
  const patellaState = registerStructure("patella", createMaterial(0xf5ede0, 0.42));
  const tendonState = registerStructure(
    "patellar-tendon",
    createMaterial(0xcbd5e1, 0.34, 0.06, 0.46)
  );
  const aclState = registerStructure("acl", createMaterial(0x2dd4bf, 0.34, 0.06));
  const pclState = registerStructure("pcl", createMaterial(0x60a5fa, 0.36, 0.06));
  const collateralsState = registerStructure(
    "collaterals",
    createMaterial(0x818cf8, 0.38, 0.05)
  );
  const meniscusState = registerStructure(
    "meniscus",
    createMaterial(0x38bdf8, 0.24, 0.05, 0.92)
  );

  const add = (mesh: THREE.Mesh, state: StructureVisualState) => {
    disposables.push(mesh.geometry);
    tagMesh(mesh, state.id, state.meshes, pickableMeshes);
    root.add(mesh);
    return mesh;
  };

  // 1. FEMUR (Thigh Bone) + Warm Coral/Pinkish-Ivory Articular Cartilage Condyle Pads
  const femurMesh = new THREE.Mesh(createFemurGeometry(), femurState.material);
  add(femurMesh, femurState);

  const medialCartilage = new THREE.Mesh(
    createCondyleCartilageGeometry(-1),
    femoralCartilageMaterial
  );
  medialCartilage.position.set(-0.37, 0.145, -0.01);
  add(medialCartilage, femurState);

  const lateralCartilage = new THREE.Mesh(
    createCondyleCartilageGeometry(1),
    femoralCartilageMaterial
  );
  lateralCartilage.position.set(0.37, 0.145, -0.01);
  add(lateralCartilage, femurState);

  // 2. TIBIA (Shin Bone) — compact flat-topped tibial plateau right beneath the menisci
  const tibiaMesh = new THREE.Mesh(createTibiaGeometry(), tibiaState.material);
  add(tibiaMesh, tibiaState);

  // 3. FIBULA (Posterolateral Outer Bone)
  const fibulaProfile = [
    new THREE.Vector2(0.0, -2.68),
    new THREE.Vector2(0.115, -2.68),
    new THREE.Vector2(0.125, -1.55),
    new THREE.Vector2(0.14, -0.84),
    new THREE.Vector2(0.205, -0.56),
    new THREE.Vector2(0.19, -0.42),
    new THREE.Vector2(0.11, -0.34),
    new THREE.Vector2(0.0, -0.33),
  ];
  const fibulaMesh = new THREE.Mesh(
    new THREE.LatheGeometry(fibulaProfile, 26),
    fibulaState.material
  );
  fibulaMesh.position.set(0.77, 0, -0.18);
  add(fibulaMesh, fibulaState);

  // 4. FULLER WEDGE-SHAPED CRESCENT MENISCUS CUSHIONS seated snugly between femur cartilage & tibial plateau
  const medialMeniscusMesh = new THREE.Mesh(
    createMeniscusWedgeGeometry(
      -0.36,
      0.37,
      0.43,
      0.13,
      0.16,
      Math.PI * 0.22,
      Math.PI * 1.78,
      -0.142
    ),
    meniscusState.material
  );
  add(medialMeniscusMesh, meniscusState);

  const lateralMeniscusMesh = new THREE.Mesh(
    createMeniscusWedgeGeometry(
      0.36,
      0.35,
      0.4,
      0.12,
      0.15,
      -Math.PI * 0.8,
      Math.PI * 0.8,
      -0.142
    ),
    meniscusState.material
  );
  add(lateralMeniscusMesh, meniscusState);

  // 5. ACL (Anterior Cruciate Ligament) — thick fibrous multi-strand band crossing front-center in the notch
  const aclStrands: Array<{ offset: [number, number, number]; radius: number }> = [
    { offset: [-0.035, 0.0, 0.03], radius: 0.072 },
    { offset: [0.02, -0.01, -0.01], radius: 0.068 },
    { offset: [0.065, -0.02, -0.04], radius: 0.058 },
  ];
  for (const strand of aclStrands) {
    const [ox, oy, oz] = strand.offset;
    const band = createTubeMesh(
      [
        [-0.08 + ox, -0.145, 0.24 + oz],
        [0.01 + ox, -0.01 + oy, 0.08 + oz],
        [0.1 + ox, 0.13 + oy, -0.05 + oz],
        [0.18 + ox * 0.7, 0.27 + oy, -0.16 + oz * 0.7],
      ],
      strand.radius,
      aclState.material,
      28,
      14
    );
    add(band, aclState);
  }

  // 6. PCL (Posterior Cruciate Ligament) — thick fibrous band crossing crisply behind the ACL in the notch
  const pclStrands: Array<{ offset: [number, number, number]; radius: number }> = [
    { offset: [-0.025, 0.0, -0.02], radius: 0.082 },
    { offset: [0.035, -0.01, 0.02], radius: 0.074 },
  ];
  for (const strand of pclStrands) {
    const [ox, oy, oz] = strand.offset;
    const band = createTubeMesh(
      [
        [0.06 + ox, -0.165, -0.32 + oz],
        [-0.01 + ox, -0.02 + oy, -0.19 + oz],
        [-0.1 + ox, 0.13 + oy, -0.06 + oz],
        [-0.18 + ox * 0.7, 0.27 + oy, 0.04 + oz * 0.7],
      ],
      strand.radius,
      pclState.material,
      28,
      14
    );
    add(band, pclState);
  }

  // 7. MCL (broad medial ribbon) & LCL (taut lateral ligament to fibular head) hugging the compact joint
  const mclZOffsets = [-0.085, 0.0, 0.085];
  for (const zOff of mclZOffsets) {
    const band = createTubeMesh(
      [
        [-0.64, 0.56, zOff - 0.02],
        [-0.73, 0.12, zOff - 0.01],
        [-0.74, -0.12, zOff],
        [-0.56, -0.6, zOff + 0.02],
        [-0.4, -1.04, zOff + 0.03],
      ],
      0.052,
      collateralsState.material
    );
    band.scale.set(0.88, 1, 1);
    add(band, collateralsState);
  }

  const lclOffsets = [-0.03, 0.035];
  for (const zOff of lclOffsets) {
    const cord = createTubeMesh(
      [
        [0.64, 0.54, -0.05 + zOff],
        [0.73, 0.16, -0.09 + zOff],
        [0.77, -0.12, -0.14 + zOff],
        [0.77, -0.4, -0.18 + zOff * 0.8],
      ],
      0.056,
      collateralsState.material
    );
    add(cord, collateralsState);
  }

  // 8. PATELLA (Kneecap) — tapered shield-shaped bone seated right above the central notch
  const patellaMesh = new THREE.Mesh(
    createPatellaGeometry(),
    patellaState.material
  );
  patellaMesh.position.set(0, 0.56, 0.43);
  add(patellaMesh, patellaState);

  // 9. QUADRICEPS & PATELLAR TENDON — sleek translucent bands anchoring superior & inferior patellar borders
  const quadXOffsets = [-0.12, 0, 0.12];
  for (const xOff of quadXOffsets) {
    const quadBand = createTubeMesh(
      [
        [xOff * 1.15, 1.94, 0.33],
        [xOff * 1.06, 1.38, 0.38],
        [xOff * 0.96, 1.0, 0.42],
        [xOff * 0.86, 0.82, 0.43],
      ],
      0.048,
      tendonState.material
    );
    add(quadBand, tendonState);
  }

  const patellarXOffsets = [-0.08, 0, 0.08];
  for (const xOff of patellarXOffsets) {
    const ptBand = createTubeMesh(
      [
        [xOff * 0.8, 0.27, 0.43],
        [xOff * 0.84, -0.04, 0.44],
        [xOff * 0.8, -0.36, 0.43],
        [xOff * 0.72, -0.68, 0.39],
      ],
      0.042,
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
    ring.position.y = -2.68;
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

function applyMaterialState(
  entry: MaterialVisualEntry,
  id: KneeStructureId,
  isSelected: boolean,
  isHovered: boolean,
  pulseFactor: number,
  selectedIsInternal: boolean
) {
  const mat = entry.material;

  if (isSelected) {
    mat.color.copy(HIGHLIGHT_COLOR);
    mat.emissive.copy(HIGHLIGHT_EMISSIVE);
    mat.emissiveIntensity = 0.46 + 0.34 * pulseFactor;
    mat.roughness = 0.28;
    mat.transparent = false;
    mat.opacity = 1;
    mat.depthWrite = true;
  } else {
    mat.color.copy(entry.baseColor);
    mat.roughness = entry.baseRoughness;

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
      mat.opacity = isHovered ? 0.45 : 0.16;
      mat.depthWrite = false;
    } else {
      mat.transparent = entry.baseTransparent;
      mat.opacity = entry.baseOpacity;
      mat.depthWrite = !entry.baseTransparent || entry.baseOpacity > 0.78;
    }
  }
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
    const isSelected = id === selectedId;
    const isHovered = id === hoveredId && !isSelected;

    applyMaterialState(
      state,
      id,
      isSelected,
      isHovered,
      pulseFactor,
      selectedIsInternal
    );

    if (state.extraMaterials) {
      for (const extra of state.extraMaterials) {
        applyMaterialState(
          extra,
          id,
          isSelected,
          isHovered,
          pulseFactor,
          selectedIsInternal
        );
      }
    }
  });
}
