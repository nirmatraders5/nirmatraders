import React from 'react';

export type SteelCategoryId = 
  | 'tmt'
  | 'angle' 
  | 'channel' 
  | 'bar' 
  | 'flat' 
  | 'sheet' 
  | 'gi_sheet' 
  | 'ibeam' 
  | 'hbeam' 
  | 'tbeam' 
  | 'gi_pipe' 
  | 'ms_pipe';

interface IconProps {
  className?: string;
  size?: number;
  isActive?: boolean;
}

/**
 * 1. TMT Rebars (સળિયા) - Fe 500D / 550D Ribbed Reinforcement Steel Bar
 * Authentic ribbed cylindrical steel bar with transverse lugs and longitudinal rib.
 */
export const TmtRebarIcon: React.FC<IconProps> = ({ size = 36, isActive = false, className = '' }) => {
  const pId = `tmt-${isActive ? 'act' : 'inact'}`;
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 48 48" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="TMT Rebar Steel"
    >
      <defs>
        <linearGradient id={`${pId}-bar`} x1="4" y1="14" x2="44" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isActive ? "#93c5fd" : "#475569"} />
          <stop offset="25%" stopColor={isActive ? "#ffffff" : "#94a3b8"} />
          <stop offset="60%" stopColor={isActive ? "#60a5fa" : "#334155"} />
          <stop offset="100%" stopColor={isActive ? "#1e40af" : "#1e293b"} />
        </linearGradient>
        <linearGradient id={`${pId}-rib`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isActive ? "#ffffff" : "#cbd5e1"} />
          <stop offset="100%" stopColor={isActive ? "#38bdf8" : "#475569"} />
        </linearGradient>
        <linearGradient id={`${pId}-end`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={isActive ? "#bfdbfe" : "#64748b"} />
          <stop offset="100%" stopColor={isActive ? "#60a5fa" : "#334155"} />
        </linearGradient>
      </defs>

      {/* Main Cylindrical Bar Body */}
      <rect 
        x="6" 
        y="17" 
        width="36" 
        height="14" 
        rx="3" 
        fill={`url(#${pId}-bar)`} 
        stroke={isActive ? "#bfdbfe" : "#334155"} 
        strokeWidth="1.2"
      />

      {/* Longitudinal Spine Rib */}
      <path 
        d="M6 24H42" 
        stroke={isActive ? "#ffffff" : "#cbd5e1"} 
        strokeWidth="1.5" 
        strokeLinecap="round"
      />

      {/* Transverse Diagonal Ribs / Deformations (Lugs) - characteristic of real TMT */}
      <path d="M11 18 L15 30" stroke={`url(#${pId}-rib)`} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M17 18 L21 30" stroke={`url(#${pId}-rib)`} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M23 18 L27 30" stroke={`url(#${pId}-rib)`} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M29 18 L33 30" stroke={`url(#${pId}-rib)`} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M35 18 L39 30" stroke={`url(#${pId}-rib)`} strokeWidth="2.4" strokeLinecap="round" />

      {/* Front Circular Cross-Section Cut Face */}
      <ellipse 
        cx="7" 
        cy="24" 
        rx="2.5" 
        ry="6.5" 
        fill={`url(#${pId}-end)`} 
        stroke={isActive ? "#ffffff" : "#94a3b8"} 
        strokeWidth="1"
      />
    </svg>
  );
};

/**
 * 2. MS Angle (એંગલ) - Equal & Unequal Structural L-Angle
 * 3D Isometric structural steel 90-degree angle iron profile.
 */
