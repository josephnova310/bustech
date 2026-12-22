// ==========================================================================
// BUS TECH ENGINEERING — AUTHENTIC DATA REPOSITORY
// 5 Vehicle Verticals, 2D CAD Blueprints, 6-Stage CMVR Process,
// 24-Test AIS 052 / ICAT Matrix, Agencies & Presets
// ==========================================================================

window.BT_CONFIG = {
  companyName: 'Bus Tech Engineering',
  whatsappNumber: '919846264646',
  phoneDisplay: '+91 9846 26 4646',
  email: 'Sreekanthpadmarajan@gmail.com',
  addressLine1: "No.294/16, 'Nandanam', Kongothra Lane,",
  addressLine2: 'Parakkadavu, Nedumbassery, Ernakulam, Kerala - 683 585',
  web3formsKey: 'YOUR_WEB3FORMS_ACCESS_KEY',
  storageKey: 'bustech_dispatch_draft_v2'
};

window.PAGE_TITLES = {
  home: 'Bus Tech Engineering | AIS 052 Bus Body Homologation, Design & CMVR Consultancy India',
  services: 'CAD/CAE Deliverables & 6-Stage CMVR Process | Bus Tech Engineering',
  standards: '24-Test AIS 052 / ICAT Homologation Matrix | Bus Tech Engineering',
  customers: '5 Vehicle Verticals (Bus, School, Sleeper, Ambulance, Caravan) | Bus Tech Engineering',
  estimator: 'Rule 93 Validator, Axle/CG Calculator & TAC Estimator | Bus Tech Engineering',
  contact: 'Request TAC & Enquiry Desk (+91 9846 26 4646) | Bus Tech Engineering'
};

