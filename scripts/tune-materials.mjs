// GLB model gulor material thik kore jate "plastic" na lage:
//  - roughness real fruit er kachakachi (beshi chokchoke na, abar chalk o na)
//  - clearcoat (varnish er moto extra chokchoke layer) baad
//  - metalness sob somoy 0
// Shudhu GLB er JSON ongsho bodlay; mesh/texture (binary) same thake.
// Bar bar chalano jay (absolute value set kore).
// Run: node scripts/tune-materials.mjs

import { readFileSync, writeFileSync } from "node:fs";

const DIR = new URL("../public/assets/product-3d-models/", import.meta.url);

// file -> material (name ba index) -> roughness
const TUNING = {
  "apples.glb": { "apple_": 0.45, "leaf_": 0.6, "stem_": 0.85 }, // waxy sheen, chalk na
  "bayberry.glb": { fruit_skin: 0.65, fruit_flesh: 0.55, leaf: 0.6, seed: 0.7 },
  "dates_bowl.glb": { date_glossy: 0.45, wood: 0.7, mint: 0.65 }, // date ektu chokchoke thake
  "green_chilies.glb": { skin_glossy: 0.4, stem: 0.65 }, // morich asholei glossy
  "green_limes.glb": { 0: 0.65, 1: 0.45 }, // 0 = khosa, 1 = kata rosalo ongsho
  "oranges.glb": { "orange_": 0.6, "leaf_": 0.6 },
  "twin_mangoes.glb": { 0: 0.55, 1: 0.55 }, // 0,1 = duita aam er gaa
  "grapes.glb": { Grape_Skin: 0.55 },
  "watercress_bunch.glb": { leaves_mat: 0.65 },
};

const CLEARCOAT = "KHR_materials_clearcoat";

function readGlb(buf) {
  if (buf.toString("utf8", 0, 4) !== "glTF") throw new Error("not a GLB");
  const jsonLen = buf.readUInt32LE(12);
  const json = JSON.parse(buf.toString("utf8", 20, 20 + jsonLen));
  const rest = buf.subarray(20 + jsonLen); // BIN chunk (header soho), oporibortito
  return { json, rest };
}

function writeGlb(json, rest) {
  let text = JSON.stringify(json);
  text += " ".repeat((4 - (Buffer.byteLength(text) % 4)) % 4); // 4-byte align (space diye)
  const jsonBuf = Buffer.from(text);
  const header = Buffer.alloc(20);
  header.write("glTF", 0);
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(20 + jsonBuf.length + rest.length, 8);
  header.writeUInt32LE(jsonBuf.length, 12);
  header.writeUInt32LE(0x4e4f534a, 16); // "JSON"
  return Buffer.concat([header, jsonBuf, rest]);
}

// key: number = index, "name_" (shesh e _) = prefix, nahole exact name
const matches = (key, mat, i) =>
  /^\d+$/.test(key) ? Number(key) === i : key.endsWith("_") ? (mat.name ?? "").startsWith(key) : mat.name === key;

for (const [file, rules] of Object.entries(TUNING)) {
  const url = new URL(file, DIR);
  const { json, rest } = readGlb(readFileSync(url));
  const log = [];

  (json.materials ?? []).forEach((mat, i) => {
    const pbr = (mat.pbrMetallicRoughness ??= {});
    const before = pbr.roughnessFactor ?? 1;
    for (const [key, rough] of Object.entries(rules)) {
      if (matches(key, mat, i)) pbr.roughnessFactor = rough;
    }
    pbr.metallicFactor = 0;
    let note = "";
    if (mat.extensions?.[CLEARCOAT]) {
      delete mat.extensions[CLEARCOAT];
      if (!Object.keys(mat.extensions).length) delete mat.extensions;
      note = " (clearcoat removed)";
    }
    if (before !== pbr.roughnessFactor || note) {
      log.push(`${mat.name || `#${i}`}: ${before} -> ${pbr.roughnessFactor}${note}`);
    }
  });

  // kono material e clearcoat na thakle extension list theke-o baad
  for (const list of ["extensionsUsed", "extensionsRequired"]) {
    if (json[list]) {
      json[list] = json[list].filter((e) => e !== CLEARCOAT);
      if (!json[list].length) delete json[list];
    }
  }

  writeFileSync(url, writeGlb(json, rest));
  console.log(`${file}\n  ${log.length ? log.join("\n  ") : "already tuned"}`);
}
