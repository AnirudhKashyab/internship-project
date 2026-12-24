import { motion } from 'framer-motion';

interface ModuleSchematicProps {
  type: 'process' | 'cooling' | 'underground' | 'lidar' | 'lpg';
}

export function ModuleSchematic({ type }: ModuleSchematicProps) {
  return (
    <div className="relative overflow-hidden border border-[#C5CDD5]/12 bg-[#06090d] p-4 blueprint-grid-fine">
      <div className="mb-3 flex items-center justify-between font-mono text-[9px] tracking-[0.2em] text-[#8995A3] uppercase">
        <span>CONCEPTUAL SCHEMATIC</span>
        <span className="text-[#00C8FF]">NOT TO SCALE</span>
      </div>

      <div className="aspect-[16/7] w-full">
        {type === 'process' && <ProcessSchematic />}
        {type === 'cooling' && <CoolingSchematic />}
        {type === 'underground' && <UndergroundSchematic />}
        {type === 'lidar' && <LidarSchematic />}
        {type === 'lpg' && <LpgSchematic />}
      </div>
    </div>
  );
}

function ProcessSchematic() {
  return (
    <svg viewBox="0 0 640 240" className="h-full w-full" fill="none" aria-label="Conceptual process wash vessel and recovery loop schematic">
      {/* Baseline frame */}
      <line x1="20" y1="212" x2="620" y2="212" stroke="#1E3042" strokeWidth="1" />

      {/* Feed line entering wash vessel 1 */}
      <path d="M30 165 H118" stroke="#8995A3" strokeWidth="1.5" />
      <motion.path
        d="M30 165 H118"
        stroke="#00C8FF"
        strokeWidth="2"
        strokeDasharray="8 16"
        animate={{ strokeDashoffset: [0, -48] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'linear' }}
      />
      <polygon points="108,160 118,165 108,170" fill="#00C8FF" />
      <text x="32" y="155" fill="#8995A3" fontSize="9" fontFamily="IBM Plex Mono">FEED IN</text>

      {/* Wash Vessel 1 */}
      <rect x="120" y="54" width="64" height="136" rx="32" fill="#0B131C" stroke="#C5CDD5" strokeWidth="1.4" />
      <line x1="126" y1="98" x2="178" y2="98" stroke="#00C8FF" strokeOpacity="0.45" strokeDasharray="3 3" />
      <line x1="126" y1="142" x2="178" y2="142" stroke="#00C8FF" strokeOpacity="0.3" strokeDasharray="3 3" />
      <line x1="138" y1="190" x2="138" y2="212" stroke="#64748B" strokeWidth="2" />
      <line x1="166" y1="190" x2="166" y2="212" stroke="#64748B" strokeWidth="2" />
      <text x="152" y="124" textAnchor="middle" fill="#F4F7FA" fontSize="9" fontFamily="IBM Plex Mono">WV-A</text>

      {/* Overhead tie-in to Wash Vessel 2 */}
      <path d="M152 54 V32 H276 V54" stroke="#C5CDD5" strokeWidth="1.5" />
      <motion.path
        d="M152 54 V32 H276 V54"
        stroke="#00C8FF"
        strokeWidth="2"
        strokeDasharray="10 18"
        animate={{ strokeDashoffset: [0, -56] }}
        transition={{ repeat: Infinity, duration: 2.8, ease: 'linear' }}
      />

      {/* Wash Vessel 2 */}
      <rect x="244" y="54" width="64" height="136" rx="32" fill="#0B131C" stroke="#00C8FF" strokeWidth="1.4" />
      <line x1="250" y1="106" x2="302" y2="106" stroke="#00C8FF" strokeOpacity="0.55" strokeDasharray="3 3" />
      <line x1="262" y1="190" x2="262" y2="212" stroke="#64748B" strokeWidth="2" />
      <line x1="290" y1="190" x2="290" y2="212" stroke="#64748B" strokeWidth="2" />
      <text x="276" y="124" textAnchor="middle" fill="#00C8FF" fontSize="9" fontFamily="IBM Plex Mono">WV-B</text>

      {/* Transfer to Recovery Unit */}
      <path d="M308 110 H390" stroke="#C5CDD5" strokeWidth="1.4" />
      <motion.path
        d="M308 110 H390"
        stroke="#00C8FF"
        strokeWidth="2"
        strokeDasharray="8 14"
        animate={{ strokeDashoffset: [0, -44] }}
        transition={{ repeat: Infinity, duration: 1.9, ease: 'linear' }}
      />
      {/* Valve symbol */}
      <polygon points="340,104 352,110 340,116" fill="#080B10" stroke="#00C8FF" strokeWidth="1.2" />
      <polygon points="364,104 352,110 364,116" fill="#080B10" stroke="#00C8FF" strokeWidth="1.2" />

      {/* LPG / Polymer Recovery Column */}
      <rect x="392" y="34" width="72" height="162" rx="14" fill="#0D1924" stroke="#C5CDD5" strokeWidth="1.4" />
      {[64, 88, 112, 136, 160].map((y) => (
        <line key={y} x1="402" y1={y} x2="454" y2={y} stroke="#38BDF8" strokeOpacity="0.4" strokeWidth="1" />
      ))}
      <line x1="408" y1="196" x2="408" y2="212" stroke="#64748B" strokeWidth="2" />
      <line x1="448" y1="196" x2="448" y2="212" stroke="#64748B" strokeWidth="2" />
      <text x="428" y="25" textAnchor="middle" fill="#C5CDD5" fontSize="9" fontFamily="IBM Plex Mono">RECOVERY UNIT</text>

      {/* Output branches */}
      <path d="M464 78 H595" stroke="#00C8FF" strokeWidth="1.5" />
      <polygon points="586,73 596,78 586,83" fill="#00C8FF" />
      <text x="515" y="68" fill="#00C8FF" fontSize="9" fontFamily="IBM Plex Mono">LPG STREAM</text>

      <path d="M464 166 H595" stroke="#8995A3" strokeWidth="1.5" />
      <polygon points="586,161 596,166 586,171" fill="#8995A3" />
      <text x="498" y="156" fill="#C5CDD5" fontSize="9" fontFamily="IBM Plex Mono">POLYMER LOOP</text>

      {/* HAZOP review node ring */}
      <motion.circle
        cx="352"
        cy="110"
        r="16"
        stroke="#00C8FF"
        strokeOpacity="0.45"
        strokeDasharray="3 3"
        animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0.85, 0.4] }}
        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
      />
      <text x="352" y="144" textAnchor="middle" fill="#00C8FF" fontSize="8" fontFamily="IBM Plex Mono">HAZOP NODE</text>
    </svg>
  );
}