// --------------------------------------------------------------------------
// 1. MULTI-VEHICLE 2D CAD BLUEPRINT MODELS (5 AUTHENTIC VERTICALS)
// --------------------------------------------------------------------------
window.CAD_MODELS = {
  bus: {
    dwg: 'DWG: BTE-BUS-052',
    rev: 'REV 2.2',
    envelope: 'AIS 052 (REV. 1): M2 / M3 BUS | W ≤ 2600mm | H ≤ 3800mm | L ≤ 12000mm (15m MULTI)',
    svg: `
      <rect x="65" y="62" width="540" height="126" rx="10" fill="rgba(255,255,255,0.03)" stroke="#E4E4E7" stroke-width="1.8"/>
      <rect x="92" y="76" width="446" height="44" rx="3" fill="rgba(255,255,255,0.06)" stroke="#71717A" stroke-width="1.1"/>
      <line x1="166" y1="76" x2="166" y2="120" stroke="#52525B" stroke-width="1"/>
      <line x1="240" y1="76" x2="240" y2="120" stroke="#52525B" stroke-width="1"/>
      <line x1="314" y1="76" x2="314" y2="120" stroke="#52525B" stroke-width="1"/>
      <line x1="388" y1="76" x2="388" y2="120" stroke="#52525B" stroke-width="1"/>
      <line x1="462" y1="76" x2="462" y2="120" stroke="#52525B" stroke-width="1"/>
      <path d="M548 76 L602 76 L604 128 L548 128 Z" fill="rgba(255,255,255,0.09)" stroke="#A1A1AA" stroke-width="1.2"/>
      <rect x="506" y="76" width="32" height="108" fill="rgba(255,255,255,0.03)" stroke="#A1A1AA" stroke-width="1.1" stroke-dasharray="3 2"/>
      <rect x="245" y="49" width="160" height="13" rx="3" fill="#1C1C20" stroke="#A1A1AA" stroke-width="1.2"/>
      <rect x="135" y="57" width="46" height="5" fill="#71717A"/>
      <rect x="220" y="138" width="230" height="42" fill="none" stroke="#52525B" stroke-width="1" stroke-dasharray="5 3"/>
      <line x1="296" y1="138" x2="296" y2="180" stroke="#52525B" stroke-width="1"/>
      <line x1="373" y1="138" x2="373" y2="180" stroke="#52525B" stroke-width="1"/>
      <line x1="65" y1="188" x2="605" y2="188" stroke="#A1A1AA" stroke-width="1.6"/>
      <circle cx="170" cy="202" r="24" fill="#09090B" stroke="#D4D4D8" stroke-width="2.4"/><circle cx="170" cy="202" r="10" fill="#27272A"/>
      <circle cx="496" cy="202" r="24" fill="#09090B" stroke="#D4D4D8" stroke-width="2.4"/><circle cx="496" cy="202" r="10" fill="#27272A"/>
      <line x1="170" y1="234" x2="496" y2="234" stroke="#52525B" stroke-width="0.9"/>
      <text x="333" y="243" text-anchor="middle" fill="#A1A1AA" font-size="8" font-family="JetBrains Mono, monospace">WB: 5,800 mm</text>
      <line x1="620" y1="49" x2="620" y2="226" stroke="#52525B" stroke-width="0.9"/>
      <text x="633" y="138" text-anchor="middle" fill="#A1A1AA" font-size="7.5" font-family="JetBrains Mono, monospace" transform="rotate(-90 633 138)">H: 3,650 mm</text>
    `,
    hotspots: [
      { id: 'b1', x: 325, y: 55, label: '01. ROLLOVER FEA', code: 'AIS 052 (SR. 20–21)', badge: 'CAE & PHYSICAL', title: 'Superstructure Rollover Strength', desc: 'Virtual FEA and physical tilting-platform test ensuring roof pillars absorb energy without intruding into passenger survival space.', limit: 'Zero Intrusion', agency: 'ICAT/ARAI/CIRT/GARC' },
      { id: 'b2', x: 240, y: 98, label: '02. AIS 068 FRAMING', code: 'AIS 068 (SR. 3 & 22)', badge: 'GLAZING', title: 'Window Retention & Framing Test', desc: 'Validates glazing retention under load and mechanical strength of window extrusions, mullions, and corner joints.', limit: 'No Pane Ejection', agency: 'ICAT/ARAI/CIRT/GARC' },
      { id: 'b3', x: 522, y: 138, label: '03. SERVICE DOOR', code: 'AIS 052 (SR. 10)', badge: 'POWER DOOR', title: 'Power Operated Service Door', desc: 'Closing force measurement, anti-pinch obstacle reversal, emergency interior/exterior release valves, and step geometry.', limit: 'Anti-Pinch + ≤400mm', agency: 'ICAT/ARAI/CIRT/GARC' },
      { id: 'b4', x: 108, y: 158, label: '04. RUPD & SUPD', code: 'AIS 052 (SR. 7–8)', badge: 'UNDERRUN', title: 'Rear & Side Underrun Guards', desc: 'Dimensional clearance audit and static load verification preventing smaller vehicles and pedestrians from wedging underneath.', limit: 'AIS 052 Load Pass', agency: 'ICAT/ARAI/CIRT/GARC' },
      { id: 'b5', x: 335, y: 162, label: '05. STABILITY 28°', code: 'AIS 052 (SR. 6)', badge: 'TILT TABLE', title: 'Body Structure Stability & CG', desc: '28° tilt-table physical test or agency-verified 3D Centre-of-Gravity (CG) calculation under laden condition.', limit: '≥ 28° Tilt Stable', agency: 'ICAT/ARAI/CIRT/GARC' }
    ]
  },
  school: {
    dwg: 'DWG: BTE-SCH-063',
    rev: 'REV 2.2',
    envelope: 'AIS 063 SCHOOL BUS: CHILD-SAFE SEATS | AIS 135 FDSS | AIS 140 VLTD & PANIC SOS',
    svg: `
      <rect x="82" y="68" width="510" height="118" rx="8" fill="rgba(255,255,255,0.03)" stroke="#E4E4E7" stroke-width="1.8"/>
      <rect x="108" y="80" width="405" height="44" rx="2" fill="rgba(255,255,255,0.06)" stroke="#71717A" stroke-width="1.1"/>
      <line x1="108" y1="106" x2="513" y2="106" stroke="#A1A1AA" stroke-width="1"/>
      <line x1="108" y1="115" x2="513" y2="115" stroke="#A1A1AA" stroke-width="1"/>
      <line x1="188" y1="80" x2="188" y2="124" stroke="#52525B" stroke-width="1"/>
      <line x1="268" y1="80" x2="268" y2="124" stroke="#52525B" stroke-width="1"/>
      <line x1="348" y1="80" x2="348" y2="124" stroke="#52525B" stroke-width="1"/>
      <line x1="428" y1="80" x2="428" y2="124" stroke="#52525B" stroke-width="1"/>
      <rect x="520" y="128" width="16" height="16" rx="2" fill="#27272A" stroke="#E4E4E7" stroke-width="1.2"/>
      <path d="M538 80 L590 80 L592 128 L538 128 Z" fill="rgba(255,255,255,0.09)" stroke="#A1A1AA" stroke-width="1.2"/>
      <rect x="498" y="80" width="30" height="106" fill="none" stroke="#A1A1AA" stroke-width="1.1" stroke-dasharray="3 2"/>
      <line x1="82" y1="186" x2="592" y2="186" stroke="#A1A1AA" stroke-width="1.6"/>
      <circle cx="176" cy="202" r="23" fill="#09090B" stroke="#D4D4D8" stroke-width="2.4"/><circle cx="176" cy="202" r="10" fill="#27272A"/>
      <circle cx="482" cy="202" r="23" fill="#09090B" stroke="#D4D4D8" stroke-width="2.4"/><circle cx="482" cy="202" r="10" fill="#27272A"/>
      <line x1="176" y1="234" x2="482" y2="234" stroke="#52525B" stroke-width="0.9"/>
      <text x="329" y="243" text-anchor="middle" fill="#A1A1AA" font-size="8" font-family="JetBrains Mono, monospace">WB: 4,800 mm</text>
    `,
    hotspots: [
      { id: 'sc1', x: 308, y: 110, label: '01. GUARD RAILS', code: 'AIS 063 / SAFETY', badge: 'CHILD SAFE', title: 'Window Guard Bars & Emergency Egress', desc: 'Horizontal protective bars preventing leaning out while keeping emergency break-glass exits fully compliant.', limit: '≤ 100mm Spacing', agency: 'ICAT/ARAI/CIRT/GARC' },
      { id: 'sc2', x: 528, y: 136, label: '02. STOP ARM', code: 'AIS 063 / VISUAL', badge: 'EXTERIOR', title: 'Retractable Stop Arm & School Livery', desc: 'Highway-yellow livery, school bus signage, retro-reflective tape, and door-interlocked amber warning lights.', limit: 'AIS 063 Compliant', agency: 'ICAT/ARAI/CIRT/GARC' },
      { id: 'sc3', x: 268, y: 158, label: '03. AIS 140 / 135', code: 'AIS 140 + AIS 135', badge: 'MANDATORY', title: 'VLTD, Panic Buttons, CCTV & FDSS', desc: 'GPS/NavIC tracking, emergency panic switches, speed governor (40 km/h), and engine-bay Fire Detection & Suppression.', limit: '40 km/h + FDSS', agency: 'ICAT/ARAI/CIRT/GARC' },
      { id: 'sc4', x: 512, y: 176, label: '04. LOW STEP', code: 'AIS 063 / INGRESS', badge: 'ERGONOMICS', title: 'Low First Step & Dual Handrails', desc: 'Lower boarding step height, anti-skid flooring, and dual-height passenger grab rails tailored for students.', limit: '≤ 350mm First Step', agency: 'ICAT/ARAI/CIRT/GARC' }
    ]
  },
  sleeper: {
    dwg: 'DWG: BTE-SLP-119',
    rev: 'REV 2.2',
    envelope: 'AIS 119 SLEEPER COACH: DOUBLE-DECK BERTHS | AIS 135 FDSS | TILT STABILITY ≥ 28°',
    svg: `
      <rect x="65" y="54" width="540" height="134" rx="8" fill="rgba(255,255,255,0.03)" stroke="#E4E4E7" stroke-width="1.8"/>
      <rect x="92" y="66" width="440" height="32" rx="2" fill="rgba(255,255,255,0.05)" stroke="#71717A" stroke-width="1"/>
      <rect x="92" y="108" width="440" height="32" rx="2" fill="rgba(255,255,255,0.05)" stroke="#71717A" stroke-width="1"/>
      <line x1="180" y1="66" x2="180" y2="140" stroke="#52525B" stroke-width="1"/>
      <line x1="268" y1="66" x2="268" y2="140" stroke="#52525B" stroke-width="1"/>
      <line x1="356" y1="66" x2="356" y2="140" stroke="#52525B" stroke-width="1"/>
      <line x1="444" y1="66" x2="444" y2="140" stroke="#52525B" stroke-width="1"/>
      <rect x="260" y="42" width="150" height="12" rx="2" fill="#1C1C20" stroke="#A1A1AA" stroke-width="1.2"/>
      <path d="M546 66 L602 66 L604 128 L546 128 Z" fill="rgba(255,255,255,0.09)" stroke="#A1A1AA" stroke-width="1.2"/>
      <rect x="506" y="74" width="30" height="112" fill="none" stroke="#A1A1AA" stroke-width="1.1" stroke-dasharray="3 2"/>
      <rect x="65" y="104" width="12" height="50" fill="none" stroke="#D4D4D8" stroke-width="1.4" stroke-dasharray="3 2"/>
      <line x1="65" y1="188" x2="605" y2="188" stroke="#A1A1AA" stroke-width="1.6"/>
      <circle cx="152" cy="202" r="24" fill="#09090B" stroke="#D4D4D8" stroke-width="2.4"/><circle cx="152" cy="202" r="10" fill="#27272A"/>
      <circle cx="212" cy="202" r="24" fill="#09090B" stroke="#D4D4D8" stroke-width="2.4"/><circle cx="212" cy="202" r="10" fill="#27272A"/>
      <circle cx="500" cy="202" r="24" fill="#09090B" stroke="#D4D4D8" stroke-width="2.4"/><circle cx="500" cy="202" r="10" fill="#27272A"/>
      <line x1="182" y1="234" x2="500" y2="234" stroke="#52525B" stroke-width="0.9"/>
      <text x="341" y="243" text-anchor="middle" fill="#A1A1AA" font-size="8" font-family="JetBrains Mono, monospace">WB: 6,600 mm (MULTI-AXLE)</text>
    `,
    hotspots: [
      { id: 's1', x: 268, y: 82, label: '01. BERTH GEOMETRY', code: 'AIS 119 / BERTH', badge: 'DOUBLE DECK', title: 'Upper & Lower Berth Clearances', desc: 'Structural load strength, ladder access, anti-fall guardrails, and dimensional clearances for upper and lower sleeper berths.', limit: '1800 × 650 × 700mm', agency: 'ICAT/ARAI/CIRT/GARC' },
      { id: 's2', x: 356, y: 124, label: '02. FR INTERIORS', code: 'IS 15061 / AIS 119', badge: 'FIRE AUDIT', title: 'Fire-Retardant Material Audit', desc: 'Flammability compliance for mattresses, upholstery, curtains, FRP linings, adhesives, and cabin flooring.', limit: '≤ 100 mm/min Burn', agency: 'ICAT/ARAI/CIRT/GARC' },
      { id: 's3', x: 74, y: 128, label: '03. ESCAPE HATCH', code: 'AIS 119 / EGRESS', badge: 'EVACUATION', title: 'Rear Emergency Exit & Gangway', desc: 'Unobstructed gangway width/height, rear emergency door, escape hatches, and hammer placement across sleeper bays.', limit: 'Full Escape Path', agency: 'ICAT/ARAI/CIRT/GARC' },
      { id: 's4', x: 335, y: 48, label: '04. AIS 135 FDSS', code: 'AIS 135 / FIRE', badge: 'MANDATORY', title: 'Fire Detection & Suppression System', desc: 'Automatic engine-bay suppression combined with passenger cabin smoke/thermal detection and driver alarm buzzer.', limit: 'FDSS + FDAS Active', agency: 'ICAT/ARAI/CIRT/GARC' }
    ]
  },
  ambulance: {
    dwg: 'DWG: BTE-AMB-125',
    rev: 'REV 2.2',
    envelope: 'AIS 125 (PART 1): TYPE A / B / C / D AMBULANCE | STRETCHER ANCHORAGE | O2 SAFETY',
    svg: `
      <rect x="135" y="72" width="335" height="116" rx="6" fill="rgba(255,255,255,0.03)" stroke="#E4E4E7" stroke-width="1.8"/>
      <!-- Driver Cab -->
      <path d="M470 96 L532 96 L562 138 L562 188 L470 188 Z" fill="rgba(255,255,255,0.04)" stroke="#E4E4E7" stroke-width="1.6"/>
      <path d="M482 106 L526 106 L546 136 L482 136 Z" fill="rgba(255,255,255,0.08)" stroke="#71717A" stroke-width="1"/>
      <!-- Lightbar -->
      <rect x="448" y="61" width="52" height="10" rx="2" fill="#27272A" stroke="#D4D4D8" stroke-width="1.2"/>
      <!-- Patient Cabin Medical Cross -->
      <rect x="275" y="98" width="16" height="44" fill="#27272A" stroke="#71717A" stroke-width="1"/>
      <rect x="261" y="112" width="44" height="16" fill="#27272A" stroke="#71717A" stroke-width="1"/>
      <!-- Stretcher Outline Inside -->
      <rect x="165" y="152" width="150" height="10" rx="2" fill="none" stroke="#A1A1AA" stroke-width="1.2" stroke-dasharray="4 2"/>
      <line x1="135" y1="188" x2="562" y2="188" stroke="#A1A1AA" stroke-width="1.6"/>
      <circle cx="215" cy="204" r="22" fill="#09090B" stroke="#D4D4D8" stroke-width="2.4"/><circle cx="215" cy="204" r="9" fill="#27272A"/>
      <circle cx="505" cy="204" r="22" fill="#09090B" stroke="#D4D4D8" stroke-width="2.4"/><circle cx="505" cy="204" r="9" fill="#27272A"/>
      <line x1="215" y1="234" x2="505" y2="234" stroke="#52525B" stroke-width="0.9"/>
      <text x="360" y="243" text-anchor="middle" fill="#A1A1AA" font-size="8" font-family="JetBrains Mono, monospace">AIS 125 PATIENT COMPARTMENT</text>
    `,
    hotspots: [
      { id: 'a1', x: 240, y: 156, label: '01. STRETCHER LOCK', code: 'AIS 125 / ANCHOR', badge: 'TYPE A–D', title: 'Stretcher Loading & Anchorage', desc: 'Verifies patient cabin ergonomics, roll-in stretcher lock strength under crash loads, and attendant seating layout.', limit: '10g / AIS 125 Pass', agency: 'ICAT/ARAI/CIRT/VRDE' },
      { id: 'a2', x: 170, y: 112, label: '02. O2 & ELECTRICAL', code: 'AIS 125 / MEDICAL', badge: 'SAFETY', title: 'Oxygen Cylinder & Inverter Isolation', desc: 'Certified securing of medical oxygen cylinders, leak-safe manifold routing, auxiliary inverter load, and isolation switches.', limit: 'Isolated + Secured', agency: 'ICAT/ARAI/CIRT/VRDE' },
      { id: 'a3', x: 474, y: 66, label: '03. SIREN & BEACON', code: 'AIS 008 / ACOUSTIC', badge: 'WARNING', title: 'Lightbar, Siren & Reflective Livery', desc: 'Compliant roof warning lightbar visibility, multi-tone siren acoustic level, and retro-reflective ambulance markings.', limit: 'AIS 008 + dB(A) OK', agency: 'ICAT/ARAI/CIRT/VRDE' },
      { id: 'a4', x: 365, y: 102, label: '04. CABIN HVAC', code: 'AIS 125 / HYGIENE', badge: 'BLS / ALS', title: 'Sanitizable Interiors & Thermal HVAC', desc: 'Seamless, non-porous interior paneling for rapid disinfection paired with independent rear patient-cabin climate control.', limit: 'Seamless + HVAC OK', agency: 'ICAT/ARAI/CIRT/VRDE' }
    ]
  },
  caravan: {
    dwg: 'DWG: BTE-CRV-124',
    rev: 'REV 2.2',
    envelope: 'AIS 124 / SPV: CARAVAN & MOTORHOME | AXLE CG BALANCE | AUXILIARY ELECTRICALS & LPG',
    svg: `
      <path d="M90 188 L90 74 Q90 62 104 62 L496 62 Q528 62 544 92 L584 128 L584 188 Z" fill="rgba(255,255,255,0.03)" stroke="#E4E4E7" stroke-width="1.8"/>
      <!-- Living Zone Windows -->
      <rect x="122" y="84" width="108" height="40" rx="3" fill="rgba(255,255,255,0.06)" stroke="#71717A" stroke-width="1.1"/>
      <rect x="256" y="84" width="108" height="40" rx="3" fill="rgba(255,255,255,0.06)" stroke="#71717A" stroke-width="1.1"/>
      <!-- Roof Skylight & Solar/HVAC -->
      <rect x="160" y="51" width="90" height="10" rx="2" fill="#1C1C20" stroke="#A1A1AA" stroke-width="1.1"/>
      <rect x="295" y="51" width="110" height="10" rx="2" fill="#1C1C20" stroke="#A1A1AA" stroke-width="1.1"/>
      <!-- Entry Door & Cab Glass -->
      <rect x="394" y="84" width="42" height="104" fill="rgba(255,255,255,0.03)" stroke="#A1A1AA" stroke-width="1.1" stroke-dasharray="3 2"/>
      <path d="M466 84 L526 84 L558 128 L466 128 Z" fill="rgba(255,255,255,0.08)" stroke="#A1A1AA" stroke-width="1.2"/>
      <line x1="90" y1="188" x2="584" y2="188" stroke="#A1A1AA" stroke-width="1.6"/>
      <circle cx="195" cy="204" r="23" fill="#09090B" stroke="#D4D4D8" stroke-width="2.4"/><circle cx="195" cy="204" r="9" fill="#27272A"/>
      <circle cx="486" cy="204" r="23" fill="#09090B" stroke="#D4D4D8" stroke-width="2.4"/><circle cx="486" cy="204" r="9" fill="#27272A"/>
      <line x1="195" y1="234" x2="486" y2="234" stroke="#52525B" stroke-width="0.9"/>
      <text x="340" y="243" text-anchor="middle" fill="#A1A1AA" font-size="8" font-family="JetBrains Mono, monospace">AIS 124 RECREATIONAL SPV</text>
    `,
    hotspots: [
      { id: 'cr1', x: 205, y: 56, label: '01. ROOF & SLIDE-OUT', code: 'AIS 124 / STRUCT', badge: 'SPV BODY', title: 'Living-Zone Structural Integration', desc: 'Reinforced roof framing for skylights, solar arrays, roof racks, and optional pop-out/slide-out living extensions.', limit: 'OEM Body Spec OK', agency: 'ICAT/ARAI/CIRT/NATRAX' },
      { id: 'cr2', x: 310, y: 158, label: '02. CG & AXLE BALANCE', code: 'CMVR / WEIGHMENT', badge: 'STABILITY', title: 'Water Tanks, Furniture & CG Audit', desc: 'Balances front/rear axle loads accounting for fresh/grey water tanks, cabinetry, appliances, and passenger seating.', limit: 'FAW/RAW Balanced', agency: 'ICAT/ARAI/CIRT/NATRAX' },
      { id: 'cr3', x: 350, y: 56, label: '03. DUAL-BATTERY & LPG', code: 'AIS 124 / UTILITY', badge: 'ELECTRICAL', title: 'Genset, Inverter, HVAC & LPG Routing', desc: 'Safe routing and isolation of dual-battery banks, silent genset, auxiliary AC, kitchen LPG lines, and ventilation.', limit: 'Fused + Ventilated', agency: 'ICAT/ARAI/CIRT/NATRAX' },
      { id: 'cr4', x: 415, y: 136, label: '04. SPV DOSSIER', code: 'CMVR / PAN-INDIA', badge: 'RTO READY', title: 'Special Purpose Vehicle Homologation', desc: 'Complete technical specification dossier, VEL/CSC pack, and registration readiness across all Indian state RTOs.', limit: 'VAHAN TAC Ready', agency: 'ICAT/ARAI/CIRT/NATRAX' }
    ]
  }
};

