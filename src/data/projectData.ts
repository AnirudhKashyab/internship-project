export interface EngineeringModule {
  id: string;
  number: string;
  code: string;
  category: string;
  shortCategory: string;
  title: string;
  description: string;
  studyType: string;
  accentLabel: string;
  image: string;
  imageAlt: string;
  schematicType: 'process' | 'cooling' | 'underground' | 'lidar' | 'lpg';
  keyFocusAreas: {
    label: string;
    detail: string;
  }[];
  considerations: string[];
  disclaimer: string;
  vizNodeId: string;
}

export interface ProcessStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  focusTag: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  caption: string;
  tag: string;
  spanClass: string;
}

export const SITE_META = {
  company: 'Fours EPCM Private Limited',
  companyShort: 'FOURS EPCM',
  tagline: 'Engineering Excellence. Structured Solutions.',
  plantName: 'Kothari Petrochemical Plant',
  location: 'Chennai, Tamil Nadu, India',
  website: 'https://www.foursepcm.com/',
  email: 'bo@foursepcm.com',
  phone: '+91-72003-08476',
  phoneHref: 'tel:+917200308476',
  addressLines: [
    'Fours EPCM Private Limited',
    'Ground Floor, New No. 29, Old No. 12,',
    '9th Avenue, Ashok Nagar,',
    'Chennai 600 083, India.',
  ],
};

export const HERO_METADATA_ITEMS = [
  'CLIENT REFERENCE // KOTHARI PETROCHEMICAL PLANT',
  'LOCATION // CHENNAI, TAMIL NADU, INDIA',
  'REPRESENTED BY // FOURS EPCM PRIVATE LIMITED',
  'SCOPE 01 // PROCESS ENGINEERING & HAZOP STUDY',
  'SCOPE 02 // COOLING WATER NETWORK — PLANT 1 & 2',
  'SCOPE 03 // UNDERGROUND COOLING WATER LINES',
  'SCOPE 04 // LASER SCANNING & 3D MODELLING',
  'SCOPE 05 // LPG LOADING & UNLOADING GANTRY',
];

