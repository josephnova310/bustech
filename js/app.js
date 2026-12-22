// ==========================================================================
// BUS TECH ENGINEERING — APPLICATION CONTROLLER
// Integrates 2D/3D CAD Inspector, 5 Verticals, 6-Stage CMVR Process,
// 24-Test AIS 052 / ICAT Scope Builder, Rule 93 & Axle/CG Calculators,
// Executive Print PDF Sheet, Web3Forms Dispatch & WhatsApp
// ==========================================================================

let activeCadVehicle = 'bus';
let activeCadMode = '2d';
let activeVerticalId = 'bus';
let activeStageIdx = 0;
let activeTestCategory = 'All';
let testSearchQuery = '';
let currentRule93Class = 'std_ac';
let lastSubmittedTicketSummary = '';

const selectedTestSrs = new Set();
const expandedTestSrs = new Set();
const estimatorState = { body: 'bus', cls: 'M3', scope: 'new' };

// --------------------------------------------------------------------------
// 1. HASH-SYNCED NAVIGATION & MOBILE MENU
// --------------------------------------------------------------------------
function navigateTo(pageId, updateHash = true) {
  const validPages = ['home', 'services', 'standards', 'customers', 'estimator', 'contact'];
  const targetPage = validPages.includes(pageId) ? pageId : 'home';

  document.querySelectorAll('.page-section').forEach((sec) => {
    sec.classList.add('hidden');
    sec.classList.remove('block');
  });
  const el = document.getElementById('page-' + targetPage);
  if (el) {
    el.classList.remove('hidden');
    el.classList.add('block');
  }

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.remove('text-white', 'bg-bt-surface', 'border-bt-cobalt');
    btn.classList.add('text-zinc-400', 'border-transparent');
    const numSpan = btn.querySelector('span');
    if (numSpan) {
      numSpan.classList.remove('text-bt-cobalt', 'font-bold');
      numSpan.classList.add('text-zinc-600');
    }
  });

  const activeNav = document.getElementById('nav-btn-' + targetPage);
  if (activeNav) {
    activeNav.classList.remove('text-zinc-400', 'border-transparent');
    activeNav.classList.add('text-white', 'bg-bt-surface', 'border-bt-cobalt');
    const numSpan = activeNav.querySelector('span');
    if (numSpan) {
      numSpan.classList.remove('text-zinc-600');
      numSpan.classList.add('text-bt-cobalt', 'font-bold');
    }
  }

  if (window.PAGE_TITLES[targetPage]) document.title = window.PAGE_TITLES[targetPage];
  if (updateHash && window.location.hash !== '#' + targetPage) {
    history.replaceState(null, '', '#' + targetPage);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const icon = document.getElementById('mobileMenuIcon');
  const isHidden = menu.classList.contains('hidden');
  menu.classList.toggle('hidden');
  icon.className = isHidden ? 'fa-solid fa-xmark text-base' : 'fa-solid fa-bars text-base';
}
function closeMobileMenu() {
  document.getElementById('mobileMenu').classList.add('hidden');
  document.getElementById('mobileMenuIcon').className = 'fa-solid fa-bars text-base';
}
function openVertical(vertId) {
  activeVerticalId = vertId;
  renderVerticals();
  navigateTo('customers');
}

// --------------------------------------------------------------------------
// 2. 2D CAD BLUEPRINT & HOTSPOT CONTROLLER (COBALT FOR ACTIVE HOTSPOT ONLY)
// --------------------------------------------------------------------------
function selectCadVehicle(vehKey) {
  const model = window.CAD_MODELS[vehKey];
  if (!model) return;
  activeCadVehicle = vehKey;

  document.querySelectorAll('.cad-veh-tab').forEach((tab) => {
    const active = tab.id === 'cad-tab-' + vehKey;
    tab.className = active
      ? 'cad-veh-tab px-3 py-2 rounded-t border-t border-x whitespace-nowrap font-bold transition bg-bt-bg text-white border-bt-border'
      : 'cad-veh-tab px-3 py-2 rounded-t border-t border-x whitespace-nowrap font-bold transition bg-transparent text-zinc-500 border-transparent hover:text-zinc-200';
  });

  document.getElementById('cadDrawingCode').textContent = `${model.dwg} (${model.rev})`;
  document.getElementById('cadEnvelopeText').textContent = model.envelope;
  document.getElementById('cadVehicleWireframe').innerHTML = model.svg;

  document.getElementById('cadHotspotLayer').innerHTML = model.hotspots.map((h, idx) => `
    <g class="cursor-pointer" onclick="selectCadHotspot('${h.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();selectCadHotspot('${h.id}');}" role="button" tabindex="0" aria-label="${h.title}">
      <circle id="svg-ring-${h.id}" class="${idx === 0 ? 'hotspot-pulse' : ''}" cx="${h.x}" cy="${h.y}" r="13" fill="${idx === 0 ? 'rgba(37,99,235,0.45)' : 'transparent'}"/>
      <circle id="svg-dot-${h.id}" cx="${h.x}" cy="${h.y}" r="8.5" fill="${idx === 0 ? '#2563EB' : '#27272A'}" stroke="#FFFFFF" stroke-width="1.6"/>
      <text x="${h.x}" y="${h.y + 3.2}" text-anchor="middle" fill="#FFFFFF" font-size="9" font-family="JetBrains Mono, monospace" font-weight="700">${idx + 1}</text>
    </g>
  `).join('');

  document.getElementById('cadHotspotPills').innerHTML = model.hotspots.map((h, idx) => `
    <button type="button" id="cad-pill-${h.id}" onclick="selectCadHotspot('${h.id}')" class="px-2.5 py-1 rounded font-mono text-[10px] font-bold border transition ${idx === 0 ? 'bg-bt-cobalt text-white border-bt-cobalt' : 'bg-bt-surface text-zinc-400 border-bt-border hover:text-white'}">${h.label}</button>
  `).join('');

  selectCadHotspot(model.hotspots[0].id);
  if (window.BT3D && window.BT3D.isInitialized()) window.BT3D.buildBus(vehKey);
}

