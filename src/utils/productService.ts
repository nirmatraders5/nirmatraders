import { supabase } from '../supabaseClient';

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export type MeasurementUnit = 'nos' | 'kg' | 'ton' | 'bags' | 'sq.ft' | 'cft' | 'sheet' | 'units' | string;

export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  description: string;
  specs: string[];
  sizes?: string[]; // Multiple available sizes / dimensions
  isActive: boolean;
  image: string;
  measurement: MeasurementUnit;
  loadingCost: number;
  moq: number;
  hsn?: string;
}

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'cat-cement', name: 'Cement & Concrete', slug: 'cement-concrete' },
  { id: 'cat-bricks', name: 'Bricks & AAC Blocks', slug: 'bricks-blocks' },
  { id: 'cat-scaffolding', name: 'Shuttering & Scaffolding', slug: 'shuttering-scaffolding' },
  { id: 'cat-cement-articles', name: 'Cement Articles & Second-Hand Materials', slug: 'cement-articles' }
];

export const INITIAL_PRODUCTS: Product[] = [
  // CATEGORY 1: CEMENT & CONCRETE
  {
    id: 'prod-cem-1',
    name: 'OPC, PPC & Slag Cement (Bagged)',
    category: 'cement-concrete',
    subcategory: 'OPC, PPC & Slag Cement',
    description: 'Fresh factory-certified Ordinary Portland Cement (OPC 53/43), Pozzolana Portland Cement (PPC), and Portland Slag Cement (PSC) from leading manufacturers.',
    specs: [
      'Grades: OPC 53, OPC 43, PPC, PSC (Slag)',
      'Packaging: 50 kg tamper-proof HDPE bags',
      'Brands: UltraTech, ACC, Ambuja, Birla Chetak, JK Lakshmi',
      'Standards: IS 12269 (OPC 53), IS 1489 (PPC), IS 455 (PSC)'
    ],
    sizes: ['OPC 53 Grade (50 kg Bag)', 'PPC Weather Shield (50 kg Bag)', 'Portland Slag Cement (50 kg Bag)', 'OPC 43 Grade (50 kg Bag)'],
    isActive: true,
    image: '/products/prod_cement.jpg',
    measurement: 'bags',
    loadingCost: 5,
    moq: 50,
    hsn: '25232900'
  },
  {
    id: 'prod-cem-2',
    name: 'Bulk Cement Supply (Bulker Tanker Delivery)',
    category: 'cement-concrete',
    subcategory: 'Bulk Cement Supply',
    description: 'Direct high-capacity bulk cement dispatch via pressurized pneumatic tanker bulkers for Ready-Mix Concrete (RMC) batching plants, infrastructure highways, and major structural foundations.',
    specs: [
      'Delivery Vehicle: 25 MT to 40 MT Bulker Tankers',
      'Grades: OPC 53 Grade Loose Bulk, Microfine GGBS Slag',
      'Discharge: Pneumatic high-speed compressor unloading',
      'Test Certificate: Direct manufacturer batch test report included'
    ],
    sizes: ['25 MT Bulker Tanker', '30 MT Bulker Tanker', '35 MT Bulker Tanker', '40 MT Bulker Tanker'],
    isActive: true,
    image: '/products/prod_cement.jpg',
    measurement: 'ton',
    loadingCost: 150,
    moq: 25,
    hsn: '25232900'
  },
  {
    id: 'prod-cem-3',
    name: 'Cement for Heavy Structures (High Early Strength)',
    category: 'cement-concrete',
    subcategory: 'Cement for Heavy Structures',
    description: 'Engineered high-durability cement for heavy industrial structures, coastal marine retaining walls, bridge piers, shear walls, and high-load foundation rafts.',
    specs: [
      'Type: Sulphate Resisting (SRC) & High Early Strength OPC',
      'Low Heat of Hydration prevents thermal micro-cracks in massive pours',
      'Superior chemical resistance against chlorides, sulphates, and aggressive groundwater',
      'Recommended for M35 to M70 heavy structural design mixes'
    ],
    sizes: ['OPC 53 High Early Strength (50 kg)', 'Sulphate Resisting Cement SRC (50 kg)', 'Slag Composite Heavy Cement (50 kg)'],
    isActive: true,
    image: '/products/prod_cement.jpg',
    measurement: 'bags',
    loadingCost: 8,
    moq: 100,
    hsn: '25232900'
  },

  // CATEGORY 2: BRICKS & AAC BLOCKS
  {
    id: 'prod-brk-1',
    name: 'Fly Ash Bricks (Class-1 High Strength)',
    category: 'bricks-blocks',
    subcategory: 'Fly Ash Bricks',
    description: 'Hydraulically pressed steam-cured eco-friendly fly ash bricks with sharp, uniform edges. Drastically reduces plaster consumption and ensures fast, clean brick masonry.',
    specs: [
      'Compressive Strength: 7.5 to 10.0 N/mm²',
      'Water Absorption: Below 10-12%',
      'Uniform dimensions save up to 30% joint mortar and plaster',
      'Certified Green Building Material'
    ],
    sizes: ['230 x 110 x 75 mm (9" x 4" x 3")', '200 x 100 x 100 mm (Modular)', '230 x 150 x 80 mm (Heavy)'],
    isActive: true,
    image: '/products/prod_firebricks.jpg',
    measurement: 'nos',
    loadingCost: 0.35,
    moq: 3000,
    hsn: '68159910'
  },
  {
    id: 'prod-brk-2',
    name: 'Red Clay Bricks (Kiln-Burnt First Class)',
    category: 'bricks-blocks',
    subcategory: 'Red Clay Bricks',
    description: 'Thoroughly fired traditional red clay kiln bricks made from alluvial clay. Ideal for residential structural walls, exposed rustic brickwork, and multi-storey load-bearing masonry.',
    specs: [
      'Quality: First Class Chamber / Table-Moulded & Wire-Cut',
      'Compressive Strength: 7.0 to 11.0 N/mm²',
      'Distinct metallic ringing sound indicating full, uniform firing',
      'High thermal mass maintains interior coolness in hot seasons'
    ],
    sizes: ['Standard 9" x 4.25" x 2.75"', 'Wire-Cut Modular 190 x 90 x 90 mm', 'Jumbo 9" x 4.5" x 3"'],
    isActive: true,
    image: '/products/prod_firebricks.jpg',
    measurement: 'nos',
    loadingCost: 0.40,
    moq: 4000,
    hsn: '69010010'
  },
  {
    id: 'prod-brk-3',
    name: 'Solid Concrete Blocks (Load-Bearing Heavy)',
    category: 'bricks-blocks',
    subcategory: 'Solid Concrete Blocks',
    description: 'Vibratory compressed dense concrete masonry blocks engineered for external boundary walls, basement plinths, heavy retaining structures, and industrial perimeter fencing.',
    specs: [
      'Density: 1800 to 2200 kg/m³',
      'Crushing Strength: 5.0 to 7.5 N/mm²',
      'High acoustic dampening & fire endurance (up to 4 hours)',
      'Flat finish minimizes rendering mortar coats'
    ],
    sizes: ['400 x 200 x 100 mm (4" Solid)', '400 x 200 x 150 mm (6" Solid)', '400 x 200 x 200 mm (8" Solid)'],
    isActive: true,
    image: '/products/prod_firebricks.jpg',
    measurement: 'nos',
    loadingCost: 1.5,
    moq: 500,
    hsn: '68101110'
  },
  {
    id: 'prod-brk-4',
    name: 'Lightweight AAC Blocks (Autoclaved Aerated)',
    category: 'bricks-blocks',
    subcategory: 'Lightweight AAC Blocks',
    description: 'Lightweight high-precision Autoclaved Aerated Concrete blocks. Weighs up to 60% less than clay bricks, saving structural steel framing costs while offering outstanding thermal and sound insulation.',
    specs: [
      'Density: 550 to 650 kg/m³',
      'Thermal Conductivity: 0.16 W/m-K (reduces air-conditioning load)',
      'Fire Rating: Non-combustible, up to 4 hours rating',
      'Large block format speeds up masonry speed by up to 300%'
    ],
    sizes: ['600 x 200 x 100 mm (4")', '600 x 200 x 150 mm (6")', '600 x 200 x 200 mm (8")', '600 x 200 x 230 mm (9")'],
    isActive: true,
    image: '/products/prod_firebricks.jpg',
    measurement: 'nos',
    loadingCost: 2.0,
    moq: 400,
    hsn: '68101190'
  },

  // CATEGORY 3: SHUTTERING & SCAFFOLDING
  {
    id: 'prod-scaf-1',
    name: 'Cuplock Scaffolding System (Standards & Ledgers)',
    category: 'shuttering-scaffolding',
    subcategory: 'Cuplock Scaffolding',
    description: 'Heavy-duty modular cuplock scaffolding verticals (standards) and horizontals (ledgers). Fabricated from high-tensile steel pipes for rapid erection, rigid load staging, and safe high-rise facade works.',
    specs: [
      'Tube Diameter: 48.3 mm OD (Grade IS 1161 / IS 1239 High Tensile Steel)',
      'Locking: Forged top cup & welded bottom cup at 500mm spacing',
      'Finish: Heavy dip-painted / Hot-dip galvanized',
      'Captive cups allow up to 4 components to be secured in one action'
    ],
    sizes: ['Standard 1.0m (2 Cups)', 'Standard 1.5m (3 Cups)', 'Standard 2.0m (4 Cups)', 'Standard 2.5m (5 Cups)', 'Standard 3.0m (6 Cups)', 'Ledger 1.0m', 'Ledger 1.5m', 'Ledger 2.0m'],
    isActive: true,
    image: '/products/prod_pipes.jpg',
    measurement: 'nos',
    loadingCost: 15,
    moq: 50,
    hsn: '73084000'
  },
  {
    id: 'prod-scaf-2',
    name: 'H-Frames & Steel Centering Plates',
    category: 'shuttering-scaffolding',
    subcategory: 'H-Frames & Steel Plates',
    description: 'Rigid H-frame scaffolding assemblies with cross-bracing arms and heavy-gauge pressed steel centering plates (shuttering plates) designed for slab casting and heavy falsework.',
    specs: [
      'Plate Gauge: 2.0mm to 2.5mm MS Sheet reinforced with perimeter angle frame',
      'H-Frame Dimensions: 2000 x 1200 mm and 1500 x 1200 mm',
      'Turn-down side flanges provide a seamless, leak-proof joint',
      'Built to withstand over 100+ casting and striking cycles'
    ],
    sizes: ['Steel Plate 900 x 600 mm (3ft x 2ft)', 'Steel Plate 1150 x 600 mm', 'Steel Plate 1200 x 600 mm (4ft x 2ft)', 'H-Frame 2000 x 1200 mm', 'Cross Bracing Set (2.0m)'],
    isActive: true,
    image: '/products/prod_plates.jpg',
    measurement: 'nos',
    loadingCost: 10,
    moq: 100,
    hsn: '73084000'
  },
  {
    id: 'prod-scaf-3',
    name: 'Shuttering Plywood (Film-Faced BWP)',
    category: 'shuttering-scaffolding',
    subcategory: 'Shuttering Plywood',
    description: 'Boiling Water Proof (BWP) film-faced shuttering plywood manufactured with 100% phenolic glue and dense hardwood veneers. Delivers a mirror-smooth concrete surface with zero plastering needed.',
    specs: [
      'Density: 30 kg and 34 kg certified weight per 8x4 sheet',
      'Film: 120 GSM phenolic resin coating on both surfaces',
      'Edge Sealing: Acrylic waterproof sealant on all 4 edges',
      'Reusability: 15 to 25 repetitions with form-release oil'
    ],
    sizes: ['12 mm (8ft x 4ft / 2440 x 1220 mm) - 30 kg', '12 mm (8ft x 4ft) - 34 kg Heavy Density', '18 mm (8ft x 4ft) Heavy Beam & Slab Ply'],
    isActive: true,
    image: '/products/prod_sheets.jpg',
    measurement: 'nos',
    loadingCost: 12,
    moq: 30,
    hsn: '44123300'
  },
  {
    id: 'prod-scaf-4',
    name: 'Props & Jacks on Rental / Purchase',
    category: 'shuttering-scaffolding',
    subcategory: 'Props & Jacks on Rental',
    description: 'Adjustable telescopic steel props (Acrow props), adjustable base jacks, and U-head jacks. Available for outright purchase or flexible rental plans with convenient site delivery and return pickup.',
    specs: [
      'Height Range: 2.0m to 3.75m & 2.5m to 4.5m telescopic adjustment',
      'Pipes: 48.3mm Inner / 60.3mm Outer high tensile steel',
      'Ductile cast-iron prop nut with folding handle for precise leveling',
      'Flexible rental tenure (daily, weekly, monthly) for project sites'
    ],
    sizes: ['Acrow Prop 2.0m - 3.75m (Telescopic)', 'Acrow Prop 2.5m - 4.5m (Telescopic)', 'Base Jack 350mm Solid Thread', 'U-Head Jack 350mm / 450mm', 'Universal Swivel Base 500mm'],
    isActive: true,
    image: '/products/prod_pipes.jpg',
    measurement: 'nos',
    loadingCost: 8,
    moq: 50,
    hsn: '73084000'
  },

  // CATEGORY 4: FURNITURE & TIMBER
  {
    id: 'prod-tmb-1',
    name: 'Site Office Furniture Products',
    category: 'furniture-timber',
    subcategory: 'Furniture Products',
    description: 'Heavy-duty site office furniture including executive project desks, supervisor drawing tables, worker steel storage lockers, conference seating, and modular site accommodation cabins.',
    specs: [
      'Materials: Melamine Pre-laminated board with CRCA steel frame',
      'Scratch & moisture resistant surfaces designed for rough site environments',
      'Knock-down modular design for easy relocation between project phases',
      'Custom configurations available for large project setups'
    ],
    sizes: ['Site Office Desk (4ft x 2ft)', 'Drawing / Layout Table (6ft x 3ft)', 'Metal Storage Almirah (6.5ft x 3ft)', 'Worker Steel Locker (6 Door)', 'Worker Double-Tier Bunk Bed'],
    isActive: true,
    image: '/products/prod_beams.jpg',
    measurement: 'nos',
    loadingCost: 50,
    moq: 2,
    hsn: '94031000'
  },
  {
    id: 'prod-tmb-2',
    name: 'Timber Wood (Silver Oak, Sal, Pine & Teak)',
    category: 'furniture-timber',
    subcategory: 'Timber Wood',
    description: 'Quality structural natural timber logs, sawn timber planks, and framing joists in Silver Oak, Pine Wood, Teak, and Sal wood for permanent carpentry and heavy structural framing.',
    specs: [
      'Species: Silver Oak, Imported Radiata Pine, Sal Wood, Teak',
      'Moisture Content: Kiln-seasoned below 14% to prevent warping',
      'Chemically anti-termite and borer treated',
      'Custom cross-sectional sawing available on order'
    ],
    sizes: ['Silver Oak 3" x 2" (8ft - 10ft)', 'Silver Oak 4" x 2" (8ft - 10ft)', 'Imported Pine Planks (8ft x 4" x 1.5")', 'Sal Wood Heavy Battens 5" x 3"', 'Teak Wood Sawn Logs (Per CFT)'],
    isActive: true,
    image: '/products/prod_wire.jpg',
    measurement: 'nos',
    loadingCost: 15,
    moq: 25,
    hsn: '44071100'
  },
  {
    id: 'prod-tmb-3',
    name: 'Construction Wood Materials (Ballies, Runners & Planks)',
    category: 'furniture-timber',
    subcategory: 'Construction Wood Materials',
    description: 'Economical wooden batons, runners, wooden ballies (bamboo and eucalyptus poles), wedges, and timber planks specifically graded for centering, shuttering support, and perimeter barricades.',
    specs: [
      'Wooden Ballies: 3" to 5" diameter, 10ft to 14ft length, debarked',
      'Runners: 3"x2", 4"x2", 4"x3" lengths up to 12ft',
      'High flexural strength for repetitive formwork staging',
      'Clean cut ends for quick alignment and nail holding'
    ],
    sizes: ['Eucalyptus Ballies (10ft - 12ft)', 'Bamboo Poles (12ft - 16ft Heavy)', 'Wooden Batons 3" x 1.5" (10ft)', 'Wooden Planks 8ft x 9" x 1.5"', 'Wood Wedges & Chocks (Bundle)'],
    isActive: true,
    image: '/products/prod_wire.jpg',
    measurement: 'nos',
    loadingCost: 5,
    moq: 100,
    hsn: '44079990'
  },

  // CATEGORY 5: CEMENT ARTICLES & SECOND-HAND MATERIALS
  {
    id: 'prod-art-1',
    name: 'Cement Articles (RCC Fencing Poles, Covers & Kerbs)',
    category: 'cement-articles',
    subcategory: 'Cement Articles',
    description: 'Machine-vibrated precast Reinforced Cement Concrete (RCC) articles including boundary fencing poles, trench drain covers, circular manhole covers, kerb stones, and ventilation jalis.',
    specs: [
      'Concrete: M25 to M40 machine vibrated dense concrete',
      'Reinforcement: High tensile steel wire cage',
      'Water-cured in tanks for minimum 21 days for maximum load endurance',
      'Ready for immediate installation with zero on-site curing downtime'
    ],
    sizes: ['RCC Fencing Pole (6ft / 7ft / 8ft)', 'RCC Drain Cover 2ft x 1ft (3" Heavy)', 'RCC Manhole Cover & Frame 600mm', 'RCC Kerb Stone 450 x 300 x 150 mm', 'Cement Ventilation Jali 18" x 12"'],
    isActive: true,
    image: '/products/prod_plates.jpg',
    measurement: 'nos',
    loadingCost: 20,
    moq: 15,
    hsn: '68109990'
  },
  {
    id: 'prod-art-2',
    name: 'Second-Hand Plywood (Grade-A Reusable Shuttering)',
    category: 'cement-articles',
    subcategory: 'Second-Hand Plywood',
    description: 'Pre-inspected Grade-A second-hand shuttering plywood sheets. Surfaces are clean and edges are intact, delivering massive cost savings for slab casting, beam bottoms, and boundary barricading.',
    specs: [
      'Grading: Grade-A Inspected Reusable Sheets (minimal surface defects)',
      'Thickness: 12 mm and 18 mm (8ft x 4ft standard size)',
      'Scraped clean of old mortar and edge-oiled',
      'Saves up to 60% compared to brand new film-faced plywood'
    ],
    sizes: ['12 mm Second-Hand (8ft x 4ft) Grade-A', '12 mm Second-Hand (8ft x 4ft) Grade-B (Barricading)', '18 mm Heavy Second-Hand (8ft x 4ft)'],
    isActive: true,
    image: '/products/prod_sheets.jpg',
    measurement: 'nos',
    loadingCost: 10,
    moq: 40,
    hsn: '44123300'
  },
  {
    id: 'prod-art-3',
    name: 'Plywood Farma (Column & Beam Shuttering Materials)',
    category: 'cement-articles',
    subcategory: 'Plywood Farma (Shuttering Materials)',
    description: 'Pre-assembled wooden and plywood column farma boxes, beam side panels, and wall formwork units reinforced with MS angles and wooden ribs for fast, leak-free structural concrete casting.',
    specs: [
      'Ready-to-erect column & beam shuttering modules',
      'MS Angle perimeter stiffening with tie-rod slots',
      'True 90° right angles prevent column bulging and honeycombing',
      'Significantly speeds up floor slab and column turnaround cycles'
    ],
    sizes: ['Column Farma 9" x 9" (Height 10ft)', 'Column Farma 9" x 12" (Height 10ft)', 'Column Farma 12" x 12" (Height 10ft)', 'Beam Bottom Panel 9" x 10ft', 'Custom Column Farma (To Order)'],
    isActive: true,
    image: '/products/prod_angles.jpg',
    measurement: 'nos',
    loadingCost: 25,
    moq: 6,
    hsn: '44184000'
  }
];

