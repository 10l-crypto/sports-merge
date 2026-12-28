import * as THREE from './vendor/three.module.min.js';

const INK_COLOR = 0x141236;

// Extensible cosmetic 3D Arena Skin overrides (future F2P cosmetic shop hook!)
const SKIN_OVERRIDES = {
  default: {},
  // Example skins ready for later unlock:
  // 'bowling:midnight': { skyTop: '#060312', skyBot: '#1d0d3d', laneTint: 0x3b82f6, neonA: 0xff00aa, neonB: 0x00ffff },
};

function makeToonGradient() {
  const data = new Uint8Array([
    108, 108, 108, 255,
    188, 188, 188, 255,
    255, 255, 255, 255,
  ]);
  const tex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

function makeCanvasTex(w, h, drawFn, repeatX = 1, repeatY = 1) {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const ctx = cv.getContext('2d');
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  return tex;
}

function makeSkyDome(topHex, midHex, botHex, stars = false) {
  const tex = makeCanvasTex(256, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, topHex);
    g.addColorStop(0.54, midHex);
    g.addColorStop(1, botHex);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    if (stars) {
      for (let i = 0; i < 90; i++) {
        const sx = (i * 79) % w;
        const sy = (i * 43) % (h * 0.56);
        const sr = 0.8 + (i % 3) * 0.6;
        ctx.fillStyle = i % 5 === 0 ? '#ffe680' : 'rgba(255,255,255,0.85)';
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });
  const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false });
  return new THREE.Mesh(new THREE.SphereGeometry(85, 24, 16), mat);
}

function makeMeshNetTex(lineCol = 'rgba(255,255,255,0.88)', cells = 12) {
  return makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = lineCol;
    ctx.lineWidth = 4;
    const step = w / cells;
    for (let i = 0; i <= cells; i++) {
      ctx.beginPath(); ctx.moveTo(i * step, 0); ctx.lineTo(i * step, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * step); ctx.lineTo(w, i * step); ctx.stroke();
    }
  });
}

function makeCloudGroup(toonMat) {
  const g = new THREE.Group();
  const cMat = toonMat(0xffffff);
  const puffs = [[0, 0, 0, 1.05], [-0.95, -0.18, 0.1, 0.72], [0.95, -0.12, -0.05, 0.78], [0.3, 0.42, 0.05, 0.65]];
  for (const [x, y, z, r] of puffs) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), cMat);
    m.position.set(x, y, z);
    g.add(m);
  }
  return g;
}

function makeStageHelpers(gradientMap) {
  const outlineMat = new THREE.MeshBasicMaterial({ color: INK_COLOR, side: THREE.BackSide });
  const toonMat = (color, opts = {}) => new THREE.MeshToonMaterial({ color, gradientMap, ...opts });
  const addOutlined = (parent, geo, mat, outlineScale = 1.045, castShadow = true, receiveShadow = true) => {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = receiveShadow;
    if (outlineScale > 1) {
      const out = new THREE.Mesh(geo, outlineMat);
      out.scale.setScalar(outlineScale);
      mesh.add(out);
    }
    parent.add(mesh);
    return mesh;
  };
  const addBasicLights = (group, opts = {}) => {
    const hemi = new THREE.HemisphereLight(opts.sky || 0xdff4ff, opts.ground || 0x2e3b4e, opts.hemiInt ?? 1.05);
    group.add(hemi);
    const sun = new THREE.DirectionalLight(opts.sunColor || 0xfff8e7, opts.sunInt ?? 1.45);
    sun.position.set(opts.sunPos?.[0] ?? 9, opts.sunPos?.[1] ?? 18, opts.sunPos?.[2] ?? 11);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 55;
    sun.shadow.camera.left = -16;
    sun.shadow.camera.right = 16;
    sun.shadow.camera.top = 16;
    sun.shadow.camera.bottom = -16;
    sun.shadow.bias = -0.001;
    group.add(sun);
    if (opts.rimColor) {
      const rim = new THREE.DirectionalLight(opts.rimColor, opts.rimInt ?? 0.65);
      rim.position.set(-10, 9, -12);
      group.add(rim);
    }
    return { hemi, sun };
  };
  const addStadiumBowl = (group, opts = {}) => {
    const rowColors = opts.rows || [0x2563eb, 0xef4444, 0xfacc15, 0x1e3a8a];
    const radiusBase = opts.radius ?? 16.5;
    const levels = opts.levels ?? 3;
    for (let lv = 0; lv < levels; lv++) {
      const r = radiusBase + lv * 2.4;
      const y = 0.8 + lv * 2.15;
      const geo = new THREE.CylinderGeometry(r + 1.0, r, 1.9, 28, 1, true, Math.PI * 0.62, Math.PI * 0.76);
      const colTex = makeCanvasTex(256, 64, (ctx, w, h) => {
        const bg = '#' + rowColors[lv % rowColors.length].toString(16).padStart(6, '0');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);
        // Bleacher seat bands & crowd dots
        for (let ry = 8; ry < h; ry += 14) {
          ctx.fillStyle = 'rgba(15,23,42,0.22)';
          ctx.fillRect(0, ry, w, 3);
        }
        const crowd = ['#fff8eb', '#fde047', '#38bdf8', '#fb7185', '#4ade80'];
        for (let i = 0; i < 120; i++) {
          ctx.fillStyle = crowd[i % crowd.length];
          ctx.fillRect((i * 19) % w, 6 + ((i * 13) % (h - 14)), 4, 6);
        }
      });
      const mat = new THREE.MeshToonMaterial({ map: colTex, gradientMap, side: THREE.BackSide });
      const tier = new THREE.Mesh(geo, mat);
      tier.position.set(0, y, -3.5);
      group.add(tier);
      // Concrete deck cap
      const cap = new THREE.Mesh(
        new THREE.TorusGeometry(r + 0.55, 0.18, 6, 36, Math.PI * 0.78),
        toonMat(opts.trim || 0xf1f5f9),
      );
      cap.rotation.x = Math.PI / 2;
      cap.rotation.z = Math.PI * 0.61;
      cap.position.set(0, y + 0.95, -3.5);
      group.add(cap);
    }
  };
  const addLightTower = (group, x, z, h = 13.5, col = 0xfff8cc) => {
    const pole = addOutlined(group, new THREE.CylinderGeometry(0.18, 0.28, h, 8), toonMat(0x475569), 1.08);
    pole.position.set(x, h / 2, z);
    const head = addOutlined(group, new THREE.BoxGeometry(2.8, 1.35, 0.45), toonMat(0x1e293b), 1.05);
    head.position.set(x, h, z);
    head.lookAt(0, 1.5, 0);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(2.45, 1.05), new THREE.MeshBasicMaterial({ color: col }));
    glow.position.z = 0.24;
    head.add(glow);
  };
  return { toonMat, addOutlined, addBasicLights, addStadiumBowl, addLightTower };
}

