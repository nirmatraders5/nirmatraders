import React, { useState } from 'react';
import { Layers, ShieldCheck, Ruler, Camera, Compass } from 'lucide-react';
import type { SteelCategoryId } from './SteelProductIcons';

interface SteelProductShowcaseProps {
  category: SteelCategoryId;
  title: string;
  gujarati: string;
  subtitle: string;
  activeDimensions?: {
    [key: string]: string | number;
  };
}

interface ProductDetailMeta {
  standard: string;
  primaryGrade: string;
  millLength: string;
  civilUsage: string;
  gujUsage: string;
  realImage: string;
  dimensionGuide: string;
}

const PRODUCT_METADATA: Record<SteelCategoryId, ProductDetailMeta> = {
  tmt: {
    standard: 'IS 1786:2008 (Bureau of Indian Standards)',
    primaryGrade: 'Fe 500D / Fe 550D / Fe 600 High Ductility',
    millLength: '12.0 Meters (approx 40 Feet) Standard Mill Bar',
    civilUsage: 'RCC Foundations, Columns, Beams, Slabs, Bridges & High-Rise Buildings',
    gujUsage: 'મકાન બાંધકામ, સ્લેબ, કોલમ અને પાયા માટેના મજબૂત ટીએમટી સળિયા',
    realImage: '/products/prod_tmt.jpg',
    dimensionGuide: 'Nominal Diameter (Ø mm) x Standard Length (12m / 40ft) with Transverse Ribs',
  },
  angle: {
    standard: 'IS 808:2021 / IS 2062:2011 Grade E250',
    primaryGrade: 'IS 2062 Grade A / E250BR Structural Steel',
    millLength: '6.0 to 12.0 Meters Standard Mill Length',
    civilUsage: 'Roof Trusses, Transmission Towers, Industrial Sheds, Bracing & Framing',
    gujUsage: 'ઔદ્યોગિક શેડ, છત ટ્રસ અને ફેબ્રિકેશન માટે 90 ડિગ્રી સ્ટીલ એંગલ',
    realImage: '/products/prod_angles.jpg',
    dimensionGuide: 'Leg A (mm) x Leg B (mm) x Thickness T (mm) x Length',
  },
  channel: {
    standard: 'ISMC (Indian Standard Medium Weight Channel) IS 808',
    primaryGrade: 'IS 2062 E250A / E250B Structural Grade',
    millLength: '6.0 to 12.0 Meters Standard Mill Length',
    civilUsage: 'Purlins, Truck / Trailer Bodies, Industrial Shed Columns & Lintels',
    gujUsage: 'ટ્રક બોડી, શેડ પર્લિન અને હેવી ફેબ્રિકેશન માટે સી-ચેનલ',
    realImage: '/products/prod_angles.jpg', // Stacked channels & angles
    dimensionGuide: 'Web Height H (mm) x Flange Width B (mm) x Thickness x Length',
  },
  bar: {
    standard: 'IS 2062 / IS 1732 Mild & Bright Steel Bars',
    primaryGrade: 'Commercial Mild Steel / EN8 / Bright Engineering Steel',
    millLength: '5.5 to 6.0 Meters Mill Length',
    civilUsage: 'Engineering Shafts, Window Grills, Gate Railings, Bolts & Pins',
    gujUsage: 'એન્જિનિયરિંગ શાફ્ટ, બારી ગ્રીલ અને ગેટ માટે ગોળ / ચોરસ બાર',
    realImage: '/products/prod_wire.jpg',
    dimensionGuide: 'Round Dia Ø (mm) OR Square Side S (mm) x Length',
  },
  flat: {
    standard: 'IS 2062:2011 / IS 1730 Structural Flat Bars',
    primaryGrade: 'Mild Steel E250 Commercial Grade',
    millLength: '6.0 Meters Standard Length',
    civilUsage: 'Earthing Strips, Base Plates, Fabrication Patti, Clamp Brackets',
    gujUsage: 'અર્થિંગ પટ્ટી, ક્લેમ્પ, બ્રેકેટ અને સામાન્ય ફેબ્રિકેશન પટ્ટી',
    realImage: '/products/prod_angles.jpg',
    dimensionGuide: 'Width W (mm) x Thickness T (mm) x Length',
  },
  sheet: {
    standard: 'IS 2062:2011 Hot Rolled / Cold Rolled Steel Plates',
    primaryGrade: 'E250 / E350 Heavy Hot Rolled Carbon Steel',
    millLength: 'Standard Sheets: 2.5m x 1.25m, 6.0m x 2.0m or Custom Cut',
    civilUsage: 'Base Plates, Pressure Vessels, Tanks, Ship Building & Industrial Flooring',
    gujUsage: 'હેવી બેઝ પ્લેટ, મશીનરી બેઝ, ટેન્ક અને કન્સ્ટ્રક્શન સ્ટીલ પ્લેટ',
    realImage: '/products/prod_plates.jpg',
    dimensionGuide: 'Length (m/ft) x Width (m/ft) x Thickness (mm)',
  },
  gi_sheet: {
    standard: 'IS 277:2018 Galvanized Steel Sheets (Zinc 120-275 GSM)',
    primaryGrade: 'Lock-Forming Quality (LFQ) with High Zinc Spangle',
    millLength: '6ft, 8ft, 10ft, 12ft, 14ft Custom Corrugated Lengths',
    civilUsage: 'Industrial Roofing, Warehouse Sheds, Wall Cladding, Boundary Fencing',
    gujUsage: 'ગોડાઉન અને ફેક્ટરી શેડ માટે ટકાઉ ગેલ્વેનાઈઝ્ડ પતરા (રૂફિંગ)',
    realImage: '/products/prod_roofing.jpg',
    dimensionGuide: 'Length (ft/m) x Width (ft/m) x Gauge / Thickness (mm) - Corrugated / Plain',
  },
  ibeam: {
    standard: 'ISMB (Indian Standard Medium Weight Beam) IS 808',
    primaryGrade: 'IS 2062 E250BR / E350 Structural Joist Steel',
    millLength: '12.0 Meters Standard Mill Length',
    civilUsage: 'Structural Columns, Girders, Mezzanine Floors, Crane Gantry Beams',
    gujUsage: 'હેવી બિલ્ડિંગ કોલમ, મધ્યવર્તી માળ અને ગર્ડર માટે આઈ-બીમ',
    realImage: '/products/prod_beams.jpg',
    dimensionGuide: 'Depth H (mm) x Flange B (mm) x Web tw x Flange tf x Length',
  },
  hbeam: {
    standard: 'ISHB (Indian Standard Heavy Weight Beam / Column) IS 808',
    primaryGrade: 'IS 2062 Grade E250 / E350 Universal Column Steel',
    millLength: '12.0 Meters Standard Mill Length',
    civilUsage: 'Heavy High-Rise Columns, Plant Foundations, Bridge Girders',
    gujUsage: 'હેવી ઈન્ડસ્ટ્રીયલ પ્લાન્ટ અને બહુમાળી ઈમારત માટે એચ-બીમ',
    realImage: '/products/prod_beams.jpg',
    dimensionGuide: 'Depth H (mm) x Flange B (mm) x Web tw x Flange tf x Length',
  },
  tbeam: {
    standard: 'ISNT (Indian Standard Normal Tee Section) IS 808',
    primaryGrade: 'IS 2062 Structural Steel Grade',
    millLength: '6.0 to 12.0 Meters Standard Mill Length',
    civilUsage: 'Structural Stiffeners, Composite Slabs, Marine Deck Structures',
    gujUsage: 'સ્ટીલ ફ્રેમિંગ અને સ્ટ્રક્ચરલ સપોર્ટ માટે ટી-બીમ',
    realImage: '/products/prod_beams.jpg',
    dimensionGuide: 'Flange Width B (mm) x Height H (mm) x Thickness x Length',
  },
  gi_pipe: {
    standard: 'IS 1239 (Part 1):2004 / IS 3589 Galvanized Steel Tubes',
    primaryGrade: 'Heavy / Medium / Light Class Hot-Dip Galvanized',
    millLength: '6.0 Meters (approx 20 Feet) Standard Pipe Length',
    civilUsage: 'Water Supply, Firefighting Lines, Scaffolding, Greenhouse Frames',
    gujUsage: 'પાણી સપ્લાય, પાલખ (સ્કેફોલ્ડિંગ) અને એગ્રીકલ્ચર શેડ માટે જીઆઇ પાઇપ',
    realImage: '/products/prod_pipes.jpg',
    dimensionGuide: 'Outer Diameter OD (mm) x Wall Thickness T (mm) x Length',
  },
  ms_pipe: {
    standard: 'IS 1161 / IS 4923 Hollow Sections (ERW Round, Square & Rectangular)',
    primaryGrade: 'YSt 210 / YSt 310 Carbon Steel Structural Tubes',
    millLength: '6.0 Meters (approx 20 Feet) Standard Pipe Length',
    civilUsage: 'Structural Columns, Shed Purlins, Furniture, Automobile Chassis',
    gujUsage: 'ઔદ્યોગિક પાઈપલાઈન, શેડ ફેબ્રિકેશન અને બોક્સ સેક્શન',
    realImage: '/products/prod_pipes.jpg',
    dimensionGuide: 'Round (OD x T) OR Box (Width x Height x T) x Length',
  },
};