function sanitizeProductPayload(product: Product): { full: any; safe: any } {
  const cleanSpecs = Array.isArray(product.specs)
    ? product.specs.filter(s => typeof s === 'string' && s.trim().length > 0)
    : [];

  const baseFields = {
    id: product.id,
    name: product.name,
    category: product.category,
    subcategory: product.subcategory || '',
    description: product.description || '',
    specs: cleanSpecs,
    image: product.image || '/products/prod_cement.jpg',
    measurement: product.measurement || 'nos',
    loadingCost: Number(product.loadingCost) || 0,
    moq: Number(product.moq) || 1,
    isActive: product.isActive !== false
  };

  return {
    full: {
      ...baseFields,
      sizes: Array.isArray(product.sizes) ? product.sizes : [],
      hsn: product.hsn || '68159910'
    },
    safe: baseFields
  };
}

function mapRowToProduct(row: any): Product {
  let hsn = row.hsn;
  let sizes: string[] = [];
  const rawSpecs: string[] = Array.isArray(row.specs) ? row.specs : [];
  const displaySpecs: string[] = [];

  for (const s of rawSpecs) {
    if (typeof s === 'string') {
      if (s.startsWith('SIZES_JSON:')) {
        try {
          const parsed = JSON.parse(s.replace('SIZES_JSON:', ''));
          if (Array.isArray(parsed) && sizes.length === 0) {
            sizes = parsed.map(x => String(x).trim()).filter(Boolean);
          }
        } catch {}
      } else if (s.toLowerCase().startsWith('hsn')) {
        if (!hsn) {
          hsn = s.replace(/hsn(\s*code)?\s*:\s*/i, '').trim();
        }
      } else {
        displaySpecs.push(s);
      }
    }
  }

  if (sizes.length === 0) {
    if (Array.isArray(row.sizes)) {
      sizes = row.sizes.map((s: any) => String(s).trim()).filter(Boolean);
    } else if (typeof row.sizes === 'string') {
      try {
        const parsed = JSON.parse(row.sizes);
        if (Array.isArray(parsed)) {
          sizes = parsed.map((s: any) => String(s).trim()).filter(Boolean);
        }
      } catch {
        sizes = row.sizes.split(',').map((s: string) => s.trim()).filter(Boolean);
      }
    }
  }

  return {
    id: row.id,
    name: row.name || 'Unnamed Product',
    category: row.category || 'cement-concrete',
    subcategory: row.subcategory || 'General Supply',
    description: row.description || '',
    specs: displaySpecs,
    sizes: sizes,
    image: row.image || '/products/prod_cement.jpg',
    measurement: row.measurement || 'nos',
    loadingCost: Number(row.loadingCost) || 0,
    moq: Number(row.moq) || 1,
    isActive: row.isActive !== false,
    hsn: hsn || '68159910'
  };
}