// --------------------------------------------------------------------------
// 2. 5 VEHICLE HOMOLOGATION VERTICALS
// --------------------------------------------------------------------------
window.VEHICLE_VERTICALS = [
  {
    id: 'bus', number: '01', shortTitle: 'Bus',
    title: 'Bus (City, Intercity, Stage Carriage & Luxury Coaches)',
    standards: ['AIS 052 (Rev. 1)', 'AIS 023', 'AIS 008', 'AIS 068'],
    categories: 'M2 & M3 Categories • Bus Body Code',
    overview: 'Complete 3D structural engineering and CMVR Type Approval for city, intercity, stage carriage, and luxury coaches built on OEM chassis. Full compliance with AIS 052 (Rev. 1) across dimensional, structural, safety, and ergonomic clauses.',
    scope: [
      'Superstructure 3D CAD design & AIS 052 Rollover FEA / physical compliance',
      'Seating layout optimization, gangway clearances & AIS 023 seat anchorage verification',
      'Emergency exits (doors, windows, roof hatches), step geometry & handhold strength',
      'Lighting & signalling installation (AIS 008), RVM field-of-vision & AIS 068 window framing'
    ]
  },
  {
    id: 'school', number: '02', shortTitle: 'School Bus',
    title: 'School Bus (Child-Safe Student Transport)',
    standards: ['AIS 063', 'AIS 052', 'AIS 135', 'AIS 140'],
    categories: 'Educational Institution Transport',
    overview: 'Specialized engineering and homologation tailored for educational institution buses. Integrates child-safe seat geometry, lower boarding steps, speed governors, GPS/VLTD panic buttons (AIS 140), and Fire Detection & Suppression Systems (AIS 135).',
    scope: [
      'Child-safe seat pitch, cushion depth, backrest height & padded retention barriers',
      'Lower first-step height, anti-skid flooring, and dual-height passenger grab rails',
      'Mandatory safety integration: speed governor, AIS 140 GPS/VLTD, CCTV & AIS 135 FDSS',
      'Compliant highway-yellow livery, school bus signage, emergency exits & window guard rails'
    ]
  },
  {
    id: 'sleeper', number: '03', shortTitle: 'Sleeper Bus',
    title: 'Sleeper Bus (Sleeper & Seater-Cum-Sleeper Coaches)',
    standards: ['AIS 119', 'AIS 052', 'AIS 135'],
    categories: 'Overnight Intercity Coaches',
    overview: 'Precision structural and fire-safety engineering for overnight sleeper coaches. Balances upper/lower berth dimensions, ladders, and guardrails with strict tilt-table stability and mandatory AIS 135 FDSS compliance.',
    scope: [
      'Upper & lower sleeper berth geometry, structural load strength, ladders & anti-fall guardrails',
      'Gangway width/height clearance & emergency escape hatch placement',
      'Fire Detection & Suppression System (AIS 135) & fire-retardant interior material audits',
      'Tilt-table stability & CG validation accounting for elevated upper-berth mass distribution'
    ]
  },
  {
    id: 'ambulance', number: '04', shortTitle: 'Ambulance',
    title: 'Ambulance (Type A / B / C / D)',
    standards: ['AIS 125 Part 1', 'CMVR', 'AIS 008'],
    categories: 'National Ambulance Code — Patient Transport, BLS & ALS',
    overview: 'End-to-end design and homologation for Type A (First Responder), Type B (Patient Transport), Type C (Basic Life Support), and Type D (Advanced Life Support) ambulances compliant with AIS 125 Part 1.',
    scope: [
      'Patient cabin ergonomics, stretcher loading/anchorage strength & attendant seating',
      'Medical gas (oxygen) cylinder securing, electrical isolation & inverter load compliance',
      'Warning lightbar, multi-tone siren acoustic compliance & retro-reflective ambulance livery',
      'Seamless, non-porous, easily sanitizable interior surfaces & HVAC thermal performance'
    ]
  },
  {
    id: 'caravan', number: '05', shortTitle: 'Caravan / SPV',
    title: 'Caravan / Motorhome',
    standards: ['AIS 124', 'AIS 052', 'CMVR'],
    categories: 'Recreational & Luxury Motorhomes (SPV)',
    overview: 'Bespoke superstructure engineering and regulatory approval for recreational motorhomes, vanity vans, and touring caravans. Ensures living-zone structural integration, dual-battery electricals, and balanced axle loads.',
    scope: [
      'Living-zone structural integration, slide-outs, roof racks & skylight cutouts',
      'Precise Centre-of-Gravity (CG) and front/rear axle load balance calculations',
      'Safe routing of dual-battery/genset electricals, auxiliary HVAC, LPG/kitchen & water tanks',
      'Complete technical dossier preparation for Special Purpose Vehicle (SPV) & Pan-India RTO approval'
    ]
  }
];