/**
 * Interactive SVG 2D/3D Engineering Cross-Section Diagram with dimension callouts
 */
const SteelEngineeringDiagram: React.FC<{ category: SteelCategoryId }> = ({ category }) => {
  switch (category) {
    case 'tmt':
      return (
        <svg viewBox="0 0 320 120" className="showcase-schematic-svg" fill="none">
          <rect x="30" y="38" width="260" height="44" rx="10" fill="url(#tmt-sch-body)" stroke="#00286a" strokeWidth="2" />
          <defs>
            <linearGradient id="tmt-sch-body" x1="0" y1="38" x2="0" y2="82" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="35%" stopColor="#f8fafc" />
              <stop offset="70%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
            <linearGradient id="tmt-sch-rib" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          {/* Longitudinal Rib */}
          <line x1="30" y1="60" x2="290" y2="60" stroke="#0284c7" strokeWidth="3" />
          {/* Deformed Transverse Ribs */}
          {[60, 90, 120, 150, 180, 210, 240, 270].map((x) => (
            <line key={x} x1={x} y1="42" x2={x + 12} y2="78" stroke="url(#tmt-sch-rib)" strokeWidth="4" strokeLinecap="round" />
          ))}
          {/* Circular Core Cut */}
          <ellipse cx="32" cy="60" rx="8" ry="22" fill="#475569" stroke="#00286a" strokeWidth="2" />
          {/* Dimension Guide: Dia */}
          <line x1="12" y1="38" x2="12" y2="82" stroke="#e11d48" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <path d="M12 38 L16 38 M12 82 L16 82" stroke="#e11d48" strokeWidth="1.5" />
          <text x="18" y="64" fill="#e11d48" fontSize="11" fontWeight="700">Ø Dia (mm)</text>
          {/* Dimension Guide: Length */}
          <line x1="30" y1="98" x2="290" y2="98" stroke="#0284c7" strokeWidth="1.5" />
          <path d="M30 94 L30 102 M290 94 L290 102" stroke="#0284c7" strokeWidth="1.5" />
          <text x="120" y="112" fill="#0284c7" fontSize="11" fontWeight="700">Standard Length = 12.0 Meters (40 Ft)</text>
        </svg>
      );

    case 'angle':
      return (
        <svg viewBox="0 0 320 130" className="showcase-schematic-svg" fill="none">
          <defs>
            <linearGradient id="ang-sch-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
            <linearGradient id="ang-sch-top" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
          </defs>
          {/* 3D Angle */}
          <polygon points="50,20 75,20 75,85 160,85 160,110 50,110" fill="url(#ang-sch-g)" stroke="#00286a" strokeWidth="2" />
          <polygon points="50,20 75,20 180,5 155,5" fill="url(#ang-sch-top)" stroke="#00286a" strokeWidth="1.5" />
          <polygon points="75,85 160,85 265,70 180,70" fill="url(#ang-sch-top)" stroke="#00286a" strokeWidth="1.5" opacity="0.8" />
          <polygon points="160,85 265,70 265,95 160,110" fill="#475569" stroke="#00286a" strokeWidth="1.5" />
          {/* Dimension Callouts */}
          <line x1="30" y1="20" x2="30" y2="110" stroke="#e11d48" strokeWidth="1.5" />
          <path d="M26 20 L34 20 M26 110 L34 110" stroke="#e11d48" strokeWidth="1.5" />
          <text x="5" y="70" fill="#e11d48" fontSize="11" fontWeight="700">Leg A</text>

          <line x1="50" y1="122" x2="160" y2="122" stroke="#e11d48" strokeWidth="1.5" />
          <path d="M50 118 L50 126 M160 118 L160 126" stroke="#e11d48" strokeWidth="1.5" />
          <text x="90" y="123" fill="#e11d48" fontSize="11" fontWeight="700">Leg B</text>

          <line x1="50" y1="12" x2="75" y2="12" stroke="#0284c7" strokeWidth="1.5" />
          <text x="82" y="14" fill="#0284c7" fontSize="11" fontWeight="700">Thick (T)</text>
        </svg>
      );

    case 'channel':
      return (
        <svg viewBox="0 0 320 130" className="showcase-schematic-svg" fill="none">
          <defs>
            <linearGradient id="chn-sch-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
            <linearGradient id="chn-sch-top" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
          </defs>
          <polygon points="50,20 130,20 130,40 75,40 75,90 130,90 130,110 50,110" fill="url(#chn-sch-g)" stroke="#00286a" strokeWidth="2" />
          <polygon points="50,20 130,20 230,5 150,5" fill="url(#chn-sch-top)" stroke="#00286a" strokeWidth="1.5" />
          <polygon points="75,90 130,90 230,75 175,75" fill="url(#chn-sch-top)" stroke="#00286a" strokeWidth="1.5" opacity="0.9" />
          <polygon points="130,20 230,5 230,25 130,40" fill="#475569" stroke="#00286a" strokeWidth="1.2" />
          <polygon points="130,90 230,75 230,95 130,110" fill="#475569" stroke="#00286a" strokeWidth="1.2" />
          {/* Dimension Callouts */}
          <line x1="30" y1="20" x2="30" y2="110" stroke="#e11d48" strokeWidth="1.5" />
          <path d="M26 20 L34 20 M26 110 L34 110" stroke="#e11d48" strokeWidth="1.5" />
          <text x="2" y="70" fill="#e11d48" fontSize="11" fontWeight="700">Height (H)</text>

          <line x1="50" y1="122" x2="130" y2="122" stroke="#0284c7" strokeWidth="1.5" />
          <path d="M50 118 L50 126 M130 118 L130 126" stroke="#0284c7" strokeWidth="1.5" />
          <text x="65" y="124" fill="#0284c7" fontSize="11" fontWeight="700">Flange (B)</text>
        </svg>
      );

    case 'gi_pipe':
    case 'ms_pipe':
      return (
        <svg viewBox="0 0 320 120" className="showcase-schematic-svg" fill="none">
          <defs>
            <linearGradient id="pip-sch-body" x1="0" y1="25" x2="0" y2="95" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="30%" stopColor="#ffffff" />
              <stop offset="70%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>
          <rect x="70" y="25" width="200" height="70" rx="6" fill="url(#pip-sch-body)" stroke="#00286a" strokeWidth="2" />
          <ellipse cx="70" cy="60" rx="18" ry="35" fill="#cbd5e1" stroke="#00286a" strokeWidth="2" />
          <ellipse cx="70" cy="60" rx="10" ry="22" fill="#0f172a" stroke="#0284c7" strokeWidth="2" />
          <line x1="88" y1="36" x2="260" y2="36" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          {/* Dimensions */}
          <line x1="28" y1="25" x2="28" y2="95" stroke="#e11d48" strokeWidth="1.5" />
          <path d="M24 25 L32 25 M24 95 L32 95" stroke="#e11d48" strokeWidth="1.5" />
          <text x="5" y="64" fill="#e11d48" fontSize="11" fontWeight="700">OD (mm)</text>
          <text x="68" y="112" fill="#0284c7" fontSize="11" fontWeight="700">Thickness T (Wall)</text>
        </svg>
      );

    case 'ibeam':
    case 'hbeam':
      return (
        <svg viewBox="0 0 320 130" className="showcase-schematic-svg" fill="none">
          <defs>
            <linearGradient id="bm-sch-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>
          <path d="M40 20 H120 V36 H90 V94 H120 V110 H40 V94 H70 V36 H40 Z" fill="url(#bm-sch-g)" stroke="#00286a" strokeWidth="2" />
          <polygon points="40,20 120,20 220,5 140,5" fill="#e2e8f0" stroke="#00286a" strokeWidth="1.5" />
          <polygon points="90,36 190,21 190,79 90,94" fill="#475569" stroke="#00286a" strokeWidth="1" />
          <polygon points="90,94 120,94 220,79 190,79" fill="#e2e8f0" stroke="#00286a" strokeWidth="1" opacity="0.8" />
          {/* Dimensions */}
          <line x1="20" y1="20" x2="20" y2="110" stroke="#e11d48" strokeWidth="1.5" />
          <path d="M16 20 L24 20 M16 110 L24 110" stroke="#e11d48" strokeWidth="1.5" />
          <text x="0" y="70" fill="#e11d48" fontSize="11" fontWeight="700">Depth H</text>
          <line x1="40" y1="122" x2="120" y2="122" stroke="#0284c7" strokeWidth="1.5" />
          <path d="M40 118 L40 126 M120 118 L120 126" stroke="#0284c7" strokeWidth="1.5" />
          <text x="60" y="124" fill="#0284c7" fontSize="11" fontWeight="700">Flange B</text>
        </svg>
      );

    case 'gi_sheet':
      return (
        <svg viewBox="0 0 320 120" className="showcase-schematic-svg" fill="none">
          <defs>
            <linearGradient id="gi-sch-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#bae6fd" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          <path 
            d="M20 70 C40 40, 60 40, 80 70 C100 100, 120 100, 140 70 C160 40, 180 40, 200 70 C220 100, 240 100, 260 70 C280 40, 300 40, 310 55
               L310 25 C300 10, 280 10, 260 40 C240 70, 220 70, 200 40 C180 10, 160 10, 140 40 C120 70, 100 70, 80 40 C60 10, 40 10, 20 40 Z" 
            fill="url(#gi-sch-g)" 
            stroke="#00286a" 
            strokeWidth="1.8" 
          />
          <text x="70" y="112" fill="#0284c7" fontSize="11" fontWeight="700">Wave Pitch & Crest-to-Trough Corrugation Profile</text>
        </svg>
      );

    default: // sheet / flat / bar
      return (
        <svg viewBox="0 0 320 120" className="showcase-schematic-svg" fill="none">
          <polygon points="160,20 280,50 160,85 40,55" fill="#cbd5e1" stroke="#00286a" strokeWidth="2" />
          <polygon points="40,55 160,85 160,105 40,75" fill="#475569" stroke="#00286a" strokeWidth="2" />
          <polygon points="160,85 280,50 280,70 160,105" fill="#334155" stroke="#00286a" strokeWidth="2" />
          <line x1="28" y1="55" x2="28" y2="75" stroke="#e11d48" strokeWidth="1.5" />
          <text x="2" y="68" fill="#e11d48" fontSize="11" fontWeight="700">Thick T</text>
          <text x="180" y="100" fill="#0284c7" fontSize="11" fontWeight="700">Length x Width</text>
        </svg>
      );
  }
};