function CoolingSchematic() {
  return (
    <svg viewBox="0 0 640 240" className="h-full w-full" fill="none" aria-label="Conceptual cooling water network schematic for Plant 1 and Plant 2">
      {/* Cooling Tower Basin */}
      <rect x="28" y="76" width="120" height="114" fill="#0B1622" stroke="#C5CDD5" strokeWidth="1.4" />
      <path d="M42 162 Q65 148 88 162 T134 162" stroke="#00C8FF" strokeOpacity="0.7" strokeWidth="1.5" />
      <path d="M46 76 L62 42 H114 L130 76" fill="#0E1D2C" stroke="#C5CDD5" strokeWidth="1.2" />
      <text x="88" y="118" textAnchor="middle" fill="#F4F7FA" fontSize="9" fontFamily="IBM Plex Mono">COOLING</text>
      <text x="88" y="132" textAnchor="middle" fill="#00C8FF" fontSize="9" fontFamily="IBM Plex Mono">BASIN</text>

      {/* Supply Header (Cyan) */}
      <path d="M148 166 H585" stroke="#1E3A5F" strokeWidth="5" />
      <motion.path
        d="M148 166 H585"
        stroke="#00C8FF"
        strokeWidth="2.5"
        strokeDasharray="12 18"
        animate={{ strokeDashoffset: [0, -60] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'linear' }}
      />
      <text x="172" y="185" fill="#00C8FF" fontSize="8.5" fontFamily="IBM Plex Mono">CW SUPPLY HEADER</text>

      {/* Return Header (Muted Steel Blue) */}
      <path d="M585 88 H148" stroke="#1B2A38" strokeWidth="5" />
      <motion.path
        d="M585 88 H148"
        stroke="#7DD3FC"
        strokeOpacity="0.65"
        strokeWidth="2"
        strokeDasharray="10 20"
        animate={{ strokeDashoffset: [0, 60] }}
        transition={{ repeat: Infinity, duration: 2.8, ease: 'linear' }}
      />
      <text x="172" y="76" fill="#8995A3" fontSize="8.5" fontFamily="IBM Plex Mono">CW RETURN HEADER</text>

      {/* Plant 1 Block */}
      <rect x="255" y="108" width="128" height="38" fill="#0F1B27" stroke="#00C8FF" strokeWidth="1.2" />
      <line x1="286" y1="166" x2="286" y2="146" stroke="#00C8FF" strokeWidth="1.5" />
      <line x1="350" y1="108" x2="350" y2="88" stroke="#7DD3FC" strokeWidth="1.5" />
      <text x="319" y="131" textAnchor="middle" fill="#F4F7FA" fontSize="10" fontFamily="IBM Plex Mono">PLANT 01</text>

      {/* Plant 2 Block */}
      <rect x="435" y="108" width="128" height="38" fill="#0F1B27" stroke="#C5CDD5" strokeWidth="1.2" />
      <line x1="466" y1="166" x2="466" y2="146" stroke="#00C8FF" strokeWidth="1.5" />
      <line x1="530" y1="108" x2="530" y2="88" stroke="#7DD3FC" strokeWidth="1.5" />
      <text x="499" y="131" textAnchor="middle" fill="#F4F7FA" fontSize="10" fontFamily="IBM Plex Mono">PLANT 02</text>

      {/* Network Tie Line indicator */}
      <path d="M383 127 H435" stroke="#00C8FF" strokeDasharray="3 4" strokeOpacity="0.6" />
      <circle cx="409" cy="127" r="4" fill="#080B10" stroke="#00C8FF" strokeWidth="1.2" />
      <text x="409" y="210" textAnchor="middle" fill="#8995A3" fontSize="8.5" fontFamily="IBM Plex Mono">INTERCONNECTED STUDY CORRIDOR</text>
    </svg>
  );
}