export const AngleIcon: React.FC<IconProps> = ({ size = 36, isActive = false, className = '' }) => {
  const pId = `ang-${isActive ? 'act' : 'inact'}`;
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 48 48" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="MS Angle Steel"
    >
      <defs>
        <linearGradient id={`${pId}-face`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isActive ? "#93c5fd" : "#64748b"} />
          <stop offset="100%" stopColor={isActive ? "#2563eb" : "#334155"} />
        </linearGradient>
        <linearGradient id={`${pId}-top`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={isActive ? "#ffffff" : "#94a3b8"} />
          <stop offset="100%" stopColor={isActive ? "#bfdbfe" : "#475569"} />
        </linearGradient>
        <linearGradient id={`${pId}-side`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isActive ? "#3b82f6" : "#475569"} />
          <stop offset="100%" stopColor={isActive ? "#1d4ed8" : "#1e293b"} />
        </linearGradient>
      </defs>

      {/* 3D Extruded L-Angle */}
      {/* Front L Cross Section */}
      <path 
        d="M8 8 H15 V33 H40 V40 H8 Z" 
        fill={`url(#${pId}-face)`} 
        stroke={isActive ? "#bfdbfe" : "#1e293b"} 
        strokeWidth="1.2" 
        strokeLinejoin="round"
      />

      {/* Top Edge Extrusion (Vertical Leg Top) */}
      <polygon 
        points="8,8 20,4 27,4 15,8" 
        fill={`url(#${pId}-top)`} 
        stroke={isActive ? "#ffffff" : "#475569"} 
        strokeWidth="1"
      />

      {/* Horizontal Leg Top Edge Extrusion */}
      <polygon 
        points="15,33 27,4 27,11 15,33" 
        fill={`url(#${pId}-side)`} 
        opacity="0.6"
      />
      <polygon 
        points="15,33 40,33 46,27 27,27 27,11" 
        fill={`url(#${pId}-top)`} 
        stroke={isActive ? "#bfdbfe" : "#475569"} 
        strokeWidth="1"
      />

      {/* Far Right Tip Extrusion */}
      <polygon 
        points="40,33 46,27 46,34 40,40" 
        fill={`url(#${pId}-side)`} 
        stroke={isActive ? "#bfdbfe" : "#1e293b"} 
        strokeWidth="1"
      />

      {/* Polished Chamfer Inner Fillet Accent */}
      <path 
        d="M15 33 L27 27" 
        stroke={isActive ? "#ffffff" : "#cbd5e1"} 
        strokeWidth="1.2" 
        strokeLinecap="round"
      />
    </svg>
  );
};

/**
 * 3. MS Channel (ચેનલ) - ISMC Structural Channel
 * 3D Isometric structural steel C / U-channel section.
 */
export const ChannelIcon: React.FC<IconProps> = ({ size = 36, isActive = false, className = '' }) => {
  const pId = `chn-${isActive ? 'act' : 'inact'}`;
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 48 48" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="MS Channel Steel"
    >
      <defs>
        <linearGradient id={`${pId}-front`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isActive ? "#93c5fd" : "#64748b"} />
          <stop offset="100%" stopColor={isActive ? "#1d4ed8" : "#334155"} />
        </linearGradient>
        <linearGradient id={`${pId}-web`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={isActive ? "#3b82f6" : "#475569"} />
          <stop offset="100%" stopColor={isActive ? "#1e40af" : "#1e293b"} />
        </linearGradient>
        <linearGradient id={`${pId}-flange`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isActive ? "#ffffff" : "#94a3b8"} />
          <stop offset="100%" stopColor={isActive ? "#bfdbfe" : "#475569"} />
        </linearGradient>
      </defs>

      {/* Front C-Channel Face */}
      <path 
        d="M6 10 H30 V16 H13 V32 H30 V38 H6 Z" 
        fill={`url(#${pId}-front)`} 
        stroke={isActive ? "#bfdbfe" : "#1e293b"} 
        strokeWidth="1.2" 
        strokeLinejoin="round"
      />

      {/* Top Flange Extrusion */}
      <polygon 
        points="6,10 18,5 42,5 30,10" 
        fill={`url(#${pId}-flange)`} 
        stroke={isActive ? "#ffffff" : "#475569"} 
        strokeWidth="1"
      />

      {/* Back Web Interior Face */}
      <polygon 
        points="13,16 25,11 25,27 13,32" 
        fill={`url(#${pId}-web)`} 
      />

      {/* Bottom Flange Interior Top Surface */}
      <polygon 
        points="13,32 25,27 42,27 30,32" 
        fill={`url(#${pId}-flange)`} 
        opacity="0.85" 
      />

      {/* Outer Flange End Extrusions */}
      <polygon 
        points="30,10 42,5 42,11 30,16" 
        fill={`url(#${pId}-web)`} 
        stroke={isActive ? "#bfdbfe" : "#334155"} 
        strokeWidth="0.8"
      />
      <polygon 
        points="30,32 42,27 42,33 30,38" 
        fill={`url(#${pId}-web)`} 
        stroke={isActive ? "#bfdbfe" : "#334155"} 
        strokeWidth="0.8"
      />
    </svg>
  );
};