function selectCadHotspot(hotspotId) {
  const model = window.CAD_MODELS[activeCadVehicle];
  if (!model) return;
  const h = model.hotspots.find((item) => item.id === hotspotId);
  if (!h) return;

  document.getElementById('bpCode').textContent = h.code;
  document.getElementById('bpBadge').textContent = h.badge;
  document.getElementById('bpTitle').textContent = h.title;
  document.getElementById('bpDesc').textContent = h.desc;
  document.getElementById('bpLimit').textContent = h.limit;
  document.getElementById('bpAgency').textContent = h.agency;

  model.hotspots.forEach((item) => {
    const active = item.id === hotspotId;
    const dot = document.getElementById('svg-dot-' + item.id);
    const ring = document.getElementById('svg-ring-' + item.id);
    const pill = document.getElementById('cad-pill-' + item.id);
    if (dot) dot.setAttribute('fill', active ? '#2563EB' : '#27272A');
    if (ring) {
      ring.setAttribute('fill', active ? 'rgba(37,99,235,0.45)' : 'transparent');
      ring.classList.toggle('hotspot-pulse', active);
    }
    if (pill) {
      pill.className = active
        ? 'px-2.5 py-1 rounded font-mono text-[10px] font-bold border transition bg-bt-cobalt text-white border-bt-cobalt'
        : 'px-2.5 py-1 rounded font-mono text-[10px] font-bold border transition bg-bt-surface text-zinc-400 border-bt-border hover:text-white';
    }
  });
}

function switchCadViewMode(mode) {
  activeCadMode = mode;
  const w2d = document.getElementById('cad2dWrapper');
  const w3d = document.getElementById('cad3dWrapper');
  const b2d = document.getElementById('mode-btn-2d');
  const b3d = document.getElementById('mode-btn-3d');

  if (mode === '3d') {
    w2d.classList.add('hidden');
    w3d.classList.remove('hidden');
    b3d.className = 'px-2.5 py-1 rounded font-bold transition bg-white text-zinc-900';
    b2d.className = 'px-2.5 py-1 rounded font-bold transition text-zinc-400 hover:text-white';
    if (!window.BT3D.isInitialized()) {
      if (!window.BT3D.init()) {
        showToast('3D engine unavailable offline — showing 2D CAD view.', true);
        switchCadViewMode('2d');
        return;
      }
    } else {
      window.BT3D.resize();
    }
    window.BT3D.setActive(true);
    window.BT3D.buildBus(activeCadVehicle);
  } else {
    w3d.classList.add('hidden');
    w2d.classList.remove('hidden');
    b2d.className = 'px-2.5 py-1 rounded font-bold transition bg-white text-zinc-900';
    b3d.className = 'px-2.5 py-1 rounded font-bold transition text-zinc-400 hover:text-white';
    if (window.BT3D) window.BT3D.setActive(false);
  }
}

// --------------------------------------------------------------------------
// 3. 5 VEHICLE HOMOLOGATION VERTICALS
// --------------------------------------------------------------------------
function renderVerticals() {
  const tabsEl = document.getElementById('vertical-tabs');
  const panelEl = document.getElementById('vertical-panel');
  if (!tabsEl || !panelEl) return;

  tabsEl.innerHTML = window.VEHICLE_VERTICALS.map((v) => {
    const active = v.id === activeVerticalId;
    return `
      <button type="button" role="tab" aria-selected="${active}" onclick="selectVertical('${v.id}')"
        class="inline-flex items-center gap-2 px-4 py-2.5 rounded-md font-mono text-xs font-bold border transition ${
          active
            ? 'bg-bt-panel text-white border-bt-panel'
            : 'bg-bt-light text-zinc-700 border-bt-line hover:border-zinc-900'
        }">
        <span class="${active ? 'text-zinc-400' : 'text-zinc-500'}">${v.number}</span>
        <span>${v.shortTitle}</span>
      </button>
    `;
  }).join('');

  const active = window.VEHICLE_VERTICALS.find((v) => v.id === activeVerticalId);
  panelEl.innerHTML = `
    <div class="grid lg:grid-cols-12 gap-8 items-start">
      <div class="lg:col-span-7">
        <div class="flex flex-wrap items-center gap-2.5 mb-2.5 font-mono text-xs">
          <span class="px-2.5 py-1 rounded bg-bt-panel text-white font-bold">VERTICAL ${active.number}</span>
          <span class="text-zinc-500 font-semibold">${active.categories}</span>
        </div>
        <h3 class="text-2xl font-black text-zinc-900 mb-3">${active.title}</h3>
        <p class="text-zinc-600 text-sm sm:text-base leading-relaxed mb-5">${active.overview}</p>
        <div class="flex flex-wrap gap-2">
          ${active.standards.map((std) => `
            <span class="px-3 py-1 rounded bg-bt-gray border border-bt-line text-zinc-900 font-mono text-xs font-bold">${std}</span>
          `).join('')}
        </div>
      </div>
      <div class="lg:col-span-5 rounded-md bg-bt-gray border border-bt-line p-5">
        <div class="text-[11px] font-mono uppercase tracking-wider text-zinc-500 font-bold mb-3">ENGINEERING &amp; HOMOLOGATION SCOPE</div>
        <ul class="space-y-2.5">
          ${active.scope.map((item) => `
            <li class="flex items-start gap-2 text-xs sm:text-sm text-zinc-800">
              <i class="fa-solid fa-check text-bt-pass mt-1 shrink-0 text-xs"></i>
              <span>${item}</span>
            </li>
          `).join('')}
        </ul>
        <div class="mt-5 pt-4 border-t border-bt-line flex flex-wrap gap-2">
          <button type="button" onclick="prefillVerticalContact('${active.id}')" class="bg-bt-cobalt hover:bg-bt-cobaltDark text-white px-4 py-2 rounded-md font-mono text-xs font-bold transition">
            REQUEST TAC
          </button>
          <button type="button" onclick="selectCadVehicle('${active.id}'); navigateTo('home');" class="bg-bt-light hover:bg-zinc-200 text-zinc-900 border border-bt-line px-4 py-2 rounded-md font-mono text-xs font-bold transition">
            VIEW 2D/3D CAD
          </button>
        </div>
      </div>
    </div>
  `;
}

function selectVertical(id) {
  activeVerticalId = id;
  renderVerticals();
}