function UndergroundSchematic() {
  return (
    <svg viewBox="0 0 640 240" className="h-full w-full" fill="none" aria-label="Conceptual underground cooling water inlet and outlet cutaway schematic">
      {/* Ground Surface Grade */}
      <rect x="20" y="68" width="600" height="14" fill="#18222C" stroke="#475569" strokeWidth="1" />
      <text x="32" y="58" fill="#C5CDD5" fontSize="9" fontFamily="IBM Plex Mono">GRADE LEVEL · CONCRETE SLAB</text>

      {/* Soil Layers */}
      <rect x="20" y="82" width="600" height="44" fill="#0E151D" />
      <rect x="20" y="126" width="600" height="84" fill="#090E14" />
      <line x1="20" y1="126" x2="620" y2="126" stroke="#1E2E3E" strokeDasharray="6 6" />
      <text x="530" y="110" fill="#8995A3" fontSize="8" fontFamily="IBM Plex Mono">BACKFILL STRATA</text>
      <text x="530" y="198" fill="#64748B" fontSize="8" fontFamily="IBM Plex Mono">SUBSURFACE ZONE</text>

      {/* Feed Prep Condenser above ground */}
      <rect x="440" y="20" width="142" height="48" fill="#101E2C" stroke="#C5CDD5" strokeWidth="1.3" />
      <text x="511" y="42" textAnchor="middle" fill="#F4F7FA" fontSize="8.5" fontFamily="IBM Plex Mono">FEED PREP</text>
      <text x="511" y="55" textAnchor="middle" fill="#00C8FF" fontSize="8.5" fontFamily="IBM Plex Mono">CONDENSERS</text>

      {/* Separate Inlet Pipe (Top underground — Electric Cyan) */}
      <path d="M24 148 H478 V68" stroke="#00C8FF" strokeWidth="6" strokeOpacity="0.22" />
      <path d="M24 148 H478 V68" stroke="#00C8FF" strokeWidth="2.4" />
      <motion.path
        d="M24 148 H478 V68"
        stroke="#E0F7FF"
        strokeWidth="2"
        strokeDasharray="10 24"
        animate={{ strokeDashoffset: [0, -68] }}
        transition={{ repeat: Infinity, duration: 2.1, ease: 'linear' }}
      />
      <text x="40" y="139" fill="#00C8FF" fontSize="8.5" fontFamily="IBM Plex Mono">INLET LINE (SEPARATE)</text>

      {/* Separate Outlet Pipe (Lower underground — Steel Blue) */}
      <path d="M544 68 V182 H24" stroke="#60A5FA" strokeWidth="6" strokeOpacity="0.2" />
      <path d="M544 68 V182 H24" stroke="#60A5FA" strokeWidth="2.2" />
      <motion.path
        d="M544 68 V182 H24"
        stroke="#BFDBFE"
        strokeWidth="1.8"
        strokeDasharray="10 26"
        animate={{ strokeDashoffset: [0, -72] }}
        transition={{ repeat: Infinity, duration: 2.7, ease: 'linear' }}
      />
      <text x="40" y="199" fill="#93C5FD" fontSize="8.5" fontFamily="IBM Plex Mono">OUTLET LINE (SEPARATE)</text>

      {/* Thrust block callouts */}
      <rect x="466" y="136" width="24" height="24" fill="#182735" stroke="#475569" strokeWidth="1" />
      <rect x="532" y="170" width="24" height="24" fill="#182735" stroke="#475569" strokeWidth="1" />
    </svg>
  );
}