const LOCAL_PRODUCTS_KEY = 'nirma_traders_products';
const LOCAL_DELETED_PRODUCTS_KEY = 'nirma_traders_deleted_products';
const LOCAL_PRODUCTS_INIT_KEY = 'nirma_traders_products_initialized';
const LOCAL_CATEGORIES_KEY = 'nirma_traders_categories';
const LOCAL_DELETED_CATEGORIES_KEY = 'nirma_traders_deleted_categories';

export const LEGACY_UNWANTED_PRODUCT_IDS = [
  'prod-1', 'prod-2', 'prod-3', 'prod-4', 'prod-5',
  'prod-6', 'prod-7', 'prod-8', 'prod-9', 'prod-10'
];

/**
 * Returns all product IDs that have been permanently deleted or retired.
 */
export function getDeletedProductIds(): string[] {
  const deletedSet = new Set<string>(LEGACY_UNWANTED_PRODUCT_IDS);
  try {
    const raw = localStorage.getItem(LOCAL_DELETED_PRODUCTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        parsed.forEach(id => {
          if (typeof id === 'string') deletedSet.add(id);
        });
      }
    }
  } catch {}
  return Array.from(deletedSet);
}

/**
 * Fetch products from Supabase and synchronize with localStorage cache.
 * Excludes any products that have been deleted permanently by the administrator.
 */