// --------------------------------------------------------------------------
// 3. 6-STAGE INDIAN CMVR CERTIFICATION PROCESS
// --------------------------------------------------------------------------
window.CERTIFICATION_STAGES = [
  {
    stage: 'Stage 01', title: 'Concept & 3D CAD / CAE Design',
    summary: 'AIS-compliant layout, weight distribution, and FEA rollover simulation engineered prior to metal fabrication.',
    deliverables: [
      'Chassis OEM body-builder guideline & M2/M3 GVW verification',
      'Complete 3D structural tubular framework & seating/berth/stretcher layout',
      'AIS 052 Rollover FEA simulation & axle weight distribution calculations'
    ]
  },
  {
    stage: 'Stage 02', title: 'Prototype Fabrication & Pre-Inspection',
    summary: 'Shop-floor compliance audit against AIS 052 / 063 / 119 / 125 / 124 to eliminate agency rejections before dispatch.',
    deliverables: [
      'In-process shop-floor dimensional & weld-joint compliance audit',
      'Verification of Type Approved components (glass, lamps, horn, wiper, FR interiors)',
      'Pre-dispatch checklist covering emergency exits, signage & retro-reflectors'
    ]
  },
  {
    stage: 'Stage 03', title: 'Testing Agency Application & Documentation',
    summary: 'Preparation of the CMVR technical dossier, VEL/CSC documentation, and test slot booking with approved agencies.',
    deliverables: [
      'AIS 007 technical specification sheets & compliance declarations',
      'Documentation VEL & CSC application package compilation',
      'Online portal filing & test slot booking (ICAT / ARAI / CIRT / GARC / VRDE / NATRAX)'
    ]
  },
  {
    stage: 'Stage 04', title: 'Physical & CAE Laboratory Testing',
    summary: 'On-site execution and witnessing of seat anchorage, rollover, RUPD/SUPD, lighting, noise, and weighment tests.',
    deliverables: [
      'Structural & safety tests (AIS 023 seat anchorage, rollover, RUPD, SUPD, stability)',
      'Visibility, glazing & acoustic tests (wiping, RVM, window retention/framing, noise)',
      'Certified Non-CEV weighment & power-operated service door verification'
    ]
  },
  {
    stage: 'Stage 05', title: 'Test Report Verification & Compliance Closure',
    summary: 'Rectification support, CEL/EEG clearances, official vehicle photography, and agency query closure.',
    deliverables: [
      'VEL test report cross-verification & prompt technical query resolution',
      'CEL Clearance, EEG Full Clearance & official multi-angle vehicle photographs',
      'Final compliance sign-off ready for Certification Services Cell (CSC)'
    ]
  },
  {
    stage: 'Stage 06', title: 'Type Approval Certificate (TAC) & CoP Readiness',
    summary: 'Issuance of the official CMVR Type Approval Certificate, VAHAN/RTO registration readiness, and CoP audit support.',
    deliverables: [
      'CSC application processing & issuance of official CMVR TAC',
      'Pan-India VAHAN portal upload & state RTO registration documentation',
      'Variant/chassis extension approvals & AIS 153 / Conformity of Production (CoP) readiness'
    ]
  }
];