/**
 * 4. MS Round & Square Bar (ગોળ / ચોરસ બાર)
 * Side-by-side solid cylindrical steel rod & solid square steel bar.
 */
export const RoundSquareBarIcon: React.FC<IconProps> = ({ size = 36, isActive = false, className = '' }) => {
  const pId = `rsb-${isActive ? 'act' : 'inact'}`;
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 48 48" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="MS Round and Square Bar"
    >
      <defs>
        <linearGradient id={`${pId}-round`} x1="0" y1="12" x2="0" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isActive ? "#93c5fd" : "#94a3b8"} />
          <stop offset="50%" stopColor={isActive ? "#ffffff" : "#cbd5e1"} />
          <stop offset="100%" stopColor={isActive ? "#2563eb" : "#334155"} />
        </linearGradient>
        <linearGradient id={`${pId}-sq-top`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={isActive ? "#ffffff" : "#94a3b8"} />
          <stop offset="100%" stopColor={isActive ? "#93c5fd" : "#64748b"} />
        </linearGradient>
        <linearGradient id={`${pId}-sq-side`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isActive ? "#3b82f6" : "#475569"} />
          <stop offset="100%" stopColor={isActive ? "#1d4ed8" : "#1e293b"} />
        </linearGradient>
      </defs>

      {/* 1. Solid Cylindrical Round Bar (Top) */}
      <rect 
        x="6" 
        y="10" 
        width="34" 
        height="11" 
        rx="2" 
        fill={`url(#${pId}-round)`} 
        stroke={isActive ? "#bfdbfe" : "#334155"} 
        strokeWidth="1.2"
      />
      <ellipse 
        cx="7.5" 
        cy="15.5" 
        rx="2.5" 
        ry="5.5" 
        fill={isActive ? "#60a5fa" : "#475569"} 
        stroke={isActive ? "#ffffff" : "#94a3b8"} 
        strokeWidth="1"
      />

      {/* 2. Solid Square Bar (Bottom) */}
      <polygon 
        points="6,34 16,34 16,42 6,42" 
        fill={isActive ? "#2563eb" : "#334155"} 
        stroke={isActive ? "#bfdbfe" : "#1e293b"} 
        strokeWidth="1.2"
      />
      <polygon 
        points="6,34 16,34 26,27 16,27" 
        fill={`url(#${pId}-sq-top)`} 
        stroke={isActive ? "#ffffff" : "#64748b"} 
        strokeWidth="1"
      />
      <polygon 
        points="16,34 42,34 42,27 16,27" 
        fill={`url(#${pId}-sq-top)`} 
        stroke={isActive ? "#ffffff" : "#94a3b8"} 
        strokeWidth="1"
      />
      <polygon 
        points="16,34 42,34 42,42 16,42" 
        fill={`url(#${pId}-sq-side)`} 
        stroke={isActive ? "#bfdbfe" : "#334155"} 
        strokeWidth="1.2"
      />
    </svg>
  );
};

/**
 * 5. MS Flat (એમ એસ ફ્લેટ / પટ્ટી) - Steel Flat Bar / Patti
 * Elongated flat rectangular steel strip with polished face and chamfered edges.
 */