export async function getProducts(): Promise<Product[]> {
  const deletedList = getDeletedProductIds();

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('id', { ascending: true });

    if (!error && Array.isArray(data)) {
      // Filter out any permanently deleted products and legacy items
      const activeData = data
        .map(mapRowToProduct)
        .filter(p => !deletedList.includes(p.id))
        .sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));

      localStorage.setItem(LOCAL_PRODUCTS_KEY, JSON.stringify(activeData));
      localStorage.setItem(LOCAL_PRODUCTS_INIT_KEY, 'true');
      return activeData;
    } else if (error) {
      console.warn('Supabase fetch products error, using local fallback:', error.message);
    }
  } catch (err) {
    console.warn('Network offline or Supabase unreachable, loading cached products:', err);
  }

  // Local storage fallback
  try {
    const cached = localStorage.getItem(LOCAL_PRODUCTS_KEY);
    if (cached !== null) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed)) {
        return parsed
          .filter(p => !deletedList.includes(p.id))
          .sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));
      }
    }
  } catch {
    // Ignore JSON error
  }

  // If already initialized once, do not auto-re-seed with defaults if user emptied/deleted products!
  const hasInitialized = localStorage.getItem(LOCAL_PRODUCTS_INIT_KEY);
  if (hasInitialized) {
    return [];
  }

  // First-time local fallback only
  const safeDefaults = INITIAL_PRODUCTS.filter(p => !deletedList.includes(p.id));
  localStorage.setItem(LOCAL_PRODUCTS_INIT_KEY, 'true');
  localStorage.setItem(LOCAL_PRODUCTS_KEY, JSON.stringify(safeDefaults));
  return safeDefaults;
}