function LidarSchematic() {
  const dots: { x: number; y: number; o: number }[] = [];
  for (let gx = 280; gx <= 560; gx += 22) {
    for (let gy = 48; gy <= 190; gy += 20) {
      const inTower = (gx >= 340 && gx <= 406 && gy >= 48) || (gx >= 440 && gx <= 540 && gy >= 108);
      if (inTower) {
        dots.push({ x: gx, y: gy, o: ((gx + gy) % 3) * 0.22 + 0.4 });
      }
    }
  }

  return (
    <svg viewBox="0 0 640 240" className="h-full w-full" fill="none" aria-label="Conceptual laser scanning and 3D modelling schematic">
      {/* Ground line */}
      <line x1="20" y1="200" x2="620" y2="200" stroke="#1E3042" strokeWidth="1" />

      {/* Tripod LiDAR Scanner */}
      <line x1="115" y1="145" x2="88" y2="200" stroke="#C5CDD5" strokeWidth="1.6" />
      <line x1="115" y1="145" x2="115" y2="200" stroke="#C5CDD5" strokeWidth="1.6" />
      <line x1="115" y1="145" x2="142" y2="200" stroke="#C5CDD5" strokeWidth="1.6" />
      <rect x="103" y="120" width="24" height="26" rx="3" fill="#101E2C" stroke="#00C8FF" strokeWidth="1.4" />
      <circle cx="115" cy="133" r="4" fill="#00C8FF" />
      <text x="115" y="220" textAnchor="middle" fill="#8995A3" fontSize="8.5" fontFamily="IBM Plex Mono">SCAN STATION</text>

      {/* Laser Cone Beams */}
      <motion.g
        animate={{ opacity: [0.35, 0.85, 0.35] }}
        transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
      >
        <line x1="127" y1="133" x2="340" y2="48" stroke="#00C8FF" strokeWidth="0.9" strokeDasharray="4 4" />
        <line x1="127" y1="133" x2="406" y2="120" stroke="#00C8FF" strokeWidth="0.9" strokeDasharray="4 4" />
        <line x1="127" y1="133" x2="540" y2="190" stroke="#00C8FF" strokeWidth="0.9" strokeDasharray="4 4" />
      </motion.g>

      {/* Wireframe target structure */}
      <rect x="336" y="42" width="76" height="158" stroke="#38BDF8" strokeOpacity="0.4" strokeWidth="1" />
      <rect x="436" y="102" width="112" height="98" stroke="#38BDF8" strokeOpacity="0.4" strokeWidth="1" />
      <line x1="412" y1="122" x2="436" y2="122" stroke="#38BDF8" strokeOpacity="0.6" strokeWidth="1.2" />

      {/* Point Cloud Dots */}
      {dots.map((d, idx) => (
        <motion.circle
          key={idx}
          cx={d.x}
          cy={d.y}
          r={1.9}
          fill="#00C8FF"
          animate={{ opacity: [d.o * 0.4, d.o, d.o * 0.4] }}
          transition={{ repeat: Infinity, duration: 2.4, delay: (idx % 7) * 0.18 }}
        />
      ))}

      {/* Vertical Sweep Line */}
      <motion.line
        x1="320"
        x2="320"
        y1="30"
        y2="205"
        stroke="#00C8FF"
        strokeWidth="1.6"
        animate={{ x1: [320, 565, 320], x2: [320, 565, 320] }}
        transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
      />
      <text x="444" y="220" textAnchor="middle" fill="#00C8FF" fontSize="8.5" fontFamily="IBM Plex Mono">POINT-CLOUD &amp; 3D CONTEXT</text>
    </svg>
  );
}