export const SteelProductShowcase: React.FC<SteelProductShowcaseProps> = ({
  category,
  title,
  gujarati,
  subtitle,
}) => {
  const [viewMode, setViewMode] = useState<'schematic' | 'real_photo'>('schematic');
  const meta = PRODUCT_METADATA[category] || PRODUCT_METADATA.tmt;

  return (
    <div className="steel-showcase-panel animate-fade-in">
      <div className="showcase-header">
        <div className="showcase-title-area">
          <div className="showcase-badge-row">
            <span className="showcase-pill-category">
              <Compass size={13} /> Real Product Specification (વાસ્તવિક પ્રોડક્ટ)
            </span>
            <span className="showcase-pill-standard">
              <ShieldCheck size={13} /> {meta.standard}
            </span>
          </div>
          <h3 className="showcase-headline">
            {title} <span className="showcase-guj">({gujarati})</span>
          </h3>
          <p className="showcase-sub">{subtitle}</p>
        </div>

        {/* View Switcher: Schematic Diagram vs Real Warehouse Material Photo */}
        <div className="showcase-view-toggle">
          <button
            type="button"
            className={`view-pill-btn ${viewMode === 'schematic' ? 'active' : ''}`}
            onClick={() => setViewMode('schematic')}
            title="Technical Section Schematic with Measurement Guides"
          >
            <Ruler size={13} /> Engineering Diagram
          </button>
          <button
            type="button"
            className={`view-pill-btn ${viewMode === 'real_photo' ? 'active' : ''}`}
            onClick={() => setViewMode('real_photo')}
            title="Actual Physical Steel Yard Photo"
          >
            <Camera size={13} /> Real Material Photo
          </button>
        </div>
      </div>

      <div className="showcase-body-grid">
        {/* Left: Graphic View (Either Interactive Schematic or Authentic Yard Photo) */}
        <div className="showcase-visual-box">
          {viewMode === 'schematic' ? (
            <div className="schematic-wrapper">
              <div className="schematic-caption-tag">
                <Ruler size={12} /> Dimension Measurement Guide
              </div>
              <SteelEngineeringDiagram category={category} />
              <div className="schematic-legend-text">
                {meta.dimensionGuide}
              </div>
            </div>
          ) : (
            <div className="real-photo-wrapper">
              <img 
                src={meta.realImage} 
                alt={`${title} Real Material Showcase`}
                className="showcase-real-img"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/products/prod_tmt.jpg';
                }}
              />
              <div className="photo-overlay-badge">
                <Layers size={12} /> Genuine Stock at Nirma Traders Yard
              </div>
            </div>
          )}
        </div>

        {/* Right: Technical Specs Quick Guide */}
        <div className="showcase-specs-box">
          <div className="spec-item">
            <span className="spec-label">Steel Standard & Grade:</span>
            <span className="spec-value text-brand font-bold">{meta.primaryGrade}</span>
          </div>

          <div className="spec-item">
            <span className="spec-label">Standard Rolling Length:</span>
            <span className="spec-value">{meta.millLength}</span>
          </div>

          <div className="spec-item">
            <span className="spec-label">Structural / Civil Usage:</span>
            <span className="spec-value">{meta.civilUsage}</span>
          </div>

          <div className="spec-item">
            <span className="spec-label">ગુજરાતી વપરાશ વિગત:</span>
            <span className="spec-value text-teal font-medium">{meta.gujUsage}</span>
          </div>

          <div className="spec-footnote">
            * Meets strict Indian Standards (BIS) weight tolerance and nominal mass specifications.
          </div>
        </div>
      </div>
    </div>
  );
};

export default SteelProductShowcase;