// --------------------------------------------------------------------------
// 4. COMPLETE 24-TEST AIS 052 / ICAT TECHNICAL MATRIX
// --------------------------------------------------------------------------
window.TEST_MATRIX = [
  { sr: 1, name: 'Seat Anchorage Test as per Cl. No. 7 of AIS 023', standard: 'AIS 023', category: 'Safety & Restraints',
    objective: 'Verify passenger seat frame and floor/sidewall anchorage strength under simulated crash deceleration.',
    method: 'Static/dynamic pull load applied to seat back/frame per Cl. No. 7 of AIS 023.',
    criteria: 'Zero detachment of seat mountings; structural deformation within permissible residual space limits.' },
  { sr: 2, name: 'Windscreen Wiping Test as per AIS 052', standard: 'AIS 052', category: 'Visibility & Lighting',
    objective: 'Ensure clear driver visibility during rain via adequate swept windscreen area and wiper speed.',
    method: 'Wet-glass swept area mapping across Vision Zones A & B and frequency measurement.',
    criteria: 'Minimum required percentage coverage of Vision Zones A & B and compliant sweep cycles/min.' },
  { sr: 3, name: 'Bus Window Retention Test as per AIS 052', standard: 'AIS 052', category: 'Body & Glazing',
    objective: 'Confirm safety glazing remains securely retained in the window aperture under impact or load.',
    method: 'Mechanical retention/push-out evaluation of glazing and rubber/adhesive mounting.',
    criteria: 'No glass pane ejection or hazardous separation from the window frame.' },
  { sr: 4, name: 'RVM Installation Test as per AIS 052', standard: 'AIS 052', category: 'Visibility & Lighting',
    objective: 'Verify Rear View Mirror mounting rigidity and mandatory indirect field-of-vision coverage.',
    method: 'Optical field-of-vision ground-plane verification for Class II/IV/V/VI mirrors and TAC check.',
    criteria: 'Unobstructed visibility cones along both sides and rear of the bus with valid mirror TACs.' },
  { sr: 5, name: 'Hand Hold Test as per AIS 052', standard: 'AIS 052', category: 'Safety & Restraints',
    objective: 'Validate structural strength and ergonomic grip of stanchions, grab rails, and overhead handholds.',
    method: 'Applied static pull/push load testing on stanchions and mounting brackets.',
    criteria: 'No permanent deformation, fracture, or loosening of roof/floor anchorages.' },
  { sr: 6, name: 'Body Structure Stability', standard: 'AIS 052', category: 'Structural & Rollover',
    objective: 'Confirm resistance against overturning during cornering and uneven road conditions.',
    method: '28° tilt-table physical test or agency-verified 3D Centre-of-Gravity (CG) calculation.',
    criteria: 'Vehicle must remain stable without wheel lift-off at the prescribed tilt angle under laden condition.' },
  { sr: 7, name: 'RUPD Test as per AIS 052', standard: 'AIS 052', category: 'Safety & Restraints',
    objective: 'Prevent smaller vehicles from wedging beneath the bus rear overhang during rear-end collisions.',
    method: 'Dimensional clearance audit and static load verification on Rear Underrun Protective Device.',
    criteria: 'Ground clearance, section height, and deflection under load within AIS 052 limits.' },
  { sr: 8, name: 'SUPD Test as per AIS 052', standard: 'AIS 052', category: 'Safety & Restraints',
    objective: 'Protect pedestrians and two-wheelers from falling under the side wheelbase.',
    method: 'Dimensional gap/height inspection and static force application on Side Underrun Protective Device.',
    criteria: 'Continuous side guard coverage with compliant ground clearance and minimal load deflection.' },
  { sr: 9, name: 'External Projection, Drivers Work Area', standard: 'AIS 052', category: 'Body & Glazing',
    objective: 'Eliminate sharp exterior projections for pedestrian safety and verify driver cab ergonomics.',
    method: 'Radius gauge inspection (min 2.5 mm) of exterior trims and ergonomic audit of driver controls/partition.',
    criteria: 'No sharp external edges; unobstructed driver pedal/steering/instrument access and partition safety.' },
  { sr: 10, name: 'Power Operated Service Door', standard: 'AIS 052', category: 'Body & Glazing',
    objective: 'Verify safe operation of pneumatic/electric passenger doors including anti-pinch and emergency release.',
    method: 'Closing force measurement, obstacle-reversal test, and interior/exterior emergency valve operation.',
    criteria: 'Closing force within safe limits, immediate anti-pinch reversal, and functional emergency release.' },
  { sr: 11, name: 'Horn Installation', standard: 'AIS 052', category: 'Electrical & Acoustic',
    objective: 'Ensure audible warning device meets statutory sound pressure levels.',
    method: 'Acoustic dB(A) measurement at specified distance and verification of component TAC.',
    criteria: 'Measured sound pressure level within prescribed CMVR/AIS dB(A) band.' },
  { sr: 12, name: 'CEL Clearance', standard: 'General', category: 'Clearances & Inspection',
    objective: 'Verify overall exterior dimensions and chassis-line conformity against declared specifications.',
    method: 'Physical measurement of overall length, width, height, wheelbase, and front/rear overhangs.',
    criteria: '100% conformity with CMVR dimensional limits and declared AIS 007 drawings.' },
  { sr: 13, name: 'Photographs of the Vehicle', standard: 'General', category: 'Clearances & Inspection',
    objective: 'Create official multi-angle visual record of the approved prototype for the Type Approval dossier.',
    method: 'Agency photography of front, rear, sides, 3/4 views, interior, emergency exits, and VIN plate.',
    criteria: 'Clear documentation showing all mandatory decals, reflectors, and build configuration.' },
  { sr: 14, name: 'Vehicle Weighment Non CEV', standard: 'General', category: 'Clearances & Inspection',
    objective: 'Certify unladen kerb weight and front/rear axle weight distribution.',
    method: 'Calibrated weighbridge measurement of FAW, RAW, and total unladen mass.',
    criteria: 'Laden axle loads and total mass must remain within chassis OEM homologated GVW limits.' },
  { sr: 15, name: 'Documentation VEL', standard: 'General', category: 'Documentation & Certification',
    objective: 'Compile and cross-verify Vehicle Evaluation Laboratory technical specifications and test reports.',
    method: 'Detailed scrutiny of AIS 007 sheets, component TACs, and laboratory test outputs.',
    criteria: 'Error-free VEL technical file signed off for Certification Services Cell submission.' },
  { sr: 16, name: 'Interior Noise Measurement', standard: 'AIS 052', category: 'Electrical & Acoustic',
    objective: 'Ensure cabin acoustic levels at driver and passenger zones remain within comfort/safety limits.',
    method: 'Sound level meter dB(A) readings at driver ear and cabin stations under idle/operating speeds.',
    criteria: 'Recorded interior dB(A) levels below maximum AIS 052 permissible thresholds.' },
  { sr: 17, name: 'Lighting Installation', standard: 'AIS 052', category: 'Visibility & Lighting',
    objective: 'Verify all lighting and signalling devices for count, colour, placement, and geometric visibility.',
    method: 'Physical layout measurement of headlamps, indicators, stop/marker lamps, and retro-reflectors.',
    criteria: 'Exact height/edge clearances, geometric visibility angles, and valid TAC for every lamp.' },
  { sr: 18, name: 'EEG Full Clearance', standard: 'General', category: 'Clearances & Inspection',
    objective: 'Final Engineering Evaluation Group audit of overall vehicle build conformity and safety equipment.',
    method: 'Comprehensive inspection of fire extinguishers, first-aid kit, emergency hammers, and signage.',
    criteria: 'Zero pending non-conformities; full EEG sign-off for certification.' },
  { sr: 19, name: 'Head Lamp Vehicle Orientation Test as per AIS 008-2001 for M3 and 3 Category Vehicles', standard: 'AIS 008-2001', category: 'Visibility & Lighting',
    objective: 'Prevent glare to oncoming traffic by verifying dipped-beam headlamp downward inclination.',
    method: 'Photometric beam cut-off alignment check across vehicle loading states per AIS 008-2001.',
    criteria: 'Initial downward inclination and leveling device adjustment within prescribed percentage band.' },
  { sr: 20, name: 'Body Structure Strength Roll Over Test as per AIS 052', standard: 'AIS 052', category: 'Structural & Rollover',
    objective: 'Validate superstructure energy absorption and passenger survival space during a rollover.',
    method: 'Physical full-scale or body-section rollover test on a tilting platform.',
    criteria: 'No part of the deformed structure may intrude into the defined passenger residual survival space.' },
  { sr: 21, name: 'Roll Over Test as per AIS 052 on CAD / CAE Method', standard: 'AIS 052', category: 'Structural & Rollover',
    objective: 'Virtually validate superstructure rollover strength via Finite Element Analysis (FEA).',
    method: 'Nonlinear dynamic FEA rollover simulation using verified material stress-strain curves.',
    criteria: 'Simulated plastic deformation absorbs rollover energy with zero intrusion into survival space.' },
  { sr: 22, name: 'Bus Window Framing Test (AIS 068)', standard: 'AIS 068', category: 'Body & Glazing',
    objective: 'Evaluate structural strength and retention of bus window frames, mullions, and fixings.',
    method: 'Mechanical testing and dimensional audit of window frame extrusions and corner joints per AIS 068.',
    criteria: 'Window frame assembly withstands prescribed loads without failure or glazing dislodgement.' },
  { sr: 23, name: 'Documentation Charges (CSC)', standard: 'CSC', category: 'Documentation & Certification',
    objective: 'Formal Certification Services Cell (CSC) dossier compilation and compliance checklist processing.',
    method: 'Indexing all VEL test reports, drawings, component TACs, and regulatory declarations.',
    criteria: 'Complete, audit-ready CSC dossier accepted for final Type Approval processing.' },
  { sr: 24, name: 'Application Processing & Certification (CSC)', standard: 'CSC', category: 'Documentation & Certification',
    objective: 'Administrative processing and issuance of the official CMVR Type Approval Certificate (TAC).',
    method: 'CSC final review, query closure, and digital certificate generation.',
    criteria: 'Signed CMVR Type Approval Certificate issued for Pan-India VAHAN/RTO registration.' }
];

