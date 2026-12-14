// Blueberry cluster .glb banay (procedural, kono texture lage na).
// Run: node scripts/generate-blueberries.mjs
// Output: public/assets/product-3d-models/blueberries.glb

import { writeFileSync } from "node:fs";
import * as THREE from "three";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";

// GLTFExporter browser er FileReader chay; Node e choto polyfill
globalThis.FileReader = class {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((buf) => {
      this.result = buf;
      this.onload?.({ target: this });
      this.onloadend?.({ target: this });
    });
  }
  readAsDataURL(blob) {
    blob.arrayBuffer().then((buf) => {
      this.result = `data:${blob.type};base64,${Buffer.from(buf).toString("base64")}`;
      this.onload?.({ target: this });
      this.onloadend?.({ target: this });
    });
  }
};

// deterministic random, jate protibar same model hoy
let seed = 7;
const rand = () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

// naram, random-direction wave noise (berry r gaye dusty "bloom" er jonno).
// protita berry nijer alada noise pay, tai pattern repeat kore na.
function makeNoise() {
  const waves = Array.from({ length: 7 }, () => ({
    d: new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize(),
    f: 1.2 + rand() * 2.6,
    p: rand() * Math.PI * 2,
  }));
  return (v) => {
    let s = 0;
    for (const w of waves) s += Math.sin(w.d.dot(v) * w.f + w.p);
    return THREE.MathUtils.clamp(0.5 + s / 5, 0, 1);
  };
}

const c = (hex) => new THREE.Color(hex);
const DEEP = c("#26325f");
const MID = c("#4b5f99");
const BLOOM = c("#9fb0d6");
const CAVITY = c("#24182f");
const RIM = c("#aab4d4");

const CROWN_ANGLE = 0.44; // top theke koto radian porjonto crown er gorto

function berryGeometry() {
  let g = new THREE.SphereGeometry(1, 72, 54);
  g.deleteAttribute("uv");
  g.deleteAttribute("normal");
  g = mergeVertices(g);

  const pos = g.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const v = new THREE.Vector3();
  const col = new THREE.Color();
  const tone = makeNoise();
  const dust = makeNoise();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const theta = Math.acos(THREE.MathUtils.clamp(v.y, -1, 1)); // top theke angle
    const n1 = tone(v);
    const n2 = dust(v);

    // gol na, ektu chapa + halka irregular
    v.multiplyScalar(1 + (n1 - 0.5) * 0.04);
    v.y *= 0.86;

    // crown er gorto (top e vitore dhuke jay) + ektu uchu kinara
    if (theta < CROWN_ANGLE) {
      const k = 1 - theta / CROWN_ANGLE;
      v.y -= 0.3 * k * k;
    } else if (theta < CROWN_ANGLE + 0.12) {
      v.y += 0.025 * Math.sin(((theta - CROWN_ANGLE) / 0.12) * Math.PI);
    }
    pos.setXYZ(i, v.x, v.y, v.z);

    // rong
    col.copy(DEEP).lerp(MID, THREE.MathUtils.smoothstep(n1, 0.2, 0.8));
    col.lerp(BLOOM, THREE.MathUtils.smoothstep(n2, 0.5, 0.9) * 0.4);
    col.multiplyScalar(1 - 0.3 * Math.max(0, -v.y)); // nicher dik ektu dark
    if (theta < CROWN_ANGLE) {
      col.lerp(CAVITY, Math.min(1, 1.4 * (1 - theta / CROWN_ANGLE)));
    } else if (theta < CROWN_ANGLE + 0.12) {
      col.lerp(RIM, 0.45);
    }
    colors.set([col.r, col.g, col.b], i * 3);
  }

  g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  g.computeVertexNormals();
  return g;
}

const berryMat = new THREE.MeshStandardMaterial({
  name: "BlueberrySkin",
  vertexColors: true,
  roughness: 0.62,
  metalness: 0,
});
const sepalMat = new THREE.MeshStandardMaterial({
  name: "Crown",
  color: "#3b2d52",
  roughness: 0.8,
});
const stemMat = new THREE.MeshStandardMaterial({
  name: "Stem",
  color: "#7a4430",
  roughness: 0.7,
});

// crown er 5 ta chhoto pata (sepal)
function crown() {
  const group = new THREE.Group();
  const sepal = new THREE.ConeGeometry(0.15, 0.36, 3);
  sepal.translate(0, 0.12, 0);
  sepal.scale(1, 1, 0.4);
  for (let i = 0; i < 5; i++) {
    const phi = (i / 5) * Math.PI * 2 + rand() * 0.3;
    const r = Math.sin(CROWN_ANGLE) * 0.72;
    const m = new THREE.Mesh(sepal, sepalMat);
    m.position.set(r * Math.cos(phi), 0.66, r * Math.sin(phi));
    // baire + upore heliye thake (tara-r moto mukut)
    const out = new THREE.Vector3(Math.cos(phi), 0, Math.sin(phi));
    const dir = out.multiplyScalar(0.9).add(new THREE.Vector3(0, 0.55, 0)).normalize();
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    group.add(m);
  }
  return group;
}