/**
 * Fetch categories from Supabase and synchronize with localStorage cache.
 * Excludes any categories that have been deleted permanently by the administrator.
 */
export async function getCategories(): Promise<Category[]> {
  let deletedList: string[] = [];
  try {
    const deletedRaw = localStorage.getItem(LOCAL_DELETED_CATEGORIES_KEY);
    if (deletedRaw) deletedList = JSON.parse(deletedRaw);
  } catch {}

  try {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('id', { ascending: true });

    if (!error && Array.isArray(data)) {
      // Filter out permanently deleted categories
      const activeData = data.filter(c => !deletedList.includes(c.id) && !deletedList.includes(c.slug));
      localStorage.setItem(LOCAL_CATEGORIES_KEY, JSON.stringify(activeData));
      return activeData;
    } else if (error) {
      console.warn('Supabase fetch categories error, using fallback:', error.message);
    }
  } catch (err) {
    console.warn('Network offline or Supabase unreachable, loading cached categories:', err);
  }

  try {
    const cached = localStorage.getItem(LOCAL_CATEGORIES_KEY);
    if (cached !== null) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed)) {
        return parsed.filter(c => !deletedList.includes(c.id) && !deletedList.includes(c.slug));
      }
    }
  } catch {}

  const safeDefaults = DEFAULT_CATEGORIES.filter(c => !deletedList.includes(c.id) && !deletedList.includes(c.slug));
  localStorage.setItem(LOCAL_CATEGORIES_KEY, JSON.stringify(safeDefaults));
  return safeDefaults;
}

