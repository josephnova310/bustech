// ==========================================================================
// BUS TECH ENGINEERING — THREE.JS 3D CAD VIEWPORT ENGINE
// Supports all 5 verticals: Bus, School Bus, Sleeper Bus, Ambulance, Caravan
// ==========================================================================

window.BT3D = (function () {
  const state = {
    initialized: false, active: false, currentVeh: 'bus',
    scene: null, camera: null, renderer: null, busGroup: null,
    wireframe: false, autoRotate: true, isDragging: false,
    prevX: 0, prevY: 0,
    theta: 0.68, phi: 1.18, radius: 13.6,
    targetTheta: 0.68, targetPhi: 1.18, targetRadius: 13.6
  };

  function init() {
    if (typeof THREE === 'undefined') return false;
    const container = document.getElementById('bus3dContainer');
    const canvas = document.getElementById('bus3dCanvas');
    if (!container || !canvas) return false;

    const w = container.clientWidth || 640;
    const h = container.clientHeight || 315;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x09090B);
    scene.fog = new THREE.FogExp2(0x09090B, 0.03);

    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setSize(w, h, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    scene.add(new THREE.AmbientLight(0xffffff, 0.68));
    const keyLight = new THREE.DirectionalLight(0xffffff, 0.92);
    keyLight.position.set(10, 15, 11);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xa1a1aa, 0.45);
    rimLight.position.set(-10, 6, -9);
    scene.add(rimLight);

    const grid = new THREE.GridHelper(30, 30, 0x27272A, 0x18181B);
    grid.position.y = -0.02;
    scene.add(grid);

    const busGroup = new THREE.Group();
    scene.add(busGroup);

    state.scene = scene;
    state.camera = camera;
    state.renderer = renderer;
    state.busGroup = busGroup;
    state.initialized = true;

    container.addEventListener('pointerdown', (e) => {
      state.isDragging = true;
      state.autoRotate = false;
      state.prevX = e.clientX;
      state.prevY = e.clientY;
      syncAutoRotateBtn();
    });
    window.addEventListener('pointermove', (e) => {
      if (!state.isDragging) return;
      state.targetTheta -= (e.clientX - state.prevX) * 0.009;
      state.targetPhi = Math.max(0.28, Math.min(1.48, state.targetPhi - (e.clientY - state.prevY) * 0.008));
      state.prevX = e.clientX;
      state.prevY = e.clientY;
    });
    window.addEventListener('pointerup', () => { state.isDragging = false; });
    container.addEventListener('wheel', (e) => {
      e.preventDefault();
      state.targetRadius = Math.max(7.2, Math.min(22, state.targetRadius + e.deltaY * 0.01));
    }, { passive: false });
    window.addEventListener('resize', () => { if (state.active) resize(); });

    animate();
    return true;
  }

  function resize() {
    if (!state.initialized) return;
    const container = document.getElementById('bus3dContainer');
    if (!container) return;
    const w = container.clientWidth || 640;
    const h = container.clientHeight || 315;
    state.camera.aspect = w / h;
    state.camera.updateProjectionMatrix();
    state.renderer.setSize(w, h, false);
  }

  function buildBus(vehKey) {
    state.currentVeh = vehKey;
    if (!state.busGroup) return;
    const grp = state.busGroup;
    while (grp.children.length > 0) grp.remove(grp.children[0]);

    const wf = state.wireframe;
    const spec = {
      bus:       { len: 9.2, ht: 2.85, w: 2.40, axles: [-2.6, 2.7], ac: true, doubleWin: false, lightbar: false },
      school:    { len: 8.2, ht: 2.65, w: 2.35, axles: [-2.3, 2.3], ac: false, doubleWin: false, lightbar: false },
      sleeper:   { len: 9.9, ht: 3.18, w: 2.45, axles: [-3.15, -1.95, 2.95], ac: true, doubleWin: true, lightbar: false },
      ambulance: { len: 6.2, ht: 2.35, w: 2.15, axles: [-1.8, 1.9], ac: false, doubleWin: false, lightbar: true },
      caravan:   { len: 7.4, ht: 2.72, w: 2.35, axles: [-2.1, 2.2], ac: true, doubleWin: false, lightbar: false }
    }[vehKey] || { len: 9.2, ht: 2.85, w: 2.40, axles: [-2.6, 2.7], ac: true, doubleWin: false, lightbar: false };

    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x27272A, metalness: 0.35, roughness: 0.55, wireframe: wf });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x111114, metalness: 0.85, roughness: 0.16, wireframe: wf });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xE4E4E7, metalness: 0.5, roughness: 0.32, wireframe: wf });
    const railMat = new THREE.MeshStandardMaterial({ color: 0x71717A, metalness: 0.4, roughness: 0.5, wireframe: wf });
    const lampWhite = new THREE.MeshBasicMaterial({ color: 0xF4F4F5 });
    const lampRed = new THREE.MeshBasicMaterial({ color: 0xEF4444 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x09090B, roughness: 0.92, wireframe: wf });

    const floorY = 0.62;
    const bodyGeo = new THREE.BoxGeometry(spec.len, spec.ht, spec.w);
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.set(0, floorY + spec.ht / 2, 0);
    grp.add(body);

    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(bodyGeo),
      new THREE.LineBasicMaterial({ color: 0xA1A1AA, transparent: true, opacity: 0.65 })
    );
    edges.position.copy(body.position);
    grp.add(edges);

    const trimStripe = new THREE.Mesh(new THREE.BoxGeometry(spec.len + 0.03, 0.08, spec.w + 0.03), railMat);
    trimStripe.position.set(0, floorY + 0.52, 0);
    grp.add(trimStripe);

    const winLen = spec.len * (vehKey === 'ambulance' ? 0.5 : 0.82);
    const winCenterX = vehKey === 'ambulance' ? 0.9 : -0.18;
    if (spec.doubleWin) {
      const wUp = new THREE.Mesh(new THREE.BoxGeometry(winLen, 0.62, spec.w + 0.04), glassMat);
      wUp.position.set(winCenterX, floorY + spec.ht - 0.6, 0);
      grp.add(wUp);
      const wLo = new THREE.Mesh(new THREE.BoxGeometry(winLen, 0.62, spec.w + 0.04), glassMat);
      wLo.position.set(winCenterX, floorY + spec.ht - 1.46, 0);
      grp.add(wLo);
    } else {
      const win = new THREE.Mesh(new THREE.BoxGeometry(winLen, 0.9, spec.w + 0.04), glassMat);
      win.position.set(winCenterX, floorY + spec.ht - 0.78, 0);
      grp.add(win);
    }

    const bays = Math.max(3, Math.round(winLen / 1.55));
    const mullGeo = new THREE.BoxGeometry(0.06, spec.doubleWin ? 1.56 : 0.94, spec.w + 0.06);
    for (let i = 1; i < bays; i++) {
      const mx = winCenterX - winLen / 2 + (winLen / bays) * i;
      const mull = new THREE.Mesh(mullGeo, bodyMat);
      mull.position.set(mx, floorY + spec.ht - (spec.doubleWin ? 1.02 : 0.78), 0);
      grp.add(mull);
    }

    const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.08, spec.ht * 0.48, spec.w * 0.88), glassMat);
    windshield.position.set(spec.len / 2 + 0.02, floorY + spec.ht * 0.68, 0);
    grp.add(windshield);

    const hlGeo = new THREE.BoxGeometry(0.06, 0.14, 0.36);
    [-0.74, 0.74].forEach((z) => {
      const hl = new THREE.Mesh(hlGeo, lampWhite);
      hl.position.set(spec.len / 2 + 0.02, floorY + 0.35, z);
      grp.add(hl);
      const tl = new THREE.Mesh(hlGeo, lampRed);
      tl.position.set(-spec.len / 2 - 0.02, floorY + 0.42, z);
      grp.add(tl);
    });

    if (spec.ac) {
      const acPod = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.26, 1.42), trimMat);
      acPod.position.set(0.25, floorY + spec.ht + 0.13, 0);
      grp.add(acPod);
    }
    if (spec.lightbar) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.18, 1.35), lampRed);
      bar.position.set(spec.len / 2 - 1.2, floorY + spec.ht + 0.1, 0);
      grp.add(bar);
    }

    const wheelGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.33, 24);
    wheelGeo.rotateX(Math.PI / 2);
    const rimGeo = new THREE.CylinderGeometry(0.23, 0.23, 0.36, 16);
    rimGeo.rotateX(Math.PI / 2);
    const hubGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.39, 12);
    hubGeo.rotateX(Math.PI / 2);

    spec.axles.forEach((ax) => {
      [-1, 1].forEach((side) => {
        const z = side * (spec.w / 2 - 0.11);
        const tire = new THREE.Mesh(wheelGeo, tireMat);
        tire.position.set(ax, 0.45, z);
        grp.add(tire);
        const rim = new THREE.Mesh(rimGeo, trimMat);
        rim.position.set(ax, 0.45, z);
        grp.add(rim);
        const hub = new THREE.Mesh(hubGeo, bodyMat);
        hub.position.set(ax, 0.45, z);
        grp.add(hub);
      });
    });

    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(spec.len + 0.6, spec.w + 0.6),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.45 })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.01;
    grp.add(shadow);
  }

  function animate() {
    requestAnimationFrame(animate);
    if (!state.initialized || !state.active) return;
    if (state.autoRotate) state.targetTheta += 0.004;
    state.theta += (state.targetTheta - state.theta) * 0.08;
    state.phi += (state.targetPhi - state.phi) * 0.08;
    state.radius += (state.targetRadius - state.radius) * 0.08;

    const x = state.radius * Math.sin(state.phi) * Math.sin(state.theta);
    const y = state.radius * Math.cos(state.phi) + 1.5;
    const z = state.radius * Math.sin(state.phi) * Math.cos(state.theta);
    state.camera.position.set(x, y, z);
    state.camera.lookAt(0, 1.55, 0);
    state.renderer.render(state.scene, state.camera);
  }

  function syncAutoRotateBtn() {
    const btn = document.getElementById('btn3dAutoRotate');
    if (!btn) return;
    btn.className = state.autoRotate
      ? 'px-2.5 py-1 rounded bg-white text-zinc-900 border border-white font-bold transition'
      : 'px-2.5 py-1 rounded bg-bt-panel/90 text-zinc-400 border border-bt-border hover:text-white transition';
  }

  return {
    isInitialized: () => state.initialized,
    setActive: (flag) => { state.active = flag; },
    init, resize, buildBus,
    setPreset: (preset) => {
      state.autoRotate = false;
      syncAutoRotateBtn();
      if (preset === 'iso')   { state.targetTheta = 0.68; state.targetPhi = 1.18; state.targetRadius = 13.6; }
      if (preset === 'side')  { state.targetTheta = 0.0;  state.targetPhi = 1.48; state.targetRadius = 14.4; }
      if (preset === 'front') { state.targetTheta = Math.PI / 2; state.targetPhi = 1.40; state.targetRadius = 11.4; }
      if (preset === 'top')   { state.targetTheta = 0.0;  state.targetPhi = 0.30; state.targetRadius = 15.2; }
    },
    resetView: () => {
      state.autoRotate = true;
      state.targetTheta = 0.68; state.targetPhi = 1.18; state.targetRadius = 13.6;
      syncAutoRotateBtn();
    },
    toggleWireframe: () => {
      state.wireframe = !state.wireframe;
      const btn = document.getElementById('btn3dWireframe');
      if (btn) {
        btn.className = state.wireframe
          ? 'px-2.5 py-1 rounded bg-white text-zinc-900 border border-white font-bold transition'
          : 'px-2.5 py-1 rounded bg-bt-panel/90 hover:bg-bt-surface text-zinc-300 border border-bt-border transition';
      }
      buildBus(state.currentVeh);
    },
    toggleAutoRotate: () => {
      state.autoRotate = !state.autoRotate;
      syncAutoRotateBtn();
    }
  };
})();