window.TEST_CATEGORIES = [
  'All',
  'Structural & Rollover',
  'Body & Glazing',
  'Safety & Restraints',
  'Visibility & Lighting',
  'Electrical & Acoustic',
  'Documentation & Certification',
  'Clearances & Inspection'
];

// Indian Bus Chassis Axle Presets
window.AXLE_PRESETS = {
  midi:  { wb: 4200, track: 1850, chF: 1850, chR: 1650, bodyWt: 2800, bodyDist: 2650, payWt: 2600, payDist: 2700, payH: 1650, fawLim: 3800, rawLim: 6700 },
  std:   { wb: 5800, track: 2020, chF: 2850, chR: 2600, bodyWt: 4400, bodyDist: 3650, payWt: 4800, payDist: 3750, payH: 1850, fawLim: 6500, rawLim: 10200 },
  coach: { wb: 6200, track: 2050, chF: 3300, chR: 3100, bodyWt: 5200, bodyDist: 3900, payWt: 5600, payDist: 4050, payH: 2000, fawLim: 7000, rawLim: 11500 },
  multi: { wb: 6600, track: 2060, chF: 4100, chR: 4800, bodyWt: 6400, bodyDist: 4300, payWt: 7200, payDist: 4450, payH: 2050, fawLim: 7000, rawLim: 18000 }
};

window.RULE93_CLASSES = {
  std_ac:  { label: 'Standard 4x2 AC (≤12m / 3.8m)', maxLen: 12000, maxW: 2600, maxH: 3800, maxStep: 400 },
  std_nac: { label: 'Standard 4x2 Non-AC (≤12m / 3.6m)', maxLen: 12000, maxW: 2600, maxH: 3600, maxStep: 400 },
  multi:   { label: 'Multi-Axle Coach (≤15m / 3.8m)', maxLen: 15000, maxW: 2600, maxH: 3800, maxStep: 400 },
  mini:    { label: 'Mini / Ambulance / Caravan (≤7.5m / 3.2m)', maxLen: 7500, maxW: 2350, maxH: 3200, maxStep: 350 }
};