function prefillVerticalContact(id) {
  const map = {
    bus: 'Bus (AIS 052 Rev. 1)',
    school: 'School Bus (AIS 063 + AIS 052)',
    sleeper: 'Sleeper Bus (AIS 119 + AIS 135)',
    ambulance: 'Ambulance (AIS 125 Part 1)',
    caravan: 'Caravan / Motorhome (AIS 124)'
  };
  navigateTo('contact');
  const el = document.getElementById('fCategory');
  if (el && map[id]) el.value = map[id];
  showToast(`Dispatch category set to ${map[id] || id}.`);
}

// --------------------------------------------------------------------------
// 4. 6-STAGE INDIAN CMVR CERTIFICATION PROCESS
// --------------------------------------------------------------------------
function renderCertificationProcess() {
  const stepperEl = document.getElementById('stage-stepper');
  const detailEl = document.getElementById('stage-detail');
  if (!stepperEl || !detailEl) return;

  stepperEl.innerHTML = window.CERTIFICATION_STAGES.map((st, idx) => {
    const active = idx === activeStageIdx;
    return `
      <button type="button" onclick="selectStage(${idx})"
        class="text-left p-3.5 rounded-md border transition ${
          active
            ? 'bg-bt-panel text-white border-bt-panel'
            : 'bg-bt-light text-zinc-800 border-bt-line hover:border-zinc-900'
        }">
        <div class="font-mono text-[10px] font-bold uppercase ${active ? 'text-zinc-400' : 'text-zinc-500'} mb-1">${st.stage}</div>
        <div class="text-xs font-bold leading-snug">${st.title}</div>
      </button>
    `;
  }).join('');

  const active = window.CERTIFICATION_STAGES[activeStageIdx];
  detailEl.innerHTML = `
    <div class="flex flex-col md:flex-row md:items-start justify-between gap-6">
      <div class="md:w-7/12">
        <span class="inline-block font-mono text-[11px] font-bold uppercase px-2.5 py-1 rounded bg-bt-panel text-white mb-3">${active.stage} OF 06</span>
        <h3 class="text-xl sm:text-2xl font-black text-zinc-900 mb-2">${active.title}</h3>
        <p class="text-zinc-600 text-sm leading-relaxed">${active.summary}</p>
      </div>
      <div class="md:w-5/12 rounded-md bg-bt-light border border-bt-line p-5">
        <div class="text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-bold mb-3">KEY DELIVERABLES</div>
        <ul class="space-y-2">
          ${active.deliverables.map((d) => `
            <li class="flex items-start gap-2 text-xs text-zinc-800">
              <i class="fa-solid fa-check text-bt-pass mt-0.5 shrink-0"></i>
              <span>${d}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    </div>
  `;
}

function selectStage(idx) {
  activeStageIdx = idx;
  renderCertificationProcess();
}

// --------------------------------------------------------------------------
// 5. 24-TEST AIS 052 / ICAT MATRIX & QUOTATION SCOPE BUILDER
// --------------------------------------------------------------------------
function renderTestCategoryPills() {
  const pillsEl = document.getElementById('test-category-pills');
  if (!pillsEl) return;
  pillsEl.innerHTML = window.TEST_CATEGORIES.map((cat) => {
    const count = cat === 'All'
      ? window.TEST_MATRIX.length
      : window.TEST_MATRIX.filter((t) => t.category === cat).length;
    const active = cat === activeTestCategory;
    return `
      <button type="button" onclick="selectTestCategory('${cat}')"
        class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded font-mono text-[11px] font-bold border transition ${
          active
            ? 'bg-bt-panel text-white border-bt-panel'
            : 'bg-bt-gray text-zinc-700 border-bt-line hover:border-zinc-900'
        }">
        <span>${cat}</span>
        <span class="px-1.5 py-0.5 rounded text-[10px] ${active ? 'bg-zinc-700 text-white' : 'bg-zinc-200 text-zinc-700'}">${count}</span>
      </button>
    `;
  }).join('');
}

function selectTestCategory(cat) {
  activeTestCategory = cat;
  renderTestCategoryPills();
  renderTestMatrix();
}

function toggleTestSelection(sr) {
  if (selectedTestSrs.has(sr)) selectedTestSrs.delete(sr);
  else selectedTestSrs.add(sr);
  updateScopeSummary();
  renderTestMatrix();
}

function toggleTestExpand(sr) {
  if (expandedTestSrs.has(sr)) expandedTestSrs.delete(sr);
  else expandedTestSrs.add(sr);
  renderTestMatrix();
}

function selectAllTests() {
  window.TEST_MATRIX.forEach((t) => selectedTestSrs.add(t.sr));
  updateScopeSummary();
  renderTestMatrix();
  showToast('All 24 tests added to your Quotation Scope.');
}

function clearAllTests() {
  selectedTestSrs.clear();
  updateScopeSummary();
  renderTestMatrix();
  showToast('Quotation Scope cleared.');
}

function getSelectedTestsArray() {
  return Array.from(selectedTestSrs).sort((a, b) => a - b).map((sr) => window.TEST_MATRIX.find((t) => t.sr === sr));
}

function updateScopeSummary() {
  const count = selectedTestSrs.size;
  const badge = document.getElementById('selected-count-badge');
  const txt = document.getElementById('selected-summary-text');
  const input = document.getElementById('selected-tests-input');
  if (badge) badge.textContent = count;
  if (txt) txt.textContent = `${count} ${count === 1 ? 'test' : 'tests'} selected for Quotation Scope`;
  if (input) {
    input.value = getSelectedTestsArray()
      .map((t) => `#${String(t.sr).padStart(2, '0')} ${t.name} [${t.standard}]`)
      .join('\n');
  }
}