export const FlatBarIcon: React.FC<IconProps> = ({ size = 36, isActive = false, className = '' }) => {
  const pId = `flt-${isActive ? 'act' : 'inact'}`;
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 48 48" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="MS Flat Bar Patti"
    >
      <defs>
        <linearGradient id={`${pId}-top`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isActive ? "#ffffff" : "#cbd5e1"} />
          <stop offset="50%" stopColor={isActive ? "#93c5fd" : "#94a3b8"} />
          <stop offset="100%" stopColor={isActive ? "#3b82f6" : "#475569"} />
        </linearGradient>
        <linearGradient id={`${pId}-side`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isActive ? "#2563eb" : "#475569"} />
          <stop offset="100%" stopColor={isActive ? "#1e3a8a" : "#1e293b"} />
        </linearGradient>
      </defs>

      {/* 3D Isometric Flat Patti Bar */}
      {/* Front rectangular end cut */}
      <polygon 
        points="6,24 16,18 16,23 6,29" 
        fill={isActive ? "#60a5fa" : "#64748b"} 
        stroke={isActive ? "#bfdbfe" : "#334155"} 
        strokeWidth="1"
      />

      {/* Top Wide Flat Surface */}
      <polygon 
        points="6,24 16,18 42,28 32,34" 
        fill={`url(#${pId}-top)`} 
        stroke={isActive ? "#ffffff" : "#475569"} 
        strokeWidth="1.2"
      />

      {/* Front Thin Edge Facing Viewer */}
      <polygon 
        points="6,29 32,39 32,34 6,24" 
        fill={`url(#${pId}-side)`} 
        stroke={isActive ? "#bfdbfe" : "#1e293b"} 
        strokeWidth="1.2"
      />

      {/* Far Right Thickness Edge */}
      <polygon 
        points="32,34 42,28 42,33 32,39" 
        fill={`url(#${pId}-side)`} 
        stroke={isActive ? "#bfdbfe" : "#1e293b"} 
        strokeWidth="1"
      />

      {/* Center Polished Reflection Strip */}
      <line 
        x1="12" 
        y1="23" 
        x2="35" 
        y2="31" 
        stroke={isActive ? "#ffffff" : "#f1f5f9"} 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        opacity="0.9"
      />
    </svg>
  );
};

/**
 * 6. MS Sheet / Plate (એમ એસ સીટ) - Hot Rolled & Cold Rolled Heavy Steel Plate
 * 3D Isometric heavy steel metal plate with precision thickness edges.
 */
export const SheetPlateIcon: React.FC<IconProps> = ({ size = 36, isActive = false, className = '' }) => {
  const pId = `sht-${isActive ? 'act' : 'inact'}`;
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 48 48" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="MS Sheet Steel Plate"
    >
      <defs>
        <linearGradient id={`${pId}-top`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isActive ? "#ffffff" : "#cbd5e1"} />
          <stop offset="60%" stopColor={isActive ? "#93c5fd" : "#94a3b8"} />
          <stop offset="100%" stopColor={isActive ? "#3b82f6" : "#475569"} />
        </linearGradient>
        <linearGradient id={`${pId}-thick`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isActive ? "#2563eb" : "#475569"} />
          <stop offset="100%" stopColor={isActive ? "#1e3a8a" : "#1e293b"} />
        </linearGradient>
      </defs>

      {/* Top Main Steel Surface */}
      <polygon 
        points="24,8 44,19 24,31 4,20" 
        fill={`url(#${pId}-top)`} 
        stroke={isActive ? "#ffffff" : "#475569"} 
        strokeWidth="1.2"
      />

      {/* Left Thickness Edge */}
      <polygon 
        points="4,20 24,31 24,38 4,27" 
        fill={`url(#${pId}-thick)`} 
        stroke={isActive ? "#bfdbfe" : "#1e293b"} 
        strokeWidth="1.2"
      />

      {/* Right Thickness Edge */}
      <polygon 
        points="24,31 44,19 44,26 24,38" 
        fill={`url(#${pId}-thick)`} 
        stroke={isActive ? "#bfdbfe" : "#334155"} 
        strokeWidth="1.2"
      />

      {/* Metallic Surface Sheen Lines */}
      <line x1="16" y1="18" x2="32" y2="27" stroke={isActive ? "#ffffff" : "#f1f5f9"} strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
      <line x1="20" y1="14" x2="28" y2="18" stroke={isActive ? "#dbeafe" : "#e2e8f0"} strokeWidth="1" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
};

/**
 * 7. GI Sheet (જીઆઈ સીટ) - Galvanized Corrugated Roofing Sheet (પતરા)
 * Realistic 3D corrugated wave profile with bright zinc spangle luster.
 */