// -------------------------------------------------------------
// 11 Real 3D Cel-Shaded Sports Arena Builders
// -------------------------------------------------------------
function buildPingPong(h) {
  const g = new THREE.Group();
  g.add(makeSkyDome('#2a1d17', '#5c3422', '#261712'));
  h.addBasicLights(g, { sky: 0xffd7a8, ground: 0x3b2316, hemiInt: 0.95, sunColor: 0xffe4b5, sunInt: 1.4, sunPos: [4, 14, 8] });

  // Warm arcade hardwood floor
  const floorTex = makeCanvasTex(256, 256, (ctx, w, h2) => {
    ctx.fillStyle = '#a86434'; ctx.fillRect(0, 0, w, h2);
    for (let y = 0; y < h2; y += 32) {
      ctx.fillStyle = (y / 32) % 2 === 0 ? '#b76e3b' : '#9c5a2c';
      ctx.fillRect(0, y, w, 30);
      ctx.fillStyle = '#5c3116'; ctx.fillRect(0, y + 30, w, 2);
    }
  }, 6, 6);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(42, 42), h.toonMat(0xffffff, { map: floorTex }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; g.add(floor);

  // Cozy back & side rec-room walls
  const wallTex = makeCanvasTex(256, 256, (ctx, w, h2) => {
    ctx.fillStyle = '#f2a45a'; ctx.fillRect(0, 0, w, h2 * 0.65);
    ctx.fillStyle = '#6b3a22'; ctx.fillRect(0, h2 * 0.65, w, h2 * 0.35);
    ctx.fillStyle = '#3b1e10'; ctx.fillRect(0, h2 * 0.65 - 6, w, 10);
    for (let x = 0; x < w; x += 64) {
      ctx.fillStyle = 'rgba(70,30,10,0.28)'; ctx.fillRect(x, 0, 5, h2);
    }
  }, 3, 1);
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(34, 14), h.toonMat(0xffffff, { map: wallTex }));
  backWall.position.set(0, 7, -11.5); backWall.receiveShadow = true; g.add(backWall);

  // Giant mounted crossed paddles on back wall
  for (const [px, rot, col] of [[-2.4, -0.45, 0xef4444], [2.4, 0.45, 0x1e293b]]) {
    const pad = new THREE.Group(); pad.position.set(px, 6.2, -11.1); pad.rotation.z = rot;
    const face = h.addOutlined(pad, new THREE.CylinderGeometry(1.15, 1.15, 0.16, 24), h.toonMat(col), 1.06);
    face.rotation.x = Math.PI / 2;
    const grip = h.addOutlined(pad, new THREE.BoxGeometry(0.42, 1.4, 0.18), h.toonMat(0xc88c4b), 1.06);
    grip.position.y = -1.5;
    g.add(pad);
  }

  // Hero 3D Blue Tournament Table
  const tableTex = makeCanvasTex(512, 768, (ctx, w, h2) => {
    ctx.fillStyle = '#1d5bd6'; ctx.fillRect(0, 0, w, h2);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 14; ctx.strokeRect(12, 12, w - 24, h2 - 24);
    ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(w / 2, 12); ctx.lineTo(w / 2, h2 - 12); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fillRect(0, h2 * 0.48, w, h2 * 0.04);
  });
  const top = h.addOutlined(g, new THREE.BoxGeometry(8.2, 0.36, 13.0), h.toonMat(0xffffff, { map: tableTex }), 1.02);
  top.position.set(0, 2.35, -1.6);
  const apron = h.addOutlined(g, new THREE.BoxGeometry(7.6, 0.45, 12.2), h.toonMat(0x0f172a), 1.02);
  apron.position.set(0, 1.98, -1.6);
  for (const [lx, lz] of [[-3.4, -7.2], [3.4, -7.2], [-3.4, 4.0], [3.4, 4.0]]) {
    const leg = h.addOutlined(g, new THREE.BoxGeometry(0.42, 2.0, 0.42), h.toonMat(0x1e293b), 1.05);
    leg.position.set(lx, 1.0, lz);
  }

  // 3D Net & posts across center of table
  const netMat = new THREE.MeshBasicMaterial({ map: makeMeshNetTex('rgba(255,255,255,0.9)', 14), transparent: true, side: THREE.DoubleSide });
  const net = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 0.82), netMat);
  net.position.set(0, 2.94, -1.8); g.add(net);
  const band = h.addOutlined(g, new THREE.BoxGeometry(8.65, 0.1, 0.08), h.toonMat(0xffffff), 1.04);
  band.position.set(0, 3.36, -1.8);
  for (const px of [-4.35, 4.35]) {
    const post = h.addOutlined(g, new THREE.CylinderGeometry(0.11, 0.11, 1.05, 10), h.toonMat(0x0f172a), 1.12);
    post.position.set(px, 2.96, -1.8);
  }

  // 3 Swinging 3D Edison pendant bulbs
  const lamps = [];
  for (const [i, lx] of [-3.4, 0, 3.4].entries()) {
    const pivot = new THREE.Group(); pivot.position.set(lx, 11.5, -2.5 - (i === 1 ? 1.0 : 0));
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 3.3, 6), new THREE.MeshBasicMaterial({ color: 0x1e1b4b }));
    cord.position.y = -1.65; pivot.add(cord);
    const shade = h.addOutlined(pivot, new THREE.ConeGeometry(0.85, 0.65, 16, 1, true), h.toonMat(0x272c3f, { side: THREE.DoubleSide }), 1.06, false, false);
    shade.position.y = -3.45;
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffe082 }));
    bulb.position.y = -3.65; pivot.add(bulb);
    const pt = new THREE.PointLight(0xffb74d, 14, 14, 1.5); pt.position.y = -3.9; pivot.add(pt);
    g.add(pivot); lamps.push(pivot);
  }

  return {
    group: g,
    fog: new THREE.Fog('#3e2418', 18, 48),
    update: (t, pulse) => {
      lamps.forEach((l, i) => {
        l.rotation.z = Math.sin(t * 1.15 + i * 1.7) * (0.045 + pulse * 0.05);
      });
    },
  };
}

function buildGolf(h) {
  const g = new THREE.Group();
  g.add(makeSkyDome('#0ea5e9', '#7dd3fc', '#e0f2fe'));
  h.addBasicLights(g, { sky: 0xbfe9ff, ground: 0x2e7d32, hemiInt: 1.1, sunColor: 0xfffce0, sunInt: 1.55, sunPos: [10, 20, 8] });

  // Striped rolling fairway terrain
  const turfTex = makeCanvasTex(256, 256, (ctx, w, h2) => {
    for (let y = 0; y < h2; y += 32) {
      ctx.fillStyle = (y / 32) % 2 === 0 ? '#2ec44f' : '#3ad960';
      ctx.fillRect(0, y, w, 32);
    }
  }, 5, 5);
  const terrainGeo = new THREE.PlaneGeometry(58, 52, 28, 28);
  terrainGeo.rotateX(-Math.PI / 2);
  const pos = terrainGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    let y = Math.sin(x * 0.14) * 0.45 + Math.cos(z * 0.16) * 0.35;
    if (z < -6) y += (-6 - z) * 0.18;
    // Flatten putting green center
    const d = Math.hypot(x - 0.8, z + 3.8);
    if (d < 5.5) y = THREE.MathUtils.lerp(0.15, y, Math.max(0, (d - 2.2) / 3.3));
    pos.setY(i, y);
  }
  terrainGeo.computeVertexNormals();
  const terrain = new THREE.Mesh(terrainGeo, h.toonMat(0xffffff, { map: turfTex }));
  terrain.receiveShadow = true; g.add(terrain);

  // Sand bunker
  const bunker = h.addOutlined(g, new THREE.CylinderGeometry(2.5, 2.7, 0.25, 24), h.toonMat(0xfde68a), 1.03, false, true);
  bunker.scale.set(1.25, 1, 0.65); bunker.position.set(-4.0, 0.08, -2.5);

  // Putting green + cup
  const green = new THREE.Mesh(new THREE.CylinderGeometry(5.0, 5.2, 0.12, 32), h.toonMat(0x4ade80));
  green.position.set(0.8, 0.14, -4.0); green.receiveShadow = true; g.add(green);
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.16, 16), new THREE.MeshBasicMaterial({ color: 0x0f172a }));
  cup.position.set(1.8, 0.18, -4.2); g.add(cup);

  // Hero 3D Flagstick & waving pennant
  const pole = h.addOutlined(g, new THREE.CylinderGeometry(0.08, 0.08, 6.2, 10), h.toonMat(0xffffff), 1.14);
  pole.position.set(1.8, 3.2, -4.2);
  const flagPivot = new THREE.Group(); flagPivot.position.set(1.8, 5.6, -4.2);
  const flagTex = makeCanvasTex(160, 100, (ctx, w, h2) => {
    ctx.fillStyle = '#ff3366'; ctx.fillRect(0, 0, w, h2);
    ctx.fillStyle = '#ffffff'; ctx.font = '900 48px Archivo, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('18', w * 0.44, h2 / 2);
  });
  const flagGeo = new THREE.PlaneGeometry(2.1, 1.25, 8, 2);
  flagGeo.translate(1.05, 0, 0);
  const flagMesh = new THREE.Mesh(flagGeo, h.toonMat(0xffffff, { map: flagTex, side: THREE.DoubleSide }));
  flagPivot.add(flagMesh); g.add(flagPivot);

  // Stylized cel trees framing the fairway
  for (const [tx, tz, sc] of [[-9.5, -9, 1.2], [-6.8, -11.5, 0.95], [8.5, -9.5, 1.3], [11.2, -7.2, 1.0], [5.8, -12.5, 1.1]]) {
    const tr = new THREE.Group(); tr.position.set(tx, 0.9, tz); tr.scale.setScalar(sc);
    const trunk = h.addOutlined(tr, new THREE.CylinderGeometry(0.28, 0.4, 2.2, 8), h.toonMat(0x7c4a2d), 1.06);
    trunk.position.y = 1.1;
    const crown = h.addOutlined(tr, new THREE.IcosahedronGeometry(1.75, 1), h.toonMat(0x16a34a), 1.045);
    crown.position.y = 3.1;
    g.add(tr);
  }

  // Drifting 3D clouds
  const clouds = [];
  for (const [i, [cx, cy, cz, sc]] of [[-6, 11.5, -18, 1.35], [5.5, 13.0, -22, 1.6], [1.2, 9.8, -16, 1.0]].entries()) {
    const cl = makeCloudGroup(h.toonMat); cl.position.set(cx, cy, cz); cl.scale.setScalar(sc);
    g.add(cl); clouds.push({ m: cl, baseX: cx, spd: 0.45 + i * 0.16 });
  }

  return {
    group: g,
    fog: new THREE.Fog('#c8eeff', 22, 62),
    update: (t, pulse) => {
      const fPos = flagGeo.attributes.position;
      for (let i = 0; i < fPos.count; i++) {
        const fx = fPos.getX(i);
        fPos.setZ(i, Math.sin(t * (5 + pulse * 8) - fx * 2.4) * (0.08 + pulse * 0.12) * fx);
      }
      fPos.needsUpdate = true;
      clouds.forEach((c) => { c.m.position.x = ((c.baseX + t * c.spd + 16) % 32) - 16; });
    },
  };
}