/**
 * Save or update a product in both Supabase and localStorage.
 */
export async function saveProduct(product: Product, isNew: boolean): Promise<Product[]> {
  const { full: fullPayload, safe: safePayload } = sanitizeProductPayload(product);

  try {
    if (isNew) {
      const { error } = await supabase.from('products').insert([fullPayload]);
      if (error) {
        console.warn('Full insert failed, falling back to safe payload:', error.message);
        const { error: safeErr } = await supabase.from('products').insert([safePayload]);
        if (safeErr) console.error('Safe insert also failed:', safeErr);
      }
    } else {
      const { error } = await supabase
        .from('products')
        .update(fullPayload)
        .eq('id', product.id);

      if (error) {
        console.warn('Full update failed, falling back to safe payload:', error.message);
        const { error: safeErr } = await supabase
          .from('products')
          .update(safePayload)
          .eq('id', product.id);
        if (safeErr) console.error('Safe update also failed:', safeErr);
      }
    }
  } catch (err) {
    console.error('Supabase save product exception:', err);
  }

  // Remove from deleted products blacklist if explicitly re-added or saved
  try {
    const deletedRaw = localStorage.getItem(LOCAL_DELETED_PRODUCTS_KEY);
    if (deletedRaw) {
      const deletedList: string[] = JSON.parse(deletedRaw);
      const filtered = deletedList.filter(d => d !== product.id);
      localStorage.setItem(LOCAL_DELETED_PRODUCTS_KEY, JSON.stringify(filtered));
    }
  } catch {}

  // Update local storage
  let currentList: Product[] = [];
  try {
    const cached = localStorage.getItem(LOCAL_PRODUCTS_KEY);
    if (cached) currentList = JSON.parse(cached);
  } catch {}

  let updatedList: Product[];
  if (isNew) {
    updatedList = [...currentList.filter(p => p.id !== product.id), product];
  } else {
    updatedList = currentList.map(p => (p.id === product.id ? product : p));
  }

  localStorage.setItem(LOCAL_PRODUCTS_KEY, JSON.stringify(updatedList));
  return updatedList;
}