export const GiSheetIcon: React.FC<IconProps> = ({ size = 36, isActive = false, className = '' }) => {
  const pId = `gi-${isActive ? 'act' : 'inact'}`;
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 48 48" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="GI Corrugated Roofing Sheet"
    >
      <defs>
        <linearGradient id={`${pId}-zinc`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isActive ? "#ffffff" : "#f8fafc"} />
          <stop offset="40%" stopColor={isActive ? "#bae6fd" : "#cbd5e1"} />
          <stop offset="70%" stopColor={isActive ? "#38bdf8" : "#94a3b8"} />
          <stop offset="100%" stopColor={isActive ? "#0284c7" : "#475569"} />
        </linearGradient>
      </defs>

      {/* 3D Wave Profile Front Face */}
      <path 
        d="M6 28 C9 22, 11 22, 14 28 C17 34, 19 34, 22 28 C25 22, 27 22, 30 28 C33 34, 35 34, 38 28 C41 22, 43 22, 44 26" 
        stroke={isActive ? "#ffffff" : "#334155"} 
        strokeWidth="3.2" 
        strokeLinecap="round" 
        fill="none"
      />

      {/* Extruded Corrugation Surface */}
      <path 
        d="M6 28 C9 22, 11 22, 14 28 C17 34, 19 34, 22 28 C25 22, 27 22, 30 28 C33 34, 35 34, 38 28 C41 22, 43 22, 44 26 
           L44 14 C43 10, 41 10, 38 16 C35 22, 33 22, 30 16 C27 10, 25 10, 22 16 C19 22, 17 22, 14 16 C11 10, 9 10, 6 16 Z" 
        fill={`url(#${pId}-zinc)`} 
        stroke={isActive ? "#bfdbfe" : "#64748b"} 
        strokeWidth="1"
      />

      {/* Wave Crest Highlights */}
      <line x1="10" y1="11" x2="10" y2="23" stroke={isActive ? "#ffffff" : "#ffffff"} strokeWidth="1.4" opacity="0.9" />
      <line x1="26" y1="11" x2="26" y2="23" stroke={isActive ? "#ffffff" : "#ffffff"} strokeWidth="1.4" opacity="0.9" />
      <line x1="42" y1="11" x2="42" y2="23" stroke={isActive ? "#ffffff" : "#ffffff"} strokeWidth="1.4" opacity="0.9" />
    </svg>
  );
};

/**
 * 8. I Beam (આઈ બીમ) - ISMB / NPB Structural Joist Beam
 * 3D Isometric structural steel I-beam with standard height-to-width ratio.
 */
export const IBeamIcon: React.FC<IconProps> = ({ size = 36, isActive = false, className = '' }) => {
  const pId = `ib-${isActive ? 'act' : 'inact'}`;
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 48 48" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="I Beam Structural Steel"
    >
      <defs>
        <linearGradient id={`${pId}-front`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isActive ? "#93c5fd" : "#64748b"} />
          <stop offset="100%" stopColor={isActive ? "#2563eb" : "#334155"} />
        </linearGradient>
        <linearGradient id={`${pId}-top`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={isActive ? "#ffffff" : "#94a3b8"} />
          <stop offset="100%" stopColor={isActive ? "#bfdbfe" : "#475569"} />
        </linearGradient>
        <linearGradient id={`${pId}-web`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isActive ? "#3b82f6" : "#475569"} />
          <stop offset="100%" stopColor={isActive ? "#1d4ed8" : "#1e293b"} />
        </linearGradient>
      </defs>

      {/* Front I-Cross Section */}
      <path 
        d="M8 8 H26 V13 H19 V35 H26 V40 H8 V35 H15 V13 H8 Z" 
        fill={`url(#${pId}-front)`} 
        stroke={isActive ? "#bfdbfe" : "#1e293b"} 
        strokeWidth="1.2" 
        strokeLinejoin="round"
      />

      {/* Top Flange Extrusion */}
      <polygon 
        points="8,8 26,8 40,4 22,4" 
        fill={`url(#${pId}-top)`} 
        stroke={isActive ? "#ffffff" : "#475569"} 
        strokeWidth="1"
      />

      {/* Right Web Depth Extrusion */}
      <polygon 
        points="19,13 33,9 33,31 19,35" 
        fill={`url(#${pId}-web)`} 
      />

      {/* Bottom Flange Top Surface Extrusion */}
      <polygon 
        points="19,35 33,31 40,31 26,35" 
        fill={`url(#${pId}-top)`} 
        opacity="0.8" 
      />

      {/* Far Right Top Flange Tip */}
      <polygon 
        points="26,8 40,4 40,9 26,13" 
        fill={`url(#${pId}-web)`} 
        stroke={isActive ? "#bfdbfe" : "#334155"} 
        strokeWidth="0.8"
      />
    </svg>
  );
};