function buildTennis(h) {
  const g = new THREE.Group();
  g.add(makeSkyDome('#0284c7', '#38bdf8', '#dbeafe'));
  h.addBasicLights(g, { sky: 0xd0efff, ground: 0xb45309, hemiInt: 1.05, sunColor: 0xfff8e1, sunInt: 1.5, sunPos: [10, 18, 10] });

  // Terracotta outer apron + Electric blue inner court
  const apron = new THREE.Mesh(new THREE.PlaneGeometry(42, 38), h.toonMat(0xc2410c));
  apron.rotation.x = -Math.PI / 2; apron.receiveShadow = true; g.add(apron);

  const courtTex = makeCanvasTex(512, 768, (ctx, w, h2) => {
    ctx.fillStyle = '#1d4ed8'; ctx.fillRect(0, 0, w, h2);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 10;
    ctx.strokeRect(20, 20, w - 40, h2 - 40);
    ctx.strokeRect(72, 20, w - 144, h2 - 40);
    ctx.beginPath(); ctx.moveTo(72, h2 * 0.25); ctx.lineTo(w - 72, h2 * 0.25); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(72, h2 * 0.75); ctx.lineTo(w - 72, h2 * 0.75); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(w / 2, h2 * 0.25); ctx.lineTo(w / 2, h2 * 0.75); ctx.stroke();
  });
  const court = new THREE.Mesh(new THREE.PlaneGeometry(11.4, 17.5), h.toonMat(0xffffff, { map: courtTex }));
  court.rotation.x = -Math.PI / 2; court.position.set(0, 0.03, -2.5); court.receiveShadow = true; g.add(court);

  // 3D Net + White Headband + Posts + Center Strap
  const netMat = new THREE.MeshBasicMaterial({ map: makeMeshNetTex('rgba(241,245,249,0.92)', 18), transparent: true, side: THREE.DoubleSide });
  const net = new THREE.Mesh(new THREE.PlaneGeometry(12.8, 1.35), netMat);
  net.position.set(0, 0.72, -3.2); g.add(net);
  const tape = h.addOutlined(g, new THREE.BoxGeometry(12.85, 0.14, 0.09), h.toonMat(0xffffff), 1.04);
  tape.position.set(0, 1.4, -3.2);
  const strap = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.4, 0.1), h.toonMat(0xffffff));
  strap.position.set(0, 0.72, -3.2); g.add(strap);
  for (const px of [-6.45, 6.45]) {
    const post = h.addOutlined(g, new THREE.CylinderGeometry(0.14, 0.16, 1.62, 10), h.toonMat(0x0f172a), 1.08);
    post.position.set(px, 0.81, -3.2);
  }

  // Umpire chair on right
  const chair = new THREE.Group(); chair.position.set(7.6, 0, -3.2);
  for (const [lx, lz] of [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]]) {
    const leg = h.addOutlined(chair, new THREE.CylinderGeometry(0.06, 0.06, 3.0, 8), h.toonMat(0x334155), 1.1);
    leg.position.set(lx, 1.5, lz);
  }
  const seat = h.addOutlined(chair, new THREE.BoxGeometry(1.15, 0.18, 1.05), h.toonMat(0xf97316), 1.05);
  seat.position.set(0, 3.0, 0);
  const back = h.addOutlined(chair, new THREE.BoxGeometry(1.15, 0.85, 0.16), h.toonMat(0x1e3a8a), 1.05);
  back.position.set(0, 3.45, -0.46);
  g.add(chair);

  h.addStadiumBowl(g, { rows: [0x1e3a8a, 0xea580c, 0x0f172a], radius: 15.5, levels: 3 });
  h.addLightTower(g, -11.5, -14.5, 13.0);
  h.addLightTower(g, 11.5, -14.5, 13.0);

  return {
    group: g,
    fog: new THREE.Fog('#9bd8fb', 24, 62),
    update: (t, pulse) => {
      net.position.y = 0.72 + Math.sin(t * 14) * pulse * 0.03;
    },
  };
}

function buildBaseball(h) {
  const g = new THREE.Group();
  g.add(makeSkyDome('#0f172a', '#312e81', '#fb923c', true));
  h.addBasicLights(g, { sky: 0x93c5fd, ground: 0x78350f, hemiInt: 0.9, sunColor: 0xffe4b5, sunInt: 1.45, sunPos: [-8, 16, 12], rimColor: 0x60a5fa, rimInt: 0.65 });

  // Lush outfield grass
  const grass = new THREE.Mesh(new THREE.PlaneGeometry(52, 48), h.toonMat(0x16a34a));
  grass.rotation.x = -Math.PI / 2; grass.receiveShadow = true; g.add(grass);

  // Clay diamond infield
  const infield = new THREE.Mesh(new THREE.CircleGeometry(9.2, 4), h.toonMat(0xd98a4a));
  infield.rotation.x = -Math.PI / 2; infield.rotation.z = Math.PI / 4;
  infield.position.set(0, 0.03, -2.2); infield.receiveShadow = true; g.add(infield);

  const innerGrass = new THREE.Mesh(new THREE.CircleGeometry(5.6, 4), h.toonMat(0x22c55e));
  innerGrass.rotation.x = -Math.PI / 2; innerGrass.rotation.z = Math.PI / 4;
  innerGrass.position.set(0, 0.05, -2.2); innerGrass.receiveShadow = true; g.add(innerGrass);

  // Raised pitcher's mound & rubber
  const mound = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2.2, 0.36, 20), h.toonMat(0xc97b3e));
  mound.position.set(0, 0.18, -2.2); mound.receiveShadow = true; g.add(mound);
  const rubber = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.25), h.toonMat(0xffffff));
  rubber.position.set(0, 0.38, -2.2); g.add(rubber);

  // 3 Base bags
  for (const [bx, bz] of [[0, -8.4], [-6.1, -2.2], [6.1, -2.2]]) {
    const bag = h.addOutlined(g, new THREE.BoxGeometry(0.7, 0.14, 0.7), h.toonMat(0xffffff), 1.08);
    bag.rotation.y = Math.PI / 4; bag.position.set(bx, 0.1, bz);
  }

  // Green Monster outfield wall + yellow Home Run trim + 325 markers
  const wallTex = makeCanvasTex(512, 160, (ctx, w, h2) => {
    ctx.fillStyle = '#15803d'; ctx.fillRect(0, 0, w, h2);
    ctx.fillStyle = '#facc15'; ctx.fillRect(0, 0, w, 14);
    ctx.fillStyle = '#14532d'; ctx.fillRect(w * 0.36, 36, w * 0.28, h2 - 52);
    ctx.strokeStyle = '#fef3c7'; ctx.lineWidth = 4; ctx.strokeRect(w * 0.36, 36, w * 0.28, h2 - 52);
    ctx.fillStyle = '#fde047'; ctx.font = '900 22px Archivo, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('HOME  0 - 0  AWAY', w * 0.5, 68);
    ctx.fillStyle = '#fff8eb'; ctx.font = '900 32px Archivo, sans-serif'; ctx.fillText('PLAY BALL!', w * 0.5, 112);
    ctx.font = '900 26px Archivo, sans-serif'; ctx.fillStyle = '#fef08a';
    ctx.fillText('325', 60, 62); ctx.fillText('325', w - 60, 62);
  });
  const wall = h.addOutlined(g, new THREE.CylinderGeometry(16.5, 16.5, 4.6, 28, 1, true, Math.PI * 0.68, Math.PI * 0.64),
    h.toonMat(0xffffff, { map: wallTex, side: THREE.BackSide }), 1.0, false, true);
  wall.position.set(0, 2.3, -1.5);

  h.addStadiumBowl(g, { rows: [0x1e3a5f, 0x0f766e, 0x1e293b], radius: 17.5, levels: 2, trim: 0xfde047 });
  for (const [lx, lz] of [[-12, -14], [-4.5, -17], [4.5, -17], [12, -14]]) {
    h.addLightTower(g, lx, lz, 14.0, 0xfff3c4);
  }

  return { group: g, fog: new THREE.Fog('#2b2459', 24, 65), update: () => {} };
}