function berry({ position, radius, facing, stem = false }) {
  const group = new THREE.Group();
  group.add(new THREE.Mesh(berryGeometry(), berryMat));
  group.add(crown());

  if (stem) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.66, 0),
      new THREE.Vector3(0.05, 1.0, 0.02),
      new THREE.Vector3(0.18, 1.35, 0.05),
      new THREE.Vector3(0.38, 1.7, 0.08),
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.028, 8), stemMat));
  }

  group.scale.setScalar(radius);
  group.position.copy(position);
  group.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    facing.clone().normalize(),
  );
  return group;
}

// pata: grid plane ke leaf shape e bend kora (vertex color e majher shira)
function leafGeometry(length) {
  const g = new THREE.PlaneGeometry(1, 1, 12, 36);
  const pos = g.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const dark = c("#2f7d1f");
  const light = c("#8fd257");
  const edge = c("#246b18");
  const col = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const t = pos.getY(i) + 0.5; // 0 = gora, 1 = agaa
    const width = 0.5 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.8)), 0.85);
    const px = x * 2 * width * length * 0.5;
    const py = t * length;
    const pz = Math.abs(px) * 0.35 - 0.3 * t * t * length * 0.3; // V fold + curl
    pos.setXYZ(i, px, py, pz);

    const fromRib = Math.abs(x) * 2; // 0 majhe, 1 kinare
    col.copy(light).lerp(dark, THREE.MathUtils.smoothstep(fromRib, 0.02, 0.25));
    col.lerp(edge, THREE.MathUtils.smoothstep(fromRib, 0.75, 1) * 0.6);
    colors.set([col.r, col.g, col.b], i * 3);
  }
  g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  g.computeVertexNormals();
  return g;
}

const leafMat = new THREE.MeshStandardMaterial({
  name: "Leaf",
  vertexColors: true,
  roughness: 0.45,
  side: THREE.DoubleSide,
});

function leaf({ angleDeg, length, z = -0.9, tilt = 0.25, from = 0.7 }) {
  const a = THREE.MathUtils.degToRad(angleDeg);
  const m = new THREE.Mesh(leafGeometry(length), leafMat);
  m.rotation.set(tilt, 0, a, "ZXY");
  m.position.set(-Math.sin(a) * from, 0.35 + Math.cos(a) * from, z);
  return m;
}

const scene = new THREE.Scene();
const cluster = new THREE.Group();
cluster.name = "Blueberries";

cluster.add(
  // pichoner (upor e)
  berry({ position: new THREE.Vector3(0.05, 1.35, -0.55), radius: 0.95, facing: new THREE.Vector3(0.1, 1, 0.55) }),
  // bame
  berry({ position: new THREE.Vector3(-1.05, 0.3, -0.05), radius: 1.0, facing: new THREE.Vector3(-0.35, 0.8, 0.8) }),
  // dane (stem soho)
  berry({ position: new THREE.Vector3(1.1, 0.45, -0.15), radius: 1.0, facing: new THREE.Vector3(0.2, 1, 0.45), stem: true }),
  // samner boro ta
  berry({ position: new THREE.Vector3(0.05, -0.6, 0.75), radius: 1.15, facing: new THREE.Vector3(0, 0.55, 1) }),
);

cluster.add(
  leaf({ angleDeg: 78, length: 2.1 }),
  leaf({ angleDeg: 38, length: 2.0, z: -1.1 }),
  leaf({ angleDeg: -12, length: 1.9, z: -0.6, from: 0.9 }),
  leaf({ angleDeg: -82, length: 2.1 }),
  leaf({ angleDeg: -135, length: 1.6, z: 0.1, from: 0.9, tilt: -0.1 }),
);

// model ke majhe ana + real size (~6 cm cluster)
const box = new THREE.Box3().setFromObject(cluster);
const center = box.getCenter(new THREE.Vector3());
cluster.position.sub(center);
const wrapper = new THREE.Group();
wrapper.add(cluster);
wrapper.scale.setScalar(0.06 / box.getSize(new THREE.Vector3()).length());
scene.add(wrapper);

const glb = await new GLTFExporter().parseAsync(scene, { binary: true });
const out = new URL("../public/assets/product-3d-models/blueberries.glb", import.meta.url);
writeFileSync(out, Buffer.from(glb));
console.log(`wrote ${out.pathname} (${(glb.byteLength / 1024).toFixed(0)} KB)`);