/**
 * 9. H Beam (એચ બીમ) - ISHB Heavy Column / Wide Flange Beam
 * 3D Isometric heavy H-beam with equal/broad flanges and heavy web.
 */
export const HBeamIcon: React.FC<IconProps> = ({ size = 36, isActive = false, className = '' }) => {
  const pId = `hb-${isActive ? 'act' : 'inact'}`;
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 48 48" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="H Beam Heavy Column Steel"
    >
      <defs>
        <linearGradient id={`${pId}-front`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isActive ? "#93c5fd" : "#64748b"} />
          <stop offset="100%" stopColor={isActive ? "#1e40af" : "#334155"} />
        </linearGradient>
        <linearGradient id={`${pId}-top`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={isActive ? "#ffffff" : "#cbd5e1"} />
          <stop offset="100%" stopColor={isActive ? "#bfdbfe" : "#64748b"} />
        </linearGradient>
        <linearGradient id={`${pId}-side`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isActive ? "#2563eb" : "#475569"} />
          <stop offset="100%" stopColor={isActive ? "#172554" : "#1e293b"} />
        </linearGradient>
      </defs>

      {/* Front Wide Flange H-Cross Section */}
      <path 
        d="M6 10 H32 V16 H22 V32 H32 V38 H6 V32 H16 V16 H6 Z" 
        fill={`url(#${pId}-front)`} 
        stroke={isActive ? "#bfdbfe" : "#1e293b"} 
        strokeWidth="1.3" 
        strokeLinejoin="round"
      />

      {/* Broad Top Flange Extrusion */}
      <polygon 
        points="6,10 32,10 44,5 18,5" 
        fill={`url(#${pId}-top)`} 
        stroke={isActive ? "#ffffff" : "#475569"} 
        strokeWidth="1.1"
      />

      {/* Heavy Web Center Extrusion */}
      <polygon 
        points="22,16 34,11 34,27 22,32" 
        fill={`url(#${pId}-side)`} 
      />

      {/* Broad Bottom Flange Extrusion Top Side */}
      <polygon 
        points="22,32 34,27 44,27 32,32" 
        fill={`url(#${pId}-top)`} 
        opacity="0.85" 
      />

      {/* Far Right Tip Extrusions */}
      <polygon 
        points="32,10 44,5 44,11 32,16" 
        fill={`url(#${pId}-side)`} 
        stroke={isActive ? "#bfdbfe" : "#334155"} 
        strokeWidth="0.8"
      />
    </svg>
  );
};

/**
 * 10. T Beam (ટી બીમ) - ISNT Structural Tee Section
 * 3D Isometric structural steel T-bar with horizontal flange & vertical stem.
 */
export const TBeamIcon: React.FC<IconProps> = ({ size = 36, isActive = false, className = '' }) => {
  const pId = `tb-${isActive ? 'act' : 'inact'}`;
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 48 48" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="T Beam Structural Steel"
    >
      <defs>
        <linearGradient id={`${pId}-front`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isActive ? "#93c5fd" : "#64748b"} />
          <stop offset="100%" stopColor={isActive ? "#2563eb" : "#334155"} />
        </linearGradient>
        <linearGradient id={`${pId}-top`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={isActive ? "#ffffff" : "#94a3b8"} />
          <stop offset="100%" stopColor={isActive ? "#bfdbfe" : "#475569"} />
        </linearGradient>
        <linearGradient id={`${pId}-stem`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isActive ? "#3b82f6" : "#475569"} />
          <stop offset="100%" stopColor={isActive ? "#1d4ed8" : "#1e293b"} />
        </linearGradient>
      </defs>

      {/* Front T-Cross Section */}
      <path 
        d="M6 10 H34 V16 H23 V40 H17 V16 H6 Z" 
        fill={`url(#${pId}-front)`} 
        stroke={isActive ? "#bfdbfe" : "#1e293b"} 
        strokeWidth="1.2" 
        strokeLinejoin="round"
      />

      {/* Top Horizontal Flange Extrusion */}
      <polygon 
        points="6,10 34,10 44,5 16,5" 
        fill={`url(#${pId}-top)`} 
        stroke={isActive ? "#ffffff" : "#475569"} 
        strokeWidth="1"
      />

      {/* Vertical Stem Side Extrusion */}
      <polygon 
        points="23,16 33,11 33,35 23,40" 
        fill={`url(#${pId}-stem)`} 
      />

      {/* Flange Underneath Surface */}
      <polygon 
        points="23,16 33,11 44,11 34,16" 
        fill={`url(#${pId}-stem)`} 
        opacity="0.75" 
      />

      {/* Right Edge Tip */}
      <polygon 
        points="34,10 44,5 44,11 34,16" 
        fill={`url(#${pId}-stem)`} 
        stroke={isActive ? "#bfdbfe" : "#334155"} 
        strokeWidth="0.8"
      />
    </svg>
  );
};