function renderTestMatrix() {
  const tableBody = document.getElementById('test-matrix-table-body');
  const mobileCards = document.getElementById('test-matrix-mobile-cards');
  const countEl = document.getElementById('test-count-indicator');
  if (!tableBody || !mobileCards) return;

  const q = testSearchQuery.trim().toLowerCase();
  const filtered = window.TEST_MATRIX.filter((t) => {
    const matchesCat = activeTestCategory === 'All' || t.category === activeTestCategory;
    if (!matchesCat) return false;
    if (!q) return true;
    return (
      String(t.sr).includes(q) ||
      t.name.toLowerCase().includes(q) ||
      t.standard.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q)
    );
  });

  if (countEl) countEl.textContent = `SHOWING ${filtered.length} OF ${window.TEST_MATRIX.length} TESTS`;

  if (filtered.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="6" class="py-10 text-center text-zinc-500 font-mono text-xs">No tests match your search or category filter.</td></tr>`;
    mobileCards.innerHTML = `<div class="rounded-md bg-bt-light border border-bt-line p-8 text-center text-xs font-mono text-zinc-500">No tests match your search or category filter.</div>`;
    return;
  }

  tableBody.innerHTML = filtered.map((t) => {
    const isSel = selectedTestSrs.has(t.sr);
    const isExp = expandedTestSrs.has(t.sr);
    const srStr = String(t.sr).padStart(2, '0');
    return `
      <tr class="${isSel ? 'bg-bt-gray' : 'hover:bg-bt-gray/60'} transition">
        <td class="py-3 px-4 text-center">
          <input type="checkbox" ${isSel ? 'checked' : ''} onchange="toggleTestSelection(${t.sr})" aria-label="Select test ${t.sr}" class="w-4 h-4 rounded border-zinc-400 accent-zinc-900 cursor-pointer" />
        </td>
        <td class="py-3 px-3 font-mono font-bold text-zinc-900 tabular-nums">${srStr}</td>
        <td class="py-3 px-4 font-semibold text-zinc-900">${t.name}</td>
        <td class="py-3 px-4 whitespace-nowrap"><span class="px-2 py-0.5 rounded bg-bt-gray border border-bt-line text-zinc-900 font-mono text-[11px] font-bold">${t.standard}</span></td>
        <td class="py-3 px-4 text-xs text-zinc-600 whitespace-nowrap">${t.category}</td>
        <td class="py-3 px-4 text-right whitespace-nowrap">
          <button type="button" onclick="toggleTestExpand(${t.sr})" class="px-2.5 py-1 rounded font-mono text-[11px] font-bold border transition ${isExp ? 'bg-bt-panel text-white border-bt-panel' : 'bg-bt-light text-zinc-700 border-bt-line hover:border-zinc-900'}">${isExp ? 'HIDE' : 'SPECS'}</button>
        </td>
      </tr>
      ${isExp ? `
        <tr class="bg-bt-gray/80">
          <td colspan="6" class="px-6 py-4">
            <div class="grid md:grid-cols-3 gap-4 text-xs leading-relaxed">
              <div class="p-3 rounded bg-bt-light border border-bt-line"><div class="font-mono uppercase text-[10px] font-bold text-zinc-500 mb-1">TEST OBJECTIVE</div><p class="text-zinc-800">${t.objective}</p></div>
              <div class="p-3 rounded bg-bt-light border border-bt-line"><div class="font-mono uppercase text-[10px] font-bold text-zinc-500 mb-1">EVALUATION METHOD</div><p class="text-zinc-800">${t.method}</p></div>
              <div class="p-3 rounded bg-bt-light border border-bt-line"><div class="font-mono uppercase text-[10px] font-bold text-bt-pass mb-1">PASS CRITERIA</div><p class="text-zinc-800">${t.criteria}</p></div>
            </div>
          </td>
        </tr>
      ` : ''}
    `;
  }).join('');

  mobileCards.innerHTML = filtered.map((t) => {
    const isSel = selectedTestSrs.has(t.sr);
    const isExp = expandedTestSrs.has(t.sr);
    const srStr = String(t.sr).padStart(2, '0');
    return `
      <div class="rounded-md border p-4 transition ${isSel ? 'bg-bt-gray border-zinc-900' : 'bg-bt-light border-bt-line'}">
        <div class="flex items-start gap-3">
          <input type="checkbox" ${isSel ? 'checked' : ''} onchange="toggleTestSelection(${t.sr})" aria-label="Select test ${t.sr}" class="mt-1 w-4 h-4 accent-zinc-900 shrink-0" />
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 mb-1 font-mono text-[10px] font-bold">
              <span class="px-2 py-0.5 rounded bg-bt-panel text-white">#${srStr}</span>
              <span class="px-2 py-0.5 rounded bg-bt-gray border border-bt-line text-zinc-900">${t.standard}</span>
            </div>
            <div class="text-sm font-bold text-zinc-900 leading-snug mb-2">${t.name}</div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] text-zinc-500">${t.category}</span>
              <button type="button" onclick="toggleTestExpand(${t.sr})" class="px-2.5 py-1 rounded font-mono text-[10px] font-bold border ${isExp ? 'bg-bt-panel text-white border-bt-panel' : 'bg-bt-gray text-zinc-800 border-bt-line'}">${isExp ? 'HIDE' : 'SPECS'}</button>
            </div>
          </div>
        </div>
        ${isExp ? `
          <div class="mt-3 pt-3 border-t border-bt-line space-y-2 text-xs text-zinc-800">
            <div><strong class="font-mono text-[10px] text-zinc-500 uppercase">Objective:</strong> ${t.objective}</div>
            <div><strong class="font-mono text-[10px] text-zinc-500 uppercase">Method:</strong> ${t.method}</div>
            <div><strong class="font-mono text-[10px] text-bt-pass uppercase">Pass Criteria:</strong> ${t.criteria}</div>
          </div>
        ` : ''}
      </div>
    `;
  }).join('');
}

// --------------------------------------------------------------------------
// 6. EXECUTIVE PRINT-ONLY A4 PDF SCOPE SHEET
// --------------------------------------------------------------------------
function printScopePDF() {
  const selected = getSelectedTestsArray();
  const testsToPrint = selected.length > 0 ? selected : window.TEST_MATRIX;
  const catEl = document.getElementById('fCategory');
  const category = catEl ? catEl.value : 'Bus (AIS 052 Rev. 1)';

  document.getElementById('print-date').textContent = new Date().toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric'
  });
  document.getElementById('print-vehicle-category').textContent = category;
  document.getElementById('print-scope-subtitle').textContent = selected.length > 0
    ? `Custom Selected Scope: ${selected.length} of 24 Tests`
    : 'Complete Regulatory Checklist: All 24 Mandatory Tests';

  document.getElementById('print-table-body').innerHTML = testsToPrint.map((t) => `
    <tr>
      <td style="text-align:center; font-weight:700;">${String(t.sr).padStart(2, '0')}</td>
      <td><strong>${t.name}</strong></td>
      <td>${t.standard}</td>
      <td>${t.category}</td>
    </tr>
  `).join('');

  window.print();
}

// --------------------------------------------------------------------------
// 7. RULE 93 VALIDATOR, AXLE LOAD / CG & TAC ESTIMATOR
// --------------------------------------------------------------------------
function setRule93Class(clsKey) {
  if (!window.RULE93_CLASSES[clsKey]) return;
  currentRule93Class = clsKey;
  document.querySelectorAll('.r93-class-btn').forEach((btn) => {
    const active = btn.id === 'r93-cls-' + clsKey;
    btn.className = active
      ? 'r93-class-btn px-3 py-1.5 rounded border font-bold transition bg-bt-panel text-white border-bt-panel'
      : 'r93-class-btn px-3 py-1.5 rounded border font-bold transition bg-bt-light text-zinc-700 border-bt-line hover:border-zinc-900';
  });
  runRule93Calc();
}

function setDiagEl(id, text, pass) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = text;
  el.className = pass ? 'font-bold text-bt-pass tabular-nums' : 'font-bold text-bt-fail tabular-nums';
}

function runRule93Calc() {
  const lim = window.RULE93_CLASSES[currentRule93Class] || window.RULE93_CLASSES.std_ac;
  const wb = Math.max(1, parseFloat(document.getElementById('calcWb').value) || 0);
  const roh = parseFloat(document.getElementById('calcRoh').value) || 0;
  const len = parseFloat(document.getElementById('calcLength').value) || 0;
  const w = parseFloat(document.getElementById('calcWidth').value) || 0;
  const h = parseFloat(document.getElementById('calcHeight').value) || 0;
  const step = parseFloat(document.getElementById('calcStep').value) || 0;

  const maxRoh = Math.round(wb * 0.60);
  const ratio = (roh / wb) * 100;
  const rohMargin = maxRoh - roh;
  const okRoh = ratio <= 60;
  const okLen = len <= lim.maxLen;
  const okW = w <= lim.maxW;
  const okH = h <= lim.maxH;
  const okStep = step <= lim.maxStep;

  document.getElementById('lblLenLim').textContent = `OVERALL LENGTH (≤ ${lim.maxLen}mm):`;
  document.getElementById('lblWidthLim').textContent = `WIDTH (≤ ${lim.maxW}mm):`;
  document.getElementById('lblHeightLim').textContent = `HEIGHT (≤ ${lim.maxH}mm):`;
  document.getElementById('lblStepLim').textContent = `FIRST STEP (≤ ${lim.maxStep}mm):`;

  setDiagEl('resRoh', `${ratio.toFixed(1)}% [${okRoh ? 'PASS' : 'FAIL'}]`, okRoh);
  document.getElementById('resMaxRoh').textContent = `${maxRoh} mm (${rohMargin >= 0 ? '+' : ''}${rohMargin}mm)`;
  document.getElementById('resMaxRoh').className = rohMargin >= 0 ? 'font-bold text-white tabular-nums' : 'font-bold text-bt-fail tabular-nums';
  setDiagEl('resLength', `${len}mm [${okLen ? 'PASS' : 'FAIL'}]`, okLen);
  setDiagEl('resWidth', `${w}mm [${okW ? 'PASS' : 'FAIL'}]`, okW);
  setDiagEl('resHeight', `${h}mm [${okH ? 'PASS' : 'FAIL'}]`, okH);
  setDiagEl('resStep', `${step}mm [${okStep ? 'PASS' : 'FAIL'}]`, okStep);

  const allPass = okRoh && okLen && okW && okH && okStep;
  const badge = document.getElementById('r93OverallBadge');
  badge.textContent = allPass ? 'STATUS: ALL PASS' : 'STATUS: FAIL — CHECK LIMITS';
  badge.className = allPass
    ? 'px-2.5 py-0.5 rounded bg-bt-pass/15 text-bt-pass border border-bt-pass/40 font-bold'
    : 'px-2.5 py-0.5 rounded bg-bt-fail/15 text-bt-fail border border-bt-fail/40 font-bold';
}

function sendRule93WhatsApp() {
  const lim = window.RULE93_CLASSES[currentRule93Class];
  openWhatsAppWithText(
    `Hello Bus Tech Engineering,\nPlease audit these CMVR Rule 93 / AIS 052 dimensions (${lim.label}):\n• WB: ${document.getElementById('calcWb').value} mm | ROH: ${document.getElementById('calcRoh').value} mm (${document.getElementById('resRoh').textContent})\n• Length: ${document.getElementById('calcLength').value} mm | Width: ${document.getElementById('calcWidth').value} mm | Height: ${document.getElementById('calcHeight').value} mm\n• First Step: ${document.getElementById('calcStep').value} mm`
  );
}

function applyAxlePreset(key) {
  const p = window.AXLE_PRESETS[key];
  if (!p) return;
  document.getElementById('cgWb').value = p.wb;
  document.getElementById('cgTrack').value = p.track;
  document.getElementById('cgChFront').value = p.chF;
  document.getElementById('cgChRear').value = p.chR;
  document.getElementById('cgBodyWt').value = p.bodyWt;
  document.getElementById('cgBodyDist').value = p.bodyDist;
  document.getElementById('cgPayWt').value = p.payWt;
  document.getElementById('cgPayDist').value = p.payDist;
  document.getElementById('cgPayHeight').value = p.payH;
  document.getElementById('cgFawLim').value = p.fawLim;
  document.getElementById('cgRawLim').value = p.rawLim;

  document.querySelectorAll('.axle-preset-btn').forEach((btn) => {
    const active = btn.id === 'preset-' + key;
    btn.className = active
      ? 'axle-preset-btn px-3 py-1.5 rounded border font-bold transition bg-bt-panel text-white border-bt-panel'
      : 'axle-preset-btn px-3 py-1.5 rounded border font-bold transition bg-bt-light text-zinc-700 border-bt-line hover:border-zinc-900';
  });
  runAxleCgCalc();
}

function computeAxleCgData() {
  const wb = Math.max(500, parseFloat(document.getElementById('cgWb').value) || 5800);
  const track = Math.max(1000, parseFloat(document.getElementById('cgTrack').value) || 2020);
  const chF = Math.max(0, parseFloat(document.getElementById('cgChFront').value) || 0);
  const chR = Math.max(0, parseFloat(document.getElementById('cgChRear').value) || 0);
  const bodyWt = Math.max(0, parseFloat(document.getElementById('cgBodyWt').value) || 0);
  const bodyDist = parseFloat(document.getElementById('cgBodyDist').value) || 0;
  const payWt = Math.max(0, parseFloat(document.getElementById('cgPayWt').value) || 0);
  const payDist = parseFloat(document.getElementById('cgPayDist').value) || 0;
  const payH = parseFloat(document.getElementById('cgPayHeight').value) || 1800;
  const fawLim = Math.max(1, parseFloat(document.getElementById('cgFawLim').value) || 6500);
  const rawLim = Math.max(1, parseFloat(document.getElementById('cgRawLim').value) || 10200);

  const gvw = chF + chR + bodyWt + payWt;
  const raw = chR + (bodyWt * bodyDist + payWt * payDist) / wb;
  const faw = gvw - raw;
  const cgX = gvw > 0 ? ((chR * wb + bodyWt * bodyDist + payWt * payDist) / gvw) : 0;
  const cgZ = gvw > 0 ? (((chF + chR) * 750 + bodyWt * 1650 + payWt * payH) / gvw) : 0;
  const srtG = cgZ > 0 ? (track / (2 * cgZ)) : 0;
  const tiltDeg = Math.atan(srtG) * (180 / Math.PI);
  const gvwLim = fawLim + rawLim;
  return { wb, track, gvw, gvwLim, faw, fawLim, raw, rawLim, cgX, cgZ, srtG, tiltDeg };
}

function runAxleCgCalc() {
  const d = computeAxleCgData();
  const fawPct = (d.faw / d.fawLim) * 100;
  const rawPct = (d.raw / d.rawLim) * 100;
  const gvwPct = (d.gvw / d.gvwLim) * 100;
  const fawOk = d.faw <= d.fawLim && d.faw >= 0;
  const rawOk = d.raw <= d.rawLim && d.raw >= 0;
  const gvwOk = d.gvw <= d.gvwLim;
  const tiltOk = d.tiltDeg >= 28;
  const allOk = fawOk && rawOk && gvwOk && tiltOk;

  const setBar = (id, textId, pct, text, ok) => {
    const bar = document.getElementById(id);
    const txt = document.getElementById(textId);
    bar.style.width = `${Math.max(0, Math.min(100, pct)).toFixed(1)}%`;
    bar.className = `h-full transition-all duration-200 ${ok ? 'bg-bt-pass' : 'bg-bt-fail'}`;
    txt.textContent = text;
    txt.className = `font-bold tabular-nums ${ok ? 'text-bt-pass' : 'text-bt-fail'}`;
  };

  setBar('barFaw', 'outFawText', fawPct, `${Math.round(d.faw).toLocaleString()} / ${Math.round(d.fawLim).toLocaleString()} kg (${fawPct.toFixed(1)}%) ${fawOk ? '[PASS]' : '[OVERLOAD]'}`, fawOk);
  setBar('barRaw', 'outRawText', rawPct, `${Math.round(d.raw).toLocaleString()} / ${Math.round(d.rawLim).toLocaleString()} kg (${rawPct.toFixed(1)}%) ${rawOk ? '[PASS]' : '[OVERLOAD]'}`, rawOk);
  setBar('barGvw', 'outGvwText', gvwPct, `${Math.round(d.gvw).toLocaleString()} / ${Math.round(d.gvwLim).toLocaleString()} kg ${gvwOk ? '[PASS]' : '[OVERLOAD]'}`, gvwOk);

  document.getElementById('outCgCoords').textContent = `${Math.round(d.cgX).toLocaleString()} / ${Math.round(d.cgZ).toLocaleString()} mm`;
  const srtEl = document.getElementById('outSrtText');
  srtEl.textContent = `${d.srtG.toFixed(2)}g • ${d.tiltDeg.toFixed(1)}° [${tiltOk ? 'PASS' : 'FAIL'}]`;
  srtEl.className = `font-bold tabular-nums mt-0.5 ${tiltOk ? 'text-bt-pass' : 'text-bt-fail'}`;

  const badge = document.getElementById('axleOverallBadge');
  const statusTxt = document.getElementById('outCgStatusText');
  badge.textContent = allOk ? 'AXLES & CG: PASS' : 'ALERT: OVERLOAD / TILT FAIL';
  badge.className = allOk
    ? 'px-2.5 py-0.5 rounded bg-bt-pass/15 text-bt-pass border border-bt-pass/40 font-bold'
    : 'px-2.5 py-0.5 rounded bg-bt-fail/15 text-bt-fail border border-bt-fail/40 font-bold';
  statusTxt.textContent = allOk ? 'COMPLIANT' : 'CHECK LIMITS';
  statusTxt.className = `text-[10px] font-bold ${allOk ? 'text-bt-pass' : 'text-bt-fail'}`;

  const normX = Math.max(-0.15, Math.min(1.15, d.cgX / d.wb));
  const mx = 110 + normX * (330 - 110);
  const my = Math.max(30, Math.min(78, 86 - (d.cgZ / 2600) * 52));
  const marker = document.getElementById('cgMarkerGroup');
  marker.setAttribute('transform', `translate(${mx.toFixed(1)}, ${my.toFixed(1)})`);
  marker.querySelector('circle').setAttribute('fill', allOk ? '#10B981' : '#EF4444');
}

function buildAxleCgReportText() {
  const d = computeAxleCgData();
  return `Bus Tech Engineering — Bus Axle & CG Report\n• GVW: ${Math.round(d.gvw)} / ${Math.round(d.gvwLim)} kg\n• FAW: ${Math.round(d.faw)} / ${Math.round(d.fawLim)} kg\n• RAW: ${Math.round(d.raw)} / ${Math.round(d.rawLim)} kg\n• CG (X / Z): ${Math.round(d.cgX)} / ${Math.round(d.cgZ)} mm\n• Tilt Stability: ${d.srtG.toFixed(2)}g (${d.tiltDeg.toFixed(1)}°)`;
}
function copyAxleCgReport() { copyText(buildAxleCgReportText(), 'Axle & CG report copied!'); }
function sendAxleCgWhatsApp() { openWhatsAppWithText(buildAxleCgReportText()); }

function setEstParam(param, val) {
  estimatorState[param] = val;
  updateEstimatorButtons();
  renderEstimatorOutput();
}

function updateEstimatorButtons() {
  document.querySelectorAll('.est-btn').forEach((btn) => {
    const active = estimatorState[btn.getAttribute('data-est-param')] === btn.getAttribute('data-est-val');
    btn.className = active
      ? 'est-btn py-2 px-3 rounded border font-bold transition bg-bt-panel text-white border-bt-panel'
      : 'est-btn py-2 px-3 rounded border font-bold transition bg-bt-gray text-zinc-700 border-bt-line hover:border-zinc-900';
  });
}

function computeEstimatorProfile() {
  const bMap = {
    bus:       { label: 'Bus (AIS 052 Rev. 1)', stds: ['AIS 052 (Rev. 1)', 'AIS 023 Seats', 'AIS 068 Framing', 'AIS 008 Lamps', 'RUPD / SUPD', '28° Tilt Stability'], tests: ['Rollover FEA & physical check', 'Window retention & framing', 'Power door anti-pinch', 'Non-CEV weighment & CEL/EEG'] },
    school:    { label: 'School Bus (AIS 063)', stds: ['AIS 063 School', 'AIS 052 (Rev. 1)', 'AIS 135 FDSS', 'AIS 140 VLTD/SOS', 'AIS 023 Seats', 'IS 15061 Fire'], tests: ['Child-safe seats & barriers', '40 km/h speed governor check', 'Stop arm, yellow livery & guard', 'FDSS, VLTD, CCTV & panic SOS'] },
    sleeper:   { label: 'Sleeper Bus (AIS 119)', stds: ['AIS 119 Sleeper', 'AIS 052 (Rev. 1)', 'AIS 135 FDSS', 'IS 15061 Fire', 'AIS 140 VLTD', '28° Tilt Stability'], tests: ['Upper/lower berth geometry', 'FDSS + cabin smoke detection', 'Mattress/curtain burn rate', 'Tilt-table stability & egress'] },
    ambulance: { label: 'Ambulance (AIS 125 Part 1)', stds: ['AIS 125 Part 1', 'CMVR', 'AIS 008 Lamps', 'AIS 023 Seats', 'Electrical Isolation', 'HVAC Hygiene'], tests: ['Stretcher lock & attendant seat', 'Medical O2 cylinder securing', 'Lightbar & siren dB(A) check', 'Sanitizable interior audit'] },
    caravan:   { label: 'Caravan / Motorhome (AIS 124)', stds: ['AIS 124 SPV', 'AIS 052', 'CMVR', 'Dual-Battery / LPG', 'CG & Axle Balance', 'VEL / CSC Dossier'], tests: ['Roof/slide-out structure check', 'Water tank & furniture CG audit', 'Genset/inverter/LPG safety', 'Pan-India SPV RTO pack'] }
  };
  const clsLabel = { M2: 'M2 (≤5T)', M3: 'M3 (4x2)', M3M: 'M3 Multi-Axle' }[estimatorState.cls];
  const scopeMap = {
    new: { label: 'New TAC', time: '5 – 8 Weeks', agency: 'GARC (Chennai) minimizes South India transit cost; ICAT (Manesar), ARAI/CIRT (Pune), VRDE & NATRAX support full AIS portfolios.' },
    ext: { label: 'Variant Extension', time: '3 – 5 Weeks', agency: 'Delta CAD and comparison report filed with the parent issuing agency.' },
    cop: { label: 'CoP / AIS 153', time: '2 – 4 Weeks', agency: 'Plant QA documentation and sample vehicle conformity audit under body builder accreditation.' }
  }[estimatorState.scope];

  const info = bMap[estimatorState.body];
  return { title: `${info.label} — ${clsLabel} (${scopeMap.label})`, timeline: scopeMap.time, stds: info.stds, tests: info.tests, agency: scopeMap.agency };
}

function renderEstimatorOutput() {
  const p = computeEstimatorProfile();
  document.getElementById('estResultTitle').textContent = p.title;
  document.getElementById('estTimeline').textContent = p.timeline;
  document.getElementById('estStandardsList').innerHTML = p.stds.map((s) =>
    `<div class="bg-bt-panel border border-bt-border rounded px-3 py-2 font-mono text-[11px] font-bold text-zinc-200"><i class="fa-solid fa-check text-bt-pass mr-2"></i>${s}</div>`
  ).join('');
  document.getElementById('estTestsList').innerHTML = p.tests.map((t) =>
    `<li><span class="text-zinc-500 mr-1.5">&rsaquo;</span>${t}</li>`
  ).join('');
  document.getElementById('estAgencyText').textContent = p.agency;
}

function applyEstimatorToContact() {
  const p = computeEstimatorProfile();
  navigateTo('contact');
  document.getElementById('fDetails').value = `Estimated Profile: ${p.title}\nApplicable Standards: ${p.stds.join(', ')}\nEst. Timeline: ${p.timeline}`;
  saveDispatchDraft();
  showToast('Estimator profile transferred to Dispatch form.');
}
function copyEstimatorSummary() {
  const p = computeEstimatorProfile();
  copyText(`Bus Tech Engineering TAC Matrix: ${p.title}\nTimeline: ${p.timeline}\nStandards: ${p.stds.join(', ')}`, 'TAC matrix copied!');
}
function sendEstimatorToWhatsApp() {
  const p = computeEstimatorProfile();
  openWhatsAppWithText(`Hello Bus Tech Engineering,\nPlease share a TAC quote & schedule for:\n• ${p.title}\n• Standards: ${p.stds.join(', ')}\n• Est. Timeline: ${p.timeline}`);
}

// --------------------------------------------------------------------------
// 8. DISPATCH FORM (WEB3FORMS + GRACEFUL FALLBACK + AUTOSAVE) & WHATSAPP
// --------------------------------------------------------------------------
function buildEnquiryDossierText() {
  const name = document.getElementById('fPerson').value.trim() || 'Not specified';
  const company = document.getElementById('fCompany').value.trim() || 'Not specified';
  const phone = document.getElementById('fPhone').value.trim() || 'Not specified';
  const email = document.getElementById('fEmail').value.trim() || 'Not specified';
  const chassis = document.getElementById('fChassis').value.trim() || 'Not specified';
  const category = document.getElementById('fCategory').value;
  const agency = document.getElementById('fAgency').value;
  const notes = document.getElementById('fDetails').value.trim() || 'None';
  const selected = getSelectedTestsArray();

  const testList = selected.length > 0
    ? selected.map((t, i) => `${i + 1}. [Sr.${t.sr}] ${t.name} (${t.standard})`).join('\n')
    : 'Full Vehicle Homologation / All Applicable AIS 052 Tests';

  return [
    '*HOMOLOGATION ENQUIRY — BUS TECH ENGINEERING*',
    `Vehicle Category: ${category}`,
    `Company / Builder: ${company}`,
    `Contact Name: ${name}`,
    `Phone: ${phone} | Email: ${email}`,
    `Chassis OEM: ${chassis}`,
    `Preferred Agency: ${agency}`,
    '',
    `*Selected Test Scope (${selected.length || 'All 24'}):*`,
    testList,
    '',
    `Notes: ${notes}`
  ].join('\n');
}

function openWhatsAppScope() {
  openWhatsAppWithText(buildEnquiryDossierText());
}

function saveDispatchDraft() {
  try {
    const draft = {
      company: document.getElementById('fCompany').value,
      person: document.getElementById('fPerson').value,
      email: document.getElementById('fEmail').value,
      phone: document.getElementById('fPhone').value,
      category: document.getElementById('fCategory').value,
      agency: document.getElementById('fAgency').value,
      chassis: document.getElementById('fChassis').value,
      details: document.getElementById('fDetails').value
    };
    localStorage.setItem(window.BT_CONFIG.storageKey, JSON.stringify(draft));
  } catch (_) {}
}

function loadDispatchDraft() {
  try {
    const raw = localStorage.getItem(window.BT_CONFIG.storageKey);
    if (!raw) return;
    const d = JSON.parse(raw);
    if (d.company) document.getElementById('fCompany').value = d.company;
    if (d.person) document.getElementById('fPerson').value = d.person;
    if (d.email) document.getElementById('fEmail').value = d.email;
    if (d.phone) document.getElementById('fPhone').value = d.phone;
    if (d.category) document.getElementById('fCategory').value = d.category;
    if (d.agency) document.getElementById('fAgency').value = d.agency;
    if (d.chassis) document.getElementById('fChassis').value = d.chassis;
    if (d.details) document.getElementById('fDetails').value = d.details;
  } catch (_) {}
}

async function handleFormSubmit(e) {
  e.preventDefault();
  const statusPanel = document.getElementById('formSuccessMessage');
  const submitBtn = document.getElementById('submit-enquiry-btn');
  const dossierText = buildEnquiryDossierText();
  const category = document.getElementById('fCategory').value;
  const company = document.getElementById('fCompany').value.trim();
  const ref = `BTE-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
  lastSubmittedTicketSummary = `Ref: ${ref}\n${dossierText}`;

  if (window.BT_CONFIG.web3formsKey && window.BT_CONFIG.web3formsKey !== 'YOUR_WEB3FORMS_ACCESS_KEY') {
    submitBtn.disabled = true;
    submitBtn.textContent = 'SUBMITTING...';
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: window.BT_CONFIG.web3formsKey,
          subject: `Homologation Enquiry: ${category} — ${company} (${ref})`,
          from_name: document.getElementById('fPerson').value.trim(),
          message: dossierText
        })
      });
      const data = await res.json();
      if (data.success) {
        statusPanel.classList.remove('hidden');
        document.getElementById('ticketRefId').textContent = ref;
        try { localStorage.removeItem(window.BT_CONFIG.storageKey); } catch (_) {}
        showToast(`Enquiry submitted successfully (${ref})!`);
        return;
      }
    } catch (_) {
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'REQUEST TAC';
    }
  }

  // Graceful fallback with ticket + instant WhatsApp / mailto / Copy
  const mailtoHref = `mailto:${window.BT_CONFIG.email}?subject=${encodeURIComponent(`Homologation Enquiry: ${category} — ${company} (${ref})`)}&body=${encodeURIComponent(dossierText)}`;
  document.getElementById('ticketRefId').textContent = ref;
  document.getElementById('mailtoFallbackLink').href = mailtoHref;
  statusPanel.classList.remove('hidden');
  try { localStorage.removeItem(window.BT_CONFIG.storageKey); } catch (_) {}
  showToast(`Technical dossier ready (${ref}).`);
}