function buildEightball(h) {
  const g = new THREE.Group();
  g.add(makeSkyDome('#0f1122', '#1f1629', '#090910'));
  h.addBasicLights(g, { sky: 0xffd59e, ground: 0x1b120d, hemiInt: 0.72, sunColor: 0xffe4b5, sunInt: 1.0, sunPos: [0, 12, 8] });

  // Warm wood floor & lounge back wall
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), h.toonMat(0x3a241b));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; g.add(floor);
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(32, 14), h.toonMat(0x2d1b15));
  backWall.position.set(0, 7, -12.5); g.add(backWall);

  // Subtle neon Shibuya window glow
  const winGlow = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 4.2), new THREE.MeshBasicMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.25 }));
  winGlow.position.set(-7.5, 5.6, -12.3); g.add(winGlow);

  // Giant Emerald Baize Pool Table
  const baizeTex = makeCanvasTex(256, 384, (ctx, w, h2) => {
    const gr = ctx.createRadialGradient(w / 2, h2 * 0.45, 20, w / 2, h2 / 2, h2 * 0.65);
    gr.addColorStop(0, '#14a373'); gr.addColorStop(1, '#0b6647');
    ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h2);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, h2 * 0.72); ctx.lineTo(w, h2 * 0.72); ctx.stroke();
  });
  const felt = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.35, 14.5), h.toonMat(0xffffff, { map: baizeTex }));
  felt.position.set(0, 2.2, -2.0); felt.receiveShadow = true; g.add(felt);

  // Beveled Mahogany Rails
  const woodMat = h.toonMat(0x6b2f17);
  for (const [rx, rz, rw, rd] of [[-4.75, -2.0, 0.85, 15.8], [4.75, -2.0, 0.85, 15.8], [0, -9.45, 10.35, 0.85], [0, 5.45, 10.35, 0.85]]) {
    const rail = h.addOutlined(g, new THREE.BoxGeometry(rw, 0.72, rd), woodMat, 1.03);
    rail.position.set(rx, 2.38, rz);
  }
  // 6 Recessed Pockets
  for (const [px, pz] of [[-4.35, -8.9], [4.35, -8.9], [-4.35, -2.0], [4.35, -2.0], [-4.35, 4.9], [4.35, 4.9]]) {
    const pk = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.45, 16), new THREE.MeshBasicMaterial({ color: 0x050708 }));
    pk.position.set(px, 2.52, pz); g.add(pk);
  }

  // 2 Hanging Brass & Emerald Tiffany Billiard Lamps
  const lamps = [];
  for (const lz of [-0.5, -5.0]) {
    const pv = new THREE.Group(); pv.position.set(0, 11.2, lz);
    const bar = h.addOutlined(pv, new THREE.BoxGeometry(5.6, 0.14, 0.14), h.toonMat(0xeab308), 1.08, false, false);
    bar.position.y = -3.4;
    for (const sx of [-1.8, 1.8]) {
      const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 3.4, 6), new THREE.MeshBasicMaterial({ color: 0xca8a04 }));
      chain.position.set(sx, -1.7, 0); pv.add(chain);
      const shade = h.addOutlined(pv, new THREE.ConeGeometry(1.15, 0.9, 16, 1, true), h.toonMat(0x15803d, { side: THREE.DoubleSide }), 1.05, false, false);
      shade.position.set(sx, -3.85, 0);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff3b0 }));
      bulb.position.set(sx, -4.05, 0); pv.add(bulb);
    }
    const pt = new THREE.PointLight(0xffd580, 22, 16, 1.4); pt.position.y = -4.2; pv.add(pt);
    g.add(pv); lamps.push(pv);
  }

  return {
    group: g,
    fog: new THREE.Fog('#161221', 16, 44),
    update: (t, pulse) => {
      lamps.forEach((l, i) => { l.rotation.z = Math.sin(t * 0.95 + i * 2.1) * (0.032 + pulse * 0.04); });
    },
  };
}