export const ENGINEERING_MODULES: EngineeringModule[] = [
  {
    id: 'module-01',
    number: '01',
    code: 'PROC-HAZ // 01',
    category: 'Process Engineering',
    shortCategory: 'Process Engineering',
    title: 'Additional Wash Vessels & LPG / Polymer Recovery System',
    description:
      'Detail engineering of additional wash vessels and the LPG / Polymer recovery system, including a HAZOP study for Kothari Petrochemical Plant, Chennai, India.',
    studyType: 'Detail Engineering & HAZOP Study',
    accentLabel: 'WASH VESSELS · RECOVERY LOOP',
    image: '/images/module-01-process.jpg',
    imageAlt: 'Illustrative dark industrial photograph of steel chemical wash vessels and process piping',
    schematicType: 'process',
    vizNodeId: 'wash-vessels',
    keyFocusAreas: [
      {
        label: 'Additional Wash Vessels',
        detail: 'Detailed engineering integration of supplementary wash vessels within existing process infrastructure.',
      },
      {
        label: 'LPG / Polymer Recovery',
        detail: 'Engineering development for the LPG and polymer recovery system piping and equipment interfaces.',
      },
      {
        label: 'HAZOP Study',
        detail: 'Structured hazard and operability review evaluating process deviations, safeguards, and operational safety.',
      },
    ],
    considerations: [
      'Multidisciplinary coordination across process, mechanical, piping, and safety reviews',
      'Tie-in considerations for existing operating plant equipment',
      'Structured operational and hazard review documentation',
    ],
    disclaimer: 'Illustrative representation — not a verified photograph of the Kothari facility.',
  },
  {
    id: 'module-02',
    number: '02',
    code: 'CW-NET // 02',
    category: 'Cooling Water Network',
    shortCategory: 'Cooling Water Network',
    title: 'Cooling Water Network Study — Plant 1 & 2',
    description:
      'Detailed engineering study for the cooling water network in Plant 1 and Plant 2 at Kothari Petrochemical Plant, Chennai, India.',
    studyType: 'Detailed Engineering Study',
    accentLabel: 'PLANT 1 & PLANT 2 DISTRIBUTION',
    image: '/images/module-02-cooling.jpg',
    imageAlt: 'Illustrative dark industrial photograph of elevated cooling water pipe racks and headers',
    schematicType: 'cooling',
    vizNodeId: 'cooling-network',
    keyFocusAreas: [
      {
        label: 'Dual-Plant Network Assessment',
        detail: 'Engineering evaluation spanning cooling water distribution networks across Plant 1 and Plant 2.',
      },
      {
        label: 'Header & Branch Routing',
        detail: 'Study of main supply headers, return lines, and interconnecting pipe-rack corridors.',
      },
      {
        label: 'Operational Reliability',
        detail: 'Identifying distribution behavior and network constraints to inform structured engineering decisions.',
      },
    ],
    considerations: [
      'Coordination of supply and return pathways between Plant 1 and Plant 2',
      'Review of existing pipe rack routing and valve accessibility',
      'Hydraulic and layout considerations supporting plant utility continuity',
    ],
    disclaimer: 'Illustrative representation — not a verified photograph of the Kothari facility.',
  },
  {
    id: 'module-03',
    number: '03',
    code: 'UG-SYS // 03',
    category: 'Underground Piping Systems',
    shortCategory: 'Underground Piping Systems',
    title: 'Underground Cooling Water Inlet & Outlet Lines',
    description:
      'Detailed engineering for the underground system, with separate cooling water inlet and outlet lines for feed preparation condensers at Kothari Petrochemical Plant, Chennai, India.',
    studyType: 'Detailed Engineering — Underground',
    accentLabel: 'INLET / OUTLET SEPARATION',
    image: '/images/module-03-underground.jpg',
    imageAlt: 'Illustrative cutaway 3D visualization of underground cooling water inlet and outlet steel pipelines',
    schematicType: 'underground',
    vizNodeId: 'underground-lines',
    keyFocusAreas: [
      {
        label: 'Separate Inlet & Outlet Lines',
        detail: 'Dedicated subsurface routing separating cooling water inlet and return outlet lines.',
      },
      {
        label: 'Feed Preparation Condensers',
        detail: 'Dedicated utility supply and return engineering aligned to feed preparation condenser interfaces.',
      },
      {
        label: 'Subsurface System Engineering',
        detail: 'Detailed routing consideration for buried pipe corridors, structural crossings, and surface transitions.',
      },
    ],
    considerations: [
      'Clear separation and identification of buried inlet versus outlet circuits',
      'Transition planning between underground corridors and above-ground condenser risers',
      'Protection, access, and maintenance corridor considerations',
    ],
    disclaimer: 'Illustrative cutaway visualization — not an actual plant drawing or photograph.',
  },
  {
    id: 'module-04',
    number: '04',
    code: 'DIG-3D // 04',
    category: 'Laser Scanning & 3D Modelling',
    shortCategory: 'Laser Scanning & 3D Modelling',
    title: 'Laser Scanning & 3D Modelling',
    description:
      'Feasibility study involving laser scanning and 3D modelling for Kothari Petrochemical Plant, Chennai, India.',
    studyType: 'Feasibility Study — Digital Engineering',
    accentLabel: 'POINT-CLOUD · DIGITAL CONTEXT',
    image: '/images/module-04-lidar.jpg',
    imageAlt: 'Illustrative 3D visualization showing petrochemical steel transitioning into cyan laser point-cloud wireframe',
    schematicType: 'lidar',
    vizNodeId: 'lidar-zone',
    keyFocusAreas: [
      {
        label: 'Laser Scanning Feasibility',
        detail: 'Evaluating digital reality-capture approaches for documenting complex brownfield plant geometry.',
      },
      {
        label: '3D Plant Modelling',
        detail: 'Assessing conversion of captured spatial reference data into structured 3D engineering models.',
      },
      {
        label: 'Brownfield Visualization',
        detail: 'Supporting spatial awareness, tie-in review, and clash-free conceptual planning.',
      },
    ],
    considerations: [
      'Evaluating scan coverage requirements within dense piping and vessel structures',
      'Aligning digital model representation with multidisciplinary engineering review needs',
      'Establishing a reliable spatial reference baseline prior to detailed design',
    ],
    disclaimer: 'Illustrative visualization — not a point-cloud capture of the Kothari facility.',
  },
  {
    id: 'module-05',
    number: '05',
    code: 'LPG-GT // 05',
    category: 'LPG Loading & Unloading Feasibility',
    shortCategory: 'LPG Loading & Unloading Feasibility',
    title: 'LPG Loading & Unloading Gantry Facilities',
    description:
      'Feasibility study for LPG loading and unloading gantry facilities at Kothari Petrochemical Plant, Chennai, India.',
    studyType: 'Feasibility Study — Gantry Facilities',
    accentLabel: 'TRANSFER & GANTRY LAYOUT',
    image: '/images/module-05-lpg.jpg',
    imageAlt: 'Illustrative architectural dusk image of a steel LPG loading and unloading gantry bay',
    schematicType: 'lpg',
    vizNodeId: 'lpg-gantry',
    keyFocusAreas: [
      {
        label: 'Gantry Facility Feasibility',
        detail: 'Conceptual assessment of dedicated LPG loading and unloading gantry infrastructure.',
      },
      {
        label: 'Pipeline & Structural Interfaces',
        detail: 'Reviewing gantry bay structural framing, transfer headers, and plant interconnection pathways.',
      },
      {
        label: 'Safety & Operational Layout',
        detail: 'Examining circulation, access, and safety considerations inherent to LPG handling areas.',
      },
    ],
    considerations: [
      'Preliminary layout planning for loading and unloading bays and overhead structure',
      'Integration pathways between gantry transfer piping and adjacent plant systems',
      'Safety-conscious spatial arrangement for operational access and inspection',
    ],
    disclaimer: 'Illustrative representation — not a verified photograph of the Kothari facility.',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Understand',
    subtitle: 'System Context',
    description: 'Study existing plant systems and requirements.',
    focusTag: 'SCOPE FRAMING',
  },
  {
    number: '02',
    title: 'Analyse',
    subtitle: 'Technical Evaluation',
    description: 'Evaluate process systems and engineering constraints.',
    focusTag: 'CONSTRAINTS',
  },
  {
    number: '03',
    title: 'Design',
    subtitle: 'Structured Solutions',
    description: 'Develop engineering solutions and technical layouts.',
    focusTag: 'ENGINEERING',
  },
  {
    number: '04',
    title: 'Visualize',
    subtitle: 'Spatial Clarity',
    description: 'Represent infrastructure through technical models and visualizations.',
    focusTag: '3D & LAYOUT',
  },
  {
    number: '05',
    title: 'Validate',
    subtitle: 'Safety & Review',
    description: 'Review engineering considerations and applicable safety requirements.',
    focusTag: 'REVIEW',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-01',
    title: 'Blue-Hour Petrochemical Horizon',
    category: 'Petrochemical Facility',
    image: '/images/hero-plant.jpg',
    caption: 'Illustrative atmospheric study depicting towering process columns and elevated pipeways at twilight.',
    tag: 'ILLUSTRATIVE · INFRASTRUCTURE',
    spanClass: 'md:col-span-7 md:row-span-2',
  },
  {
    id: 'gal-02',
    title: 'Process Column & Structural Steel',
    category: 'Steel Structures',
    image: '/images/overview-tower.jpg',
    caption: 'Illustrative architectural detail highlighting vertical process infrastructure, stair access, and flanged headers.',
    tag: 'ILLUSTRATIVE · PROCESS',
    spanClass: 'md:col-span-5 md:row-span-1',
  },
  {
    id: 'gal-03',
    title: 'Manifold & Valve Precision',
    category: 'Pipeline Networks',
    image: '/images/gallery-piping.jpg',
    caption: 'Illustrative macro study of stainless steel bolted flanges, bends, and high-integrity piping arrays.',
    tag: 'ILLUSTRATIVE · PIPING',
    spanClass: 'md:col-span-5 md:row-span-1',
  },
  {
    id: 'gal-04',
    title: 'Laser Point-Cloud Transformation',
    category: 'Digital 3D Modelling',
    image: '/images/module-04-lidar.jpg',
    caption: 'Conceptual digital engineering visualization bridging physical steelwork with point-cloud geometry.',
    tag: 'ILLUSTRATIVE · 3D SCAN',
    spanClass: 'md:col-span-6 md:row-span-1',
  },
  {
    id: 'gal-05',
    title: 'Cooling Water Pipe Rack Corridor',
    category: 'Cooling Infrastructure',
    image: '/images/module-02-cooling.jpg',
    caption: 'Illustrative representation of multi-tier cooling water utility headers and valve manifolds.',
    tag: 'ILLUSTRATIVE · UTILITIES',
    spanClass: 'md:col-span-6 md:row-span-1',
  },
  {
    id: 'gal-06',
    title: 'Refinery CAD Edge Schematic',
    category: 'Engineering Drawings',
    image: '/images/gallery-schematic.jpg',
    caption: 'Conceptual blueprint-style edge visualization representing structural steelwork, towers, and interconnecting pipeways.',
    tag: 'CONCEPTUAL · BLUEPRINT',
    spanClass: 'md:col-span-8 md:row-span-1',
  },
  {
    id: 'gal-07',
    title: 'Subsurface Utility Cutaway',
    category: 'Engineering Visuals',
    image: '/images/module-03-underground.jpg',
    caption: 'Conceptual cutaway differentiating underground cooling water inlet and outlet pipeline corridors.',
    tag: 'ILLUSTRATIVE · SUBSURFACE',
    spanClass: 'md:col-span-4 md:row-span-1',
  },
];