function sendLastTicketToWhatsApp() {
  openWhatsAppWithText(lastSubmittedTicketSummary || buildEnquiryDossierText());
}
function openWhatsAppWithText(message) {
  window.open(`https://wa.me/${window.BT_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
}

function toggleFaq(id) {
  const body = document.getElementById('faq-body-' + id);
  const icon = document.getElementById('faq-icon-' + id);
  const isHidden = body.classList.contains('hidden');
  body.classList.toggle('hidden');
  icon.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)';
}

function copyText(text, msg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(msg)).catch(() => showToast(msg));
  } else {
    showToast(msg);
  }
}

function showToast(message, isError = false) {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = `pointer-events-auto px-4 py-2.5 rounded-md border font-mono text-xs font-bold shadow-lg transition ${isError ? 'bg-bt-fail text-white border-bt-failDark' : 'bg-bt-panel text-white border-bt-border'}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 250); }, 2800);
}

// --------------------------------------------------------------------------
// 9. INITIALIZATION
// --------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('currentYear').textContent = new Date().getFullYear();
  selectCadVehicle('bus');
  renderVerticals();
  renderCertificationProcess();
  renderTestCategoryPills();
  renderTestMatrix();
  updateScopeSummary();
  runRule93Calc();
  applyAxlePreset('std');
  updateEstimatorButtons();
  renderEstimatorOutput();
  loadDispatchDraft();

  const searchInput = document.getElementById('test-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      testSearchQuery = e.target.value;
      renderTestMatrix();
    });
  }
  const form = document.getElementById('tacInquiryForm');
  if (form) form.addEventListener('input', saveDispatchDraft);

  const hash = (window.location.hash || '').replace('#', '');
  if (['home', 'services', 'standards', 'customers', 'estimator', 'contact'].includes(hash)) {
    navigateTo(hash, false);
  }
});