function buildBowling(h, state) {
  const g = new THREE.Group();
  g.add(makeSkyDome('#070b21', '#171d4d', '#0b0e28', true));
  h.addBasicLights(g, { sky: 0x67e8f9, ground: 0x1e1b4b, hemiInt: 0.9, sunColor: 0xfff3e0, sunInt: 1.05, sunPos: [5, 13, 10], rimColor: 0xff3366, rimInt: 0.85 });

  // Oiled Maple Lane with crisp planks & arrows
  const laneTex = makeCanvasTex(256, 512, (ctx, w, h2) => {
    for (let x = 0; x < w; x += 16) {
      ctx.fillStyle = (x / 16) % 2 === 0 ? '#e3a857' : '#d69745';
      ctx.fillRect(x, 0, 15, h2);
      ctx.fillStyle = 'rgba(110,55,15,0.22)'; ctx.fillRect(x + 15, 0, 1, h2);
    }
    // Targeting arrows
    ctx.fillStyle = '#5a2b0d';
    for (let i = -2; i <= 2; i++) {
      const ax = w / 2 + i * 36, ay = h2 * 0.56 + Math.abs(i) * 18;
      ctx.beginPath(); ctx.moveTo(ax, ay - 22); ctx.lineTo(ax - 9, ay + 8); ctx.lineTo(ax + 9, ay + 8); ctx.closePath(); ctx.fill();
    }
  }, 1, 2);
  const lane = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.35, 22), h.toonMat(0xffffff, { map: laneTex }));
  lane.position.set(0, 0.15, -3.5); lane.receiveShadow = true; g.add(lane);

  // Dark gutters & glowing neon rails
  for (const sx of [-1, 1]) {
    const gut = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.2, 22), h.toonMat(0x0b0f1e));
    gut.position.set(sx * 3.65, 0.04, -3.5); g.add(gut);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 22), new THREE.MeshBasicMaterial({ color: sx < 0 ? 0x00e5ff : 0xff3366 }));
    rail.position.set(sx * 4.3, 0.28, -3.5); g.add(rail);
  }
  // Adjacent flanking lanes for boutique alley depth
  for (const sx of [-1, 1]) {
    const sideLane = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.3, 22), h.toonMat(0x9c6d39, { map: laneTex }));
    sideLane.position.set(sx * 7.4, 0.12, -3.5); sideLane.receiveShadow = true; g.add(sideLane);
  }

  // 3 Glowing Cyan Neon Pin-Bay Arches
  for (const ax of [-7.4, 0, 7.4]) {
    const arch = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.2, 10, 28, Math.PI), new THREE.MeshBasicMaterial({ color: ax === 0 ? 0x00e5ff : 0x38bdf8 }));
    arch.position.set(ax, 0.35, -10.8); g.add(arch);
    const cave = new THREE.Mesh(new THREE.CircleGeometry(2.75, 24, 0, Math.PI), new THREE.MeshBasicMaterial({ color: 0x050816 }));
    cave.position.set(ax, 0.35, -11.0); g.add(cave);
  }

  // 10 REAL 3D LatheGeometry Bowling Pins (scatter & tumble on Strike/Merge!)
  const pinPts = [
    new THREE.Vector2(0, 0), new THREE.Vector2(0.18, 0), new THREE.Vector2(0.28, 0.42),
    new THREE.Vector2(0.25, 0.85), new THREE.Vector2(0.13, 1.18), new THREE.Vector2(0.14, 1.38),
    new THREE.Vector2(0.2, 1.56), new THREE.Vector2(0.15, 1.72), new THREE.Vector2(0, 1.76),
  ];
  const pinGeo = new THREE.LatheGeometry(pinPts, 14);
  const pinTex = makeCanvasTex(32, 128, (ctx, w, h2) => {
    ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, w, h2);
    ctx.fillStyle = '#ff3366'; ctx.fillRect(0, h2 * 0.26, w, 9); ctx.fillRect(0, h2 * 0.38, w, 9);
  });
  const pinMat = h.toonMat(0xffffff, { map: pinTex });
  const pins = [];
  const rows = [
    [[0, -7.0]],
    [[-0.45, -7.8], [0.45, -7.8]],
    [[-0.9, -8.6], [0, -8.6], [0.9, -8.6]],
    [[-1.35, -9.4], [-0.45, -9.4], [0.45, -9.4], [1.35, -9.4]],
  ];
  rows.forEach((row) => row.forEach(([px, pz]) => {
    const p = h.addOutlined(g, pinGeo, pinMat, 1.07);
    p.position.set(px, 0.32, pz);
    pins.push({
      mesh: p, bx: px, bz: pz,
      vx: 0, vy: 0, vz: 0, rx: 0, rz: 0,
    });
  }));

  // Overhead 3D Suspended Jumbotron LED Video Wall (live CanvasTexture!)
  const ledFrame = h.addOutlined(g, new THREE.BoxGeometry(8.9, 3.35, 0.42), h.toonMat(0x0b0d21), 1.025, false, false);
  ledFrame.position.set(0, 5.75, -8.5);
  const neonRim = new THREE.Mesh(new THREE.BoxGeometry(9.06, 3.5, 0.32), new THREE.MeshBasicMaterial({ color: 0xff3366 }));
  neonRim.position.set(0, 5.75, -8.56); g.add(neonRim);
  const ledScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(8.55, 3.05),
    new THREE.MeshBasicMaterial({ color: 0xffffff }),
  );
  ledScreen.position.set(0, 5.75, -8.28);
  g.add(ledScreen);
  state.bowlingLedMesh = ledScreen;
  if (state.ledTex) ledScreen.material.map = state.ledTex;

  // Ceiling struts holding jumbotron
  for (const sx of [-3.4, 3.4]) {
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 5.5, 8), h.toonMat(0x1e293b));
    strut.position.set(sx, 10.1, -8.5); g.add(strut);
  }
  // Soaring curved Tokyo skylight ribs overhead
  for (let i = 0; i < 4; i++) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(13.0, 0.22, 8, 28, Math.PI), h.toonMat(0x1e224a));
    rib.position.set(0, 3.2, -1 - i * 4.5); g.add(rib);
  }

  let scatterTimer = 0;
  return {
    group: g,
    fog: new THREE.Fog('#0c102e', 18, 48),
    trigger: (tier, combo) => {
      if (tier >= 5 || combo >= 2) {
        scatterTimer = 1.65;
        pins.forEach((p, idx) => {
          const dir = p.bx === 0 ? (idx % 2 === 0 ? 1 : -1) : Math.sign(p.bx);
          p.vx = dir * (2.6 + Math.random() * 3.0);
          p.vy = 2.8 + Math.random() * 2.8;
          p.vz = -1.8 - Math.random() * 2.5;
          p.rx = (Math.random() - 0.5) * 9;
          p.rz = dir * -(4.5 + Math.random() * 5.0);
        });
      }
    },
    update: (t, pulse, dt) => {
      if (state.ledTex) state.ledTex.needsUpdate = true;
      neonRim.material.color.setHex(pulse > 0.35 ? 0x00e5ff : 0xff3366);
      if (scatterTimer > 0) {
        scatterTimer = Math.max(0, scatterTimer - dt);
        pins.forEach((p) => {
          if (scatterTimer > 0.55) {
            p.vy -= 11.5 * dt;
            p.mesh.position.x += p.vx * dt;
            p.mesh.position.y = Math.max(0.45, p.mesh.position.y + p.vy * dt);
            p.mesh.position.z += p.vz * dt;
            p.mesh.rotation.x += p.rx * dt;
            p.mesh.rotation.z += p.rz * dt;
          } else {
            const k = Math.min(1, dt * 8);
            p.mesh.position.x = THREE.MathUtils.lerp(p.mesh.position.x, p.bx, k);
            p.mesh.position.y = THREE.MathUtils.lerp(p.mesh.position.y, 0.32, k);
            p.mesh.position.z = THREE.MathUtils.lerp(p.mesh.position.z, p.bz, k);
            p.mesh.rotation.x = THREE.MathUtils.lerp(p.mesh.rotation.x, 0, k);
            p.mesh.rotation.z = THREE.MathUtils.lerp(p.mesh.rotation.z, 0, k);
          }
        });
      } else {
        pins.forEach((p, i) => {
          p.mesh.rotation.z = Math.sin(t * 2.2 + i) * 0.015 * (1 + pulse * 4);
        });
      }
    },
  };
}

function buildVolleyball(h) {
  const g = new THREE.Group();
  g.add(makeSkyDome('#0284c7', '#fb923c', '#fde68a'));
  h.addBasicLights(g, { sky: 0xffedd5, ground: 0xd97706, hemiInt: 1.05, sunColor: 0xffe0a3, sunInt: 1.55, sunPos: [9, 12, -6] });

  const sand = new THREE.Mesh(new THREE.PlaneGeometry(44, 18), h.toonMat(0xfcd34d));
  sand.rotation.x = -Math.PI / 2; sand.position.set(0, 0, 2); sand.receiveShadow = true; g.add(sand);
  // White court boundary tape
  const lines = new THREE.Mesh(new THREE.PlaneGeometry(10.8, 10.2), h.toonMat(0xfbbf24, {
    map: makeCanvasTex(256, 256, (ctx, w, h2) => {
      ctx.fillStyle = '#fcd34d'; ctx.fillRect(0, 0, w, h2);
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 10; ctx.strokeRect(10, 10, w - 20, h2 - 20);
    }),
  }));
  lines.rotation.x = -Math.PI / 2; lines.position.set(0, 0.03, -0.5); g.add(lines);

  // Animated 3D ocean waves
  const seaGeo = new THREE.PlaneGeometry(66, 28, 28, 14);
  seaGeo.rotateX(-Math.PI / 2);
  const sea = new THREE.Mesh(seaGeo, h.toonMat(0x06b6d4));
  sea.position.set(0, -0.05, -20); g.add(sea);

  // Glowing sun orb
  const sunOrb = new THREE.Mesh(new THREE.SphereGeometry(2.8, 20, 16), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
  sunOrb.position.set(7.5, 6.2, -32); g.add(sunOrb);

  // Yellow-taped beach volley net & striped antennas
  const net = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 2.0), new THREE.MeshBasicMaterial({ map: makeMeshNetTex('rgba(255,255,255,0.9)', 14), transparent: true, side: THREE.DoubleSide }));
  net.position.set(0, 2.6, -2.5); g.add(net);
  const topTape = h.addOutlined(g, new THREE.BoxGeometry(11.65, 0.22, 0.1), h.toonMat(0xfacc15), 1.04);
  topTape.position.set(0, 3.65, -2.5);
  const botTape = h.addOutlined(g, new THREE.BoxGeometry(11.65, 0.18, 0.1), h.toonMat(0xfacc15), 1.04);
  botTape.position.set(0, 1.55, -2.5);
  for (const px of [-5.85, 5.85]) {
    const pole = h.addOutlined(g, new THREE.CylinderGeometry(0.14, 0.16, 4.1, 10), h.toonMat(0x1e293b), 1.08);
    pole.position.set(px, 2.05, -2.5);
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.2, 8), h.toonMat(0xef4444));
    ant.position.set(px * 0.9, 4.2, -2.5); g.add(ant);
  }

  return {
    group: g,
    fog: new THREE.Fog('#fed7aa', 22, 60),
    update: (t) => {
      const p = seaGeo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        p.setY(i, Math.sin(t * 2.2 + p.getX(i) * 0.35 + p.getZ(i) * 0.45) * 0.32);
      }
      p.needsUpdate = true;
      seaGeo.computeVertexNormals();
    },
  };
}