export interface Plant3DNodeInfo {
  id: string;
  code: string;
  label: string;
  moduleId: string;
  moduleNumber: string;
  subtitle: string;
  description: string;
  color: string;
}

export const PLANT_3D_NODES: Plant3DNodeInfo[] = [
  {
    id: 'wash-vessels',
    code: 'UNIT-01',
    label: 'Wash Vessels & Recovery',
    moduleId: 'module-01',
    moduleNumber: '01',
    subtitle: 'Process Engineering · HAZOP Study',
    description:
      'Conceptual representation of additional wash vessels and LPG / Polymer recovery system equipment.',
    color: '#00C8FF',
  },
  {
    id: 'cooling-network',
    code: 'UNIT-02',
    label: 'Cooling Water Network',
    moduleId: 'module-02',
    moduleNumber: '02',
    subtitle: 'Plant 1 & Plant 2 Study',
    description:
      'Conceptual representation of cooling tower block and overhead distribution headers linking Plant 1 & 2.',
    color: '#38BDF8',
  },
  {
    id: 'underground-lines',
    code: 'UNIT-03',
    label: 'Underground CW Lines',
    moduleId: 'module-03',
    moduleNumber: '03',
    subtitle: 'Inlet & Outlet Separation',
    description:
      'Conceptual subsurface cutaway representing separate cooling water inlet and outlet lines for feed preparation condensers.',
    color: '#0EA5E9',
  },
  {
    id: 'lidar-zone',
    code: 'UNIT-04',
    label: 'Laser Scan & 3D Zone',
    moduleId: 'module-04',
    moduleNumber: '04',
    subtitle: 'Digital Engineering Study',
    description:
      'Conceptual zone illustrating spatial laser scanning capture and 3D plant modelling coverage.',
    color: '#67E8F9',
  },
  {
    id: 'lpg-gantry',
    code: 'UNIT-05',
    label: 'LPG Gantry Bay',
    moduleId: 'module-05',
    moduleNumber: '05',
    subtitle: 'Loading & Unloading Feasibility',
    description:
      'Conceptual structural gantry frame, transfer header piping, and pressurized LPG storage bullets.',
    color: '#93C5FD',
  },
];