/**
 * 11. GI Pipe (જીઆઇ પાઇપ) - Galvanized Round Hollow Pipe
 * 3D Isometric hollow cylindrical pipe with bright galvanized zinc metallic sheen.
 */
export const GiPipeIcon: React.FC<IconProps> = ({ size = 36, isActive = false, className = '' }) => {
  const pId = `gip-${isActive ? 'act' : 'inact'}`;
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 48 48" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="GI Pipe Galvanized Steel"
    >
      <defs>
        <linearGradient id={`${pId}-pipe`} x1="0" y1="12" x2="0" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isActive ? "#ffffff" : "#f1f5f9"} />
          <stop offset="25%" stopColor={isActive ? "#bae6fd" : "#cbd5e1"} />
          <stop offset="70%" stopColor={isActive ? "#38bdf8" : "#94a3b8"} />
          <stop offset="100%" stopColor={isActive ? "#0284c7" : "#475569"} />
        </linearGradient>
        <linearGradient id={`${pId}-face`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isActive ? "#e0f2fe" : "#cbd5e1"} />
          <stop offset="100%" stopColor={isActive ? "#38bdf8" : "#64748b"} />
        </linearGradient>
      </defs>

      {/* Outer Cylindrical Body */}
      <rect 
        x="12" 
        y="13" 
        width="30" 
        height="22" 
        rx="3" 
        fill={`url(#${pId}-pipe)`} 
        stroke={isActive ? "#ffffff" : "#475569"} 
        strokeWidth="1.2"
      />

      {/* Front Annular Face (Wall Thickness) */}
      <ellipse 
        cx="12" 
        cy="24" 
        rx="5.5" 
        ry="11" 
        fill={`url(#${pId}-face)`} 
        stroke={isActive ? "#ffffff" : "#64748b"} 
        strokeWidth="1"
      />

      {/* Inner Hollow Bore */}
      <ellipse 
        cx="12" 
        cy="24" 
        rx="3.2" 
        ry="7" 
        fill={isActive ? "#0c4a6e" : "#0f172a"} 
        stroke={isActive ? "#38bdf8" : "#334155"} 
        strokeWidth="1.2"
      />

      {/* Polished Zinc Reflection Highlight Lines */}
      <line x1="17" y1="17" x2="40" y2="17" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />
      <line x1="17" y1="21" x2="38" y2="21" stroke="#e0f2fe" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
};

/**
 * 12. MS Pipe (એમ એસ પાઇપ) - Mild Steel Round Pipe & Box Hollow Section
 * 3D Isometric dark mild steel hollow pipe alongside square hollow box tube.
 */