function buildSoccer(h) {
  const g = new THREE.Group();
  g.add(makeSkyDome('#0ea5e9', '#38bdf8', '#d9f6ff'));
  h.addBasicLights(g, { sky: 0xd0f0ff, ground: 0x15803d, hemiInt: 1.08, sunColor: 0xfffce0, sunInt: 1.55, sunPos: [9, 20, 10] });

  // Mown emerald pitch with crisp white penalty box & arc
  const pitchTex = makeCanvasTex(512, 512, (ctx, w, h2) => {
    for (let y = 0; y < h2; y += 64) {
      ctx.fillStyle = (y / 64) % 2 === 0 ? '#22c55e' : '#32d46e';
      ctx.fillRect(0, y, w, 64);
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.lineWidth = 10;
    ctx.strokeRect(72, 20, w - 144, 180);
    ctx.strokeRect(156, 20, w - 312, 74);
    ctx.beginPath(); ctx.arc(w / 2, 185, 58, 0.25, Math.PI - 0.25); ctx.stroke();
    ctx.beginPath(); ctx.arc(w / 2, h2 - 30, 88, Math.PI, 0); ctx.stroke();
  });
  const pitch = new THREE.Mesh(new THREE.PlaneGeometry(36, 32), h.toonMat(0xffffff, { map: pitchTex }));
  pitch.rotation.x = -Math.PI / 2; pitch.position.set(0, 0, -1.5); pitch.receiveShadow = true; g.add(pitch);

  // HERO TRUE 3D BOX GOAL FRAME + Billowing 3D Mesh Net
  const postMat = h.toonMat(0xffffff);
  const goalW = 8.4, goalH = 3.6, goalD = 2.6, gz = -6.2;
  for (const sx of [-1, 1]) {
    const front = h.addOutlined(g, new THREE.CylinderGeometry(0.16, 0.16, goalH, 10), postMat, 1.12);
    front.position.set(sx * goalW / 2, goalH / 2, gz);
    const back = h.addOutlined(g, new THREE.CylinderGeometry(0.1, 0.1, goalH * 1.05, 8), h.toonMat(0xe2e8f0), 1.08);
    back.position.set(sx * goalW / 2, goalH / 2, gz - goalD * 0.85);
    back.rotation.x = -0.22;
  }
  const crossbar = h.addOutlined(g, new THREE.CylinderGeometry(0.16, 0.16, goalW + 0.3, 10), postMat, 1.12);
  crossbar.rotation.z = Math.PI / 2; crossbar.position.set(0, goalH, gz);

  const netMat = new THREE.MeshBasicMaterial({ map: makeMeshNetTex('rgba(255,255,255,0.88)', 14), transparent: true, side: THREE.DoubleSide });
  const backNetGeo = new THREE.PlaneGeometry(goalW, goalH, 10, 6);
  const backNet = new THREE.Mesh(backNetGeo, netMat);
  backNet.position.set(0, goalH / 2, gz - goalD); g.add(backNet);
  const topNet = new THREE.Mesh(new THREE.PlaneGeometry(goalW, goalD), netMat);
  topNet.rotation.x = Math.PI / 2; topNet.position.set(0, goalH, gz - goalD / 2); g.add(topNet);
  for (const sx of [-1, 1]) {
    const sideNet = new THREE.Mesh(new THREE.PlaneGeometry(goalD, goalH), netMat);
    sideNet.rotation.y = Math.PI / 2; sideNet.position.set(sx * goalW / 2, goalH / 2, gz - goalD / 2); g.add(sideNet);
  }

  // Stadium stands + sweeping curved roof
  h.addStadiumBowl(g, { rows: [0x2563eb, 0xef4444, 0xfacc15], radius: 15.5, levels: 3 });
  const roof = h.addOutlined(g, new THREE.TorusGeometry(18.5, 1.15, 8, 32, Math.PI * 0.72), h.toonMat(0xe2e8f0), 1.02, false, false);
  roof.rotation.x = Math.PI / 2; roof.rotation.z = Math.PI * 0.64; roof.position.set(0, 8.8, -3.5);
  h.addLightTower(g, -11.5, -15, 13.5);
  h.addLightTower(g, 11.5, -15, 13.5);

  // Drifting clouds
  const clouds = [];
  for (const [cx, cy, cz, sc] of [[-5, 11.8, -22, 1.4], [6, 13.0, -26, 1.65]]) {
    const cl = makeCloudGroup(h.toonMat); cl.position.set(cx, cy, cz); cl.scale.setScalar(sc); g.add(cl);
    clouds.push({ m: cl, bx: cx });
  }

  return {
    group: g,
    fog: new THREE.Fog('#b5e7ff', 24, 62),
    update: (t, pulse) => {
      const bp = backNetGeo.attributes.position;
      for (let i = 0; i < bp.count; i++) {
        const bx = bp.getX(i), by = bp.getY(i);
        const mid = (1 - Math.abs(bx) / (goalW / 2)) * (1 - Math.abs(by) / (goalH / 2));
        bp.setZ(i, -(pulse * 0.95 + Math.sin(t * 2.5 + bx) * 0.08) * mid);
      }
      bp.needsUpdate = true;
      clouds.forEach((c, i) => { c.m.position.x = ((c.bx + t * (0.5 + i * 0.2) + 16) % 32) - 16; });
    },
  };
}

function buildBasketball(h) {
  const g = new THREE.Group();
  g.add(makeSkyDome('#0f112c', '#2b1d5e', '#4c2658'));
  h.addBasicLights(g, { sky: 0xfde68a, ground: 0x7c2d12, hemiInt: 0.95, sunColor: 0xfff3d0, sunInt: 1.4, sunPos: [6, 16, 10], rimColor: 0x38bdf8, rimInt: 0.65 });

  // Polished Maple Hardwood Court + Blue Key & 3-Pt Arc
  const courtTex = makeCanvasTex(512, 512, (ctx, w, h2) => {
    for (let x = 0; x < w; x += 20) {
      ctx.fillStyle = (x / 20) % 2 === 0 ? '#e59a38' : '#d88b2a';
      ctx.fillRect(x, 0, 19, h2);
    }
    ctx.fillStyle = '#1d4ed8'; ctx.fillRect(w * 0.31, 0, w * 0.38, h2 * 0.44);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 8;
    ctx.strokeRect(w * 0.31, 0, w * 0.38, h2 * 0.44);
    ctx.beginPath(); ctx.arc(w / 2, h2 * 0.44, 62, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(w / 2, h2 * 0.14, w * 0.42, 0.15, Math.PI - 0.15); ctx.stroke();
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), h.toonMat(0xffffff, { map: courtTex }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -2.5); floor.receiveShadow = true; g.add(floor);

  // TRUE 3D Stanchion, Translucent Glass Backboard, Orange Rim & Swishing Net!
  const hoopG = new THREE.Group(); hoopG.position.set(0, 0, -7.8);
  const stanchion = h.addOutlined(hoopG, new THREE.BoxGeometry(0.65, 6.2, 0.65), h.toonMat(0x1e293b), 1.04);
  stanchion.position.set(0, 3.1, -1.8);
  const arm = h.addOutlined(hoopG, new THREE.BoxGeometry(0.45, 0.45, 2.2), h.toonMat(0x1e293b), 1.05);
  arm.position.set(0, 5.7, -0.85);
  const boardTex = makeCanvasTex(256, 160, (ctx, w, h2) => {
    ctx.fillStyle = 'rgba(226,244,255,0.68)'; ctx.fillRect(0, 0, w, h2);
    ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 10; ctx.strokeRect(6, 6, w - 12, h2 - 12);
    ctx.lineWidth = 8; ctx.strokeRect(w * 0.34, h2 * 0.46, w * 0.32, h2 * 0.42);
  });
  const board = h.addOutlined(hoopG, new THREE.BoxGeometry(4.4, 2.8, 0.16),
    new THREE.MeshToonMaterial({ map: boardTex, transparent: true, opacity: 0.9, gradientMap: null }), 1.03, false, false);
  board.position.set(0, 5.7, 0.2);
  const rim = h.addOutlined(hoopG, new THREE.TorusGeometry(0.62, 0.09, 10, 22), h.toonMat(0xff5a1f), 1.08);
  rim.rotation.x = Math.PI / 2; rim.position.set(0, 4.7, 0.95);
  const netGeo = new THREE.CylinderGeometry(0.6, 0.36, 1.05, 12, 3, true);
  const net = new THREE.Mesh(netGeo, new THREE.MeshBasicMaterial({ map: makeMeshNetTex('rgba(255,255,255,0.94)', 8), transparent: true, side: THREE.DoubleSide }));
  net.position.set(0, 4.18, 0.95); hoopG.add(net);
  g.add(hoopG);

  // Arched Arena Rafters
  for (let i = 0; i < 4; i++) {
    const arch = new THREE.Mesh(new THREE.TorusGeometry(13.5, 0.28, 8, 28, Math.PI), h.toonMat(0x272a5c));
    arch.position.set(0, 2.2, 2 - i * 4.5); g.add(arch);
  }
  h.addStadiumBowl(g, { rows: [0x1e224a, 0x312e81, 0x4c1d95], radius: 14.5, levels: 2, trim: 0xf59e0b });

  // Sweeping spotlight cones
  const spots = [];
  for (const [bx, dir] of [[-5.5, 1], [5.5, -1]]) {
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(2.6, 14, 16, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.09, side: THREE.DoubleSide, depthWrite: false }),
    );
    cone.position.set(bx, 7.5, -4.5); g.add(cone); spots.push({ m: cone, dir });
  }

  return {
    group: g,
    fog: new THREE.Fog('#1f1940', 18, 50),
    update: (t, pulse) => {
      net.scale.set(1 + pulse * 0.28, 1 - pulse * 0.16, 1 + pulse * 0.28);
      net.rotation.z = Math.sin(t * 14) * pulse * 0.28;
      spots.forEach((s) => {
        s.m.rotation.z = s.dir * (0.28 + Math.sin(t * 0.85) * 0.14);
        s.m.material.opacity = 0.08 + pulse * 0.12;
      });
    },
  };
}

function buildBeachball(h) {
  const g = new THREE.Group();
  g.add(makeSkyDome('#0099ff', '#38bdf8', '#fde68a'));
  h.addBasicLights(g, { sky: 0xdff8ff, ground: 0x0ea5e9, hemiInt: 1.15, sunColor: 0xfff5c0, sunInt: 1.55, sunPos: [-7, 15, 6] });

  // Tropical shimmering ocean waves
  const seaGeo = new THREE.PlaneGeometry(70, 50, 30, 18);
  seaGeo.rotateX(-Math.PI / 2);
  const sea = new THREE.Mesh(seaGeo, h.toonMat(0x06b6d4));
  sea.position.set(0, -0.35, -14); g.add(sea);

  // Wooden Boardwalk Pier Deck & Railing Posts
  const plankTex = makeCanvasTex(256, 256, (ctx, w, h2) => {
    for (let y = 0; y < h2; y += 24) {
      ctx.fillStyle = (y / 24) % 2 === 0 ? '#d49a6a' : '#c08552';
      ctx.fillRect(0, y, w, 22);
      ctx.fillStyle = '#6f4222'; ctx.fillRect(0, y + 22, w, 2);
    }
  }, 3, 2);
  const pier = h.addOutlined(g, new THREE.BoxGeometry(16, 0.45, 16), h.toonMat(0xffffff, { map: plankTex }), 1.015);
  pier.position.set(0, 0.2, 0.2);
  for (let i = -3; i <= 3; i++) {
    const post = h.addOutlined(g, new THREE.BoxGeometry(0.32, 1.85, 0.32), h.toonMat(0xfef3c7), 1.06);
    post.position.set(i * 2.4, 1.1, -7.2);
  }
  const rail = h.addOutlined(g, new THREE.BoxGeometry(15.2, 0.2, 0.24), h.toonMat(0xfef3c7), 1.04);
  rail.position.set(0, 1.9, -7.2);

  // Hero 3D Tilted 8-Panel Striped Beach Umbrella
  const umb = new THREE.Group(); umb.position.set(-4.6, 0.45, -5.0); umb.rotation.z = -0.18;
  const uPole = h.addOutlined(umb, new THREE.CylinderGeometry(0.09, 0.09, 5.0, 8), h.toonMat(0x92400e), 1.12);
  uPole.position.y = 2.5;
  const canopyTex = makeCanvasTex(256, 64, (ctx, w, h2) => {
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#ff4d8d' : '#fff8eb';
      ctx.fillRect(i * (w / 8), 0, w / 8, h2);
    }
  });
  const canopy = h.addOutlined(umb, new THREE.ConeGeometry(2.65, 1.2, 8, 1, true),
    h.toonMat(0xffffff, { map: canopyTex, side: THREE.DoubleSide }), 1.04);
  canopy.position.y = 4.65;
  g.add(umb);

  // Festive 3D Bunting Flags
  const bCols = [0xff4d8d, 0xffe042, 0x2bd9fe, 0x4ade80];
  const flags = [];
  for (let i = 0; i < 9; i++) {
    const t = (i - 4) / 4;
    const f = h.addOutlined(g, new THREE.ConeGeometry(0.42, 0.85, 3), h.toonMat(bCols[i % bCols.length]), 1.08, false, false);
    f.rotation.x = Math.PI;
    f.position.set(t * 6.8, 7.6 - Math.cos(t * 1.1) * 0.8, -5.4);
    flags.push({ m: f, i });
  }

  return {
    group: g,
    fog: new THREE.Fog('#c8f4ff', 22, 62),
    update: (t) => {
      const p = seaGeo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        p.setY(i, Math.sin(t * 2.1 + p.getX(i) * 0.3 + p.getZ(i) * 0.35) * 0.35);
      }
      p.needsUpdate = true; seaGeo.computeVertexNormals();
      flags.forEach((f) => { f.m.rotation.z = Math.sin(t * 3.2 + f.i) * 0.14; });
    },
  };
}