/**
 * Toggle product active status both in Supabase and localStorage.
 */
export async function toggleProductActive(id: string, newActiveState: boolean): Promise<Product[]> {
  try {
    const { error } = await supabase
      .from('products')
      .update({ isActive: newActiveState })
      .eq('id', id);
    if (error) console.error('Supabase toggle error:', error);
  } catch (err) {
    console.error('Failed to toggle product status in Supabase:', err);
  }

  let currentList: Product[] = [];
  try {
    const cached = localStorage.getItem(LOCAL_PRODUCTS_KEY);
    if (cached) currentList = JSON.parse(cached);
  } catch {}

  const updatedList = currentList.map(p => (p.id === id ? { ...p, isActive: newActiveState } : p));
  localStorage.setItem(LOCAL_PRODUCTS_KEY, JSON.stringify(updatedList));
  return updatedList;
}

/**
 * Permanently delete a product from both Supabase cloud database and localStorage.
 * Guarantees that deleted products will never auto-fill, auto-seed, or return.
 */
export async function deleteProduct(id: string): Promise<Product[]> {
  // 1. Delete from Supabase cloud database
  try {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);
    if (error) console.error('Supabase delete product error:', error);
  } catch (err) {
    console.error('Failed to delete product in Supabase:', err);
  }

  // 2. Permanently record in deleted products blacklist
  try {
    const deletedRaw = localStorage.getItem(LOCAL_DELETED_PRODUCTS_KEY);
    const deletedList: string[] = deletedRaw ? JSON.parse(deletedRaw) : [];
    if (!deletedList.includes(id)) {
      deletedList.push(id);
    }
    for (const legId of LEGACY_UNWANTED_PRODUCT_IDS) {
      if (!deletedList.includes(legId)) deletedList.push(legId);
    }
    localStorage.setItem(LOCAL_DELETED_PRODUCTS_KEY, JSON.stringify(deletedList));
    localStorage.setItem(LOCAL_PRODUCTS_INIT_KEY, 'true');
  } catch {}

  // 3. Remove from localStorage cache
  let currentList: Product[] = [];
  try {
    const cached = localStorage.getItem(LOCAL_PRODUCTS_KEY);
    if (cached) currentList = JSON.parse(cached);
  } catch {}

  const updatedList = currentList.filter(p => p.id !== id && !LEGACY_UNWANTED_PRODUCT_IDS.includes(p.id));
  localStorage.setItem(LOCAL_PRODUCTS_KEY, JSON.stringify(updatedList));
  return updatedList;
}