export const MsPipeIcon: React.FC<IconProps> = ({ size = 36, isActive = false, className = '' }) => {
  const pId = `msp-${isActive ? 'act' : 'inact'}`;
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 48 48" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="MS Pipe Mild Steel Hollow Section"
    >
      <defs>
        <linearGradient id={`${pId}-cyl`} x1="0" y1="8" x2="0" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isActive ? "#93c5fd" : "#64748b"} />
          <stop offset="35%" stopColor={isActive ? "#ffffff" : "#94a3b8"} />
          <stop offset="75%" stopColor={isActive ? "#2563eb" : "#334155"} />
          <stop offset="100%" stopColor={isActive ? "#1e3a8a" : "#0f172a"} />
        </linearGradient>
        <linearGradient id={`${pId}-box-top`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={isActive ? "#ffffff" : "#94a3b8"} />
          <stop offset="100%" stopColor={isActive ? "#93c5fd" : "#475569"} />
        </linearGradient>
        <linearGradient id={`${pId}-box-side`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isActive ? "#3b82f6" : "#475569"} />
          <stop offset="100%" stopColor={isActive ? "#1e3a8a" : "#1e293b"} />
        </linearGradient>
      </defs>

      {/* 1. Round ERW MS Pipe (Top) */}
      <rect 
        x="10" 
        y="8" 
        width="32" 
        height="16" 
        rx="2" 
        fill={`url(#${pId}-cyl)`} 
        stroke={isActive ? "#bfdbfe" : "#334155"} 
        strokeWidth="1.2"
      />
      {/* Round Front Face & Hollow Bore */}
      <ellipse 
        cx="10" 
        cy="16" 
        rx="4.5" 
        ry="8" 
        fill={isActive ? "#60a5fa" : "#475569"} 
        stroke={isActive ? "#ffffff" : "#94a3b8"} 
        strokeWidth="1"
      />
      <ellipse 
        cx="10" 
        cy="16" 
        rx="2.6" 
        ry="5" 
        fill="#090d16" 
        stroke={isActive ? "#bfdbfe" : "#1e293b"} 
        strokeWidth="1"
      />
      <line x1="14" y1="12" x2="38" y2="12" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />

      {/* 2. Square Box Tube Section (Bottom) */}
      <polygon 
        points="6,34 16,34 16,42 6,42" 
        fill={isActive ? "#1d4ed8" : "#334155"} 
        stroke={isActive ? "#bfdbfe" : "#1e293b"} 
        strokeWidth="1.1"
      />
      {/* Box Hollow Bore */}
      <polygon 
        points="8,36 14,36 14,40 8,40" 
        fill="#090d16" 
      />
      {/* Box Top Extrusion */}
      <polygon 
        points="6,34 16,34 38,34 28,34" 
        fill={`url(#${pId}-box-top)`} 
      />
      <polygon 
        points="16,34 42,34 42,42 16,42" 
        fill={`url(#${pId}-box-side)`} 
        stroke={isActive ? "#bfdbfe" : "#334155"} 
        strokeWidth="1.1"
      />
      <polygon 
        points="6,34 16,34 24,28 14,28" 
        fill={`url(#${pId}-box-top)`} 
        stroke={isActive ? "#ffffff" : "#64748b"} 
        strokeWidth="0.9"
      />
      <polygon 
        points="16,34 42,34 42,28 24,28" 
        fill={`url(#${pId}-box-top)`} 
        stroke={isActive ? "#ffffff" : "#64748b"} 
        strokeWidth="0.9"
      />
    </svg>
  );
};

/**
 * Universal Steel Product Icon Component
 * Maps any CategoryType to its exact realistic SVG icon.
 */
export const SteelProductIcon: React.FC<{
  category: SteelCategoryId;
  size?: number;
  isActive?: boolean;
  className?: string;
}> = ({ category, size = 36, isActive = false, className = '' }) => {
  switch (category) {
    case 'tmt':
      return <TmtRebarIcon size={size} isActive={isActive} className={className} />;
    case 'angle':
      return <AngleIcon size={size} isActive={isActive} className={className} />;
    case 'channel':
      return <ChannelIcon size={size} isActive={isActive} className={className} />;
    case 'bar':
      return <RoundSquareBarIcon size={size} isActive={isActive} className={className} />;
    case 'flat':
      return <FlatBarIcon size={size} isActive={isActive} className={className} />;
    case 'sheet':
      return <SheetPlateIcon size={size} isActive={isActive} className={className} />;
    case 'gi_sheet':
      return <GiSheetIcon size={size} isActive={isActive} className={className} />;
    case 'ibeam':
      return <IBeamIcon size={size} isActive={isActive} className={className} />;
    case 'hbeam':
      return <HBeamIcon size={size} isActive={isActive} className={className} />;
    case 'tbeam':
      return <TBeamIcon size={size} isActive={isActive} className={className} />;
    case 'gi_pipe':
      return <GiPipeIcon size={size} isActive={isActive} className={className} />;
    case 'ms_pipe':
      return <MsPipeIcon size={size} isActive={isActive} className={className} />;
    default:
      return <TmtRebarIcon size={size} isActive={isActive} className={className} />;
  }
};

export default SteelProductIcon;