function buildGoldcup(h) {
  const g = new THREE.Group();
  g.add(makeSkyDome('#08091f', '#241b66', '#4c1d95', true));
  h.addBasicLights(g, { sky: 0xfef08a, ground: 0x3b0764, hemiInt: 0.95, sunColor: 0xffeb99, sunInt: 1.45, sunPos: [6, 18, 8], rimColor: 0x00e5ff, rimInt: 0.9 });

  // Royal Crimson & Gold Marble Floor
  const floorTex = makeCanvasTex(256, 256, (ctx, w, h2) => {
    ctx.fillStyle = '#1e1b4b'; ctx.fillRect(0, 0, w, h2);
    ctx.fillStyle = '#991b1b'; ctx.fillRect(w * 0.25, 0, w * 0.5, h2);
    ctx.fillStyle = '#facc15'; ctx.fillRect(w * 0.25 - 6, 0, 8, h2); ctx.fillRect(w * 0.75 - 2, 0, 8, h2);
  }, 1, 2);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(34, 34), h.toonMat(0xffffff, { map: floorTex }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; g.add(floor);

  // 6 Fluted Marble & Gold Columns
  for (const cz of [-2, -7.5, -13]) {
    for (const sx of [-1, 1]) {
      const col = new THREE.Group(); col.position.set(sx * 7.8, 0, cz);
      const shaft = h.addOutlined(col, new THREE.CylinderGeometry(0.68, 0.76, 8.8, 12), h.toonMat(0xfef3c7), 1.05);
      shaft.position.y = 4.4;
      const cap = h.addOutlined(col, new THREE.BoxGeometry(2.0, 0.55, 2.0), h.toonMat(0xf59e0b), 1.05);
      cap.position.y = 8.95;
      const base = h.addOutlined(col, new THREE.BoxGeometry(2.0, 0.55, 2.0), h.toonMat(0xf59e0b), 1.05);
      base.position.y = 0.27;
      g.add(col);
    }
  }

  // 3D Stepped Championship Podium (1 · 2 · 3)
  const pod = [
    [0, 1.55, 2.8, 3.1, 0xfacc15, '1'],
    [-2.8, 1.05, 2.6, 2.1, 0xe2e8f0, '2'],
    [2.8, 0.78, 2.6, 1.56, 0xd97706, '3'],
  ];
  for (const [px, py, pw, ph, col, label] of pod) {
    const tex = makeCanvasTex(128, 128, (ctx, w, h2) => {
      ctx.fillStyle = '#' + col.toString(16).padStart(6, '0'); ctx.fillRect(0, 0, w, h2);
      ctx.fillStyle = '#0b0d21'; ctx.font = '900 58px Archivo, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, w / 2, h2 / 2);
    });
    const blk = h.addOutlined(g, new THREE.BoxGeometry(pw, ph, 2.4), h.toonMat(0xffffff, { map: tex }), 1.03);
    blk.position.set(px, py, -9.2);
  }

  // Sweeping gold & cyan spotlights
  const spots = [];
  for (const [bx, dir, col] of [[-6, 1, 0xffe600], [6, -1, 0x00e5ff]]) {
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(2.8, 16, 16, 1, true),
      new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.11, side: THREE.DoubleSide, depthWrite: false }),
    );
    cone.position.set(bx, 8.2, -7.5); g.add(cone); spots.push({ m: cone, dir });
  }

  // Floating 3D golden confetti cubes
  const sparks = [];
  const gColors = [0xffd83d, 0x00e5ff, 0xff3366, 0xffffff];
  for (let i = 0; i < 20; i++) {
    const sp = new THREE.Mesh(new THREE.OctahedronGeometry(0.18 + (i % 3) * 0.08, 0), new THREE.MeshBasicMaterial({ color: gColors[i % gColors.length] }));
    sp.position.set(((i * 3.7) % 14) - 7, 1.5 + (i % 9), -2 - (i % 8) * 1.4);
    g.add(sp); sparks.push({ m: sp, by: sp.position.y, ph: i * 1.3 });
  }

  return {
    group: g,
    fog: new THREE.Fog('#161042', 20, 56),
    update: (t, pulse) => {
      spots.forEach((s, i) => {
        s.m.rotation.z = s.dir * (0.28 + Math.sin(t * (0.85 + i * 0.2)) * 0.18);
        s.m.material.opacity = 0.09 + pulse * 0.12;
      });
      sparks.forEach((s) => {
        s.m.position.y = s.by + Math.sin(t * 1.8 + s.ph) * 0.55;
        s.m.rotation.x = t * 1.2 + s.ph; s.m.rotation.y = t * 1.7 + s.ph;
      });
    },
  };
}