/**
 * Save or update a category in both Supabase and localStorage.
 */
export async function saveCategory(category: Category, isNew: boolean): Promise<Category[]> {
  try {
    if (isNew) {
      const { error } = await supabase.from('categories').insert([category]);
      if (error) console.error('Supabase insert category error:', error);
    } else {
      const { error } = await supabase
        .from('categories')
        .update({ name: category.name, slug: category.slug })
        .eq('id', category.id);
      if (error) console.error('Supabase update category error:', error);
    }
  } catch (err) {
    console.error('Supabase save category exception:', err);
  }

  // Remove from deleted categories blacklist if re-added
  try {
    const deletedRaw = localStorage.getItem(LOCAL_DELETED_CATEGORIES_KEY);
    if (deletedRaw) {
      const deletedList: string[] = JSON.parse(deletedRaw);
      const filtered = deletedList.filter(d => d !== category.id && d !== category.slug);
      localStorage.setItem(LOCAL_DELETED_CATEGORIES_KEY, JSON.stringify(filtered));
    }
  } catch {}

  let currentList: Category[] = [];
  try {
    const cached = localStorage.getItem(LOCAL_CATEGORIES_KEY);
    if (cached) currentList = JSON.parse(cached);
  } catch {}

  let updatedList: Category[];
  if (isNew) {
    updatedList = [...currentList.filter(c => c.id !== category.id && c.slug !== category.slug), category];
  } else {
    updatedList = currentList.map(c => (c.id === category.id ? category : c));
  }

  localStorage.setItem(LOCAL_CATEGORIES_KEY, JSON.stringify(updatedList));
  return updatedList;
}

/**
 * Permanently delete a category from both Supabase cloud database and localStorage.
 * Guarantees that deleted categories will never auto-fill or return.
 */
export async function deleteCategory(id: string): Promise<Category[]> {
  // 1. Delete from Supabase by both ID and Slug
  try {
    const { error: err1 } = await supabase
      .from('categories')
      .delete()
      .eq('id', id);
    if (err1) console.error('Supabase delete category by id error:', err1);

    const { error: err2 } = await supabase
      .from('categories')
      .delete()
      .eq('slug', id);
    if (err2) console.error('Supabase delete category by slug error:', err2);
  } catch (err) {
    console.error('Failed to delete category in Supabase:', err);
  }

  // 2. Permanently record in deleted categories blacklist
  try {
    const deletedRaw = localStorage.getItem(LOCAL_DELETED_CATEGORIES_KEY);
    const deletedList: string[] = deletedRaw ? JSON.parse(deletedRaw) : [];
    if (!deletedList.includes(id)) {
      deletedList.push(id);
    }
    localStorage.setItem(LOCAL_DELETED_CATEGORIES_KEY, JSON.stringify(deletedList));
  } catch {}

  // 3. Remove from localStorage cache
  let currentList: Category[] = [];
  try {
    const cached = localStorage.getItem(LOCAL_CATEGORIES_KEY);
    if (cached) currentList = JSON.parse(cached);
  } catch {}

  const updatedList = currentList.filter(c => c.id !== id && c.slug !== id);
  localStorage.setItem(LOCAL_CATEGORIES_KEY, JSON.stringify(updatedList));
  return updatedList;
}