function LpgSchematic() {
  return (
    <svg viewBox="0 0 640 240" className="h-full w-full" fill="none" aria-label="Conceptual LPG loading and unloading gantry schematic">
      {/* Concrete Bay Apron */}
      <line x1="20" y1="196" x2="620" y2="196" stroke="#475569" strokeWidth="1.5" />

      {/* Gantry Structural Overhead Canopy */}
      <path d="M180 62 H460" stroke="#C5CDD5" strokeWidth="2.5" />
      <path d="M180 76 H460" stroke="#C5CDD5" strokeWidth="1.2" strokeOpacity="0.6" />
      {[200, 240, 280, 320, 360, 400, 440].map((x) => (
        <line key={x} x1={x} y1="62" x2={x - 16} y2="76" stroke="#64748B" strokeWidth="1" />
      ))}
      {/* Columns */}
      <line x1="196" y1="62" x2="196" y2="196" stroke="#C5CDD5" strokeWidth="2" />
      <line x1="444" y1="62" x2="444" y2="196" stroke="#C5CDD5" strokeWidth="2" />

      {/* Articulated Loading Arms */}
      <path d="M265 76 V112 L292 128 V146" stroke="#00C8FF" strokeWidth="1.8" />
      <path d="M375 76 V112 L348 128 V146" stroke="#00C8FF" strokeWidth="1.8" />

      {/* Conceptual Bullet Tanker Outline */}
      <rect x="255" y="142" width="130" height="36" rx="18" fill="#0E1B26" stroke="#C5CDD5" strokeWidth="1.3" />
      <circle cx="282" cy="186" r="8" fill="#080B10" stroke="#8995A3" strokeWidth="1.4" />
      <circle cx="358" cy="186" r="8" fill="#080B10" stroke="#8995A3" strokeWidth="1.4" />
      <text x="320" y="164" textAnchor="middle" fill="#F4F7FA" fontSize="8.5" fontFamily="IBM Plex Mono">GANTRY BAY</text>

      {/* Transfer Header from Left Plant Interface */}
      <path d="M28 96 H196 V76" stroke="#1E3A5F" strokeWidth="4" />
      <motion.path
        d="M28 96 H196 V76"
        stroke="#00C8FF"
        strokeWidth="2"
        strokeDasharray="8 16"
        animate={{ strokeDashoffset: [0, -48] }}
        transition={{ repeat: Infinity, duration: 2.3, ease: 'linear' }}
      />
      <text x="32" y="84" fill="#00C8FF" fontSize="8.5" fontFamily="IBM Plex Mono">PLANT HEADER</text>

      {/* Pressurized Storage Bullet on Right */}
      <rect x="492" y="128" width="114" height="46" rx="23" fill="#0C1722" stroke="#00C8FF" strokeOpacity="0.8" strokeWidth="1.3" />
      <line x1="518" y1="174" x2="518" y2="196" stroke="#64748B" strokeWidth="2" />
      <line x1="578" y1="174" x2="578" y2="196" stroke="#64748B" strokeWidth="2" />
      <path d="M444 104 H548 V128" stroke="#93C5FD" strokeWidth="1.5" />
      <text x="549" y="155" textAnchor="middle" fill="#C5CDD5" fontSize="8.5" fontFamily="IBM Plex Mono">STORAGE</text>
      <text x="320" y="218" textAnchor="middle" fill="#8995A3" fontSize="8.5" fontFamily="IBM Plex Mono">LOADING &amp; UNLOADING FEASIBILITY LAYOUT</text>
    </svg>
  );
}