const BUILDERS = {
  pingpong: buildPingPong,
  golf: buildGolf,
  tennis: buildTennis,
  baseball: buildBaseball,
  eightball: buildEightball,
  bowling: buildBowling,
  volleyball: buildVolleyball,
  soccer: buildSoccer,
  basketball: buildBasketball,
  beachball: buildBeachball,
  goldcup: buildGoldcup,
};

// -------------------------------------------------------------
// Public Singleton API: window.Arena3D
// -------------------------------------------------------------
const state = {
  ready: false,
  renderer: null,
  scene: null,
  camera: null,
  helpers: null,
  stages: {},
  currentId: null,
  currentSkin: 'default',
  propPulse: 0,
  ledTex: null,
  bowlingLedMesh: null,
};

const Arena3D = {
  init(canvas) {
    if (!canvas || state.ready) return state.ready;
    try {
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.setClearColor(0x090b1d, 1);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 140);
      camera.position.set(0, 4.4, 11.4);
      camera.lookAt(0, 2.2, -3.0);

      state.renderer = renderer;
      state.scene = scene;
      state.camera = camera;
      state.helpers = makeStageHelpers(makeToonGradient());
      state.ready = true;
      this.resize(canvas.clientWidth || window.innerWidth, canvas.clientHeight || window.innerHeight);
      if (state.currentId) this.setStage(state.currentId, state.currentSkin);
      return true;
    } catch (err) {
      console.warn('[Arena3D] WebGL init failed:', err);
      return false;
    }
  },

  setLedCanvas(cv) {
    if (!cv) return;
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    state.ledTex = tex;
    if (state.bowlingLedMesh) {
      state.bowlingLedMesh.material.map = tex;
      state.bowlingLedMesh.material.needsUpdate = true;
    }
  },

  setStage(stageId, skinId = 'default') {
    state.currentId = stageId;
    state.currentSkin = skinId || 'default';
    if (!state.ready) return;
    const key = stageId in BUILDERS ? stageId : 'soccer';
    // Lazy-build and cache 3D stage groups
    if (!state.stages[key]) {
      const built = BUILDERS[key](state.helpers, state);
      state.stages[key] = built;
      state.scene.add(built.group);
    }
    Object.entries(state.stages).forEach(([id, obj]) => {
      obj.group.visible = (id === key);
    });
    const active = state.stages[key];
    state.scene.fog = active.fog || null;
    // Future hook for purchasable 3D Arena Background Skins
    const override = SKIN_OVERRIDES[`${key}:${state.currentSkin}`];
    if (override && override.fogColor && state.scene.fog) {
      state.scene.fog.color.set(override.fogColor);
    }
  },

  resize(w, h) {
    if (!state.ready || w <= 0 || h <= 0) return;
    state.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    state.renderer.setSize(w, h, false);
    state.camera.aspect = w / h;
    // Keep narrow portrait phones framing the full court & hero prop nicely
    state.camera.fov = w / h < 0.7 ? 56 : (w / h < 1.0 ? 50 : 44);
    state.camera.updateProjectionMatrix();
  },

  triggerMerge(tier, combo, isJackpot) {
    state.propPulse = Math.min(1, state.propPulse + (isJackpot ? 1.0 : 0.45 + Math.min(combo, 5) * 0.1));
    const active = state.stages[state.currentId];
    if (active && active.trigger) active.trigger(tier, combo, isJackpot);
  },

  update(dt, nowSec, viewState = {}) {
    if (!state.ready || !state.currentId) return;
    const active = state.stages[state.currentId];
    if (!active) return;

    state.propPulse = Math.max(0, state.propPulse - dt * 1.45);
    const camMode = viewState.camera3d || 'dynamic';
    const amp = camMode === 'locked' ? 0 : (camMode === 'subtle' ? 0.45 : 1.0);
    const cx = (viewState.camX || 0) * amp;
    const cy = (viewState.camY || 0) * amp;
    const zoom = (viewState.camZoom || 0) * amp;

    // Gentle living 3D camera framing on the arena
    const targetX = cx * 2.15 + Math.sin(nowSec * 0.42) * 0.25 * amp;
    const targetY = 4.35 - cy * 0.75 + Math.cos(nowSec * 0.34) * 0.14 * amp;
    const targetZ = 11.4 - zoom * 10.5;
    state.camera.position.set(targetX, targetY, targetZ);
    state.camera.lookAt(cx * 0.55, 2.25 - cy * 0.25, -3.2);

    if (active.update) active.update(nowSec, state.propPulse, dt);
    state.renderer.render(state.scene, state.camera);
  },
};

window.Arena3D = Arena3D;
window.dispatchEvent(new Event('arena3d-ready'));
