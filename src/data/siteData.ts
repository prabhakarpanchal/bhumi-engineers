import type { QuoteRequestInput } from '@/lib/security';

export interface NavItem {
  id: string;
  label: string;
  to: string;
}

export interface TrustMetric {
  label: string;
  sublabel: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  rateLabel: string;
  description: string;
  image: string;
  imageAlt: string;
  specs: string[];
  category: QuoteRequestInput['service'];
}

export interface CapabilitySpec {
  id: string;
  title: string;
  value: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Industrial' | 'Architectural' | 'Enclosures' | 'Precision Parts';
  material: string;
  location: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export const BRAND = {
  name: 'BHUMI ENGINEERS',
  tagline: 'Precision Sheet Metal & CNC Laser Cutting',
  establishedBadge: 'ESTD. 2009 • 15+ YEARS OF EXPERIENCE',
  eyebrow: 'FARIDABAD, HARYANA • ESTD. 2009',
  heroHeadline: 'Precision Fiber Laser Cutting & Sheet Metal Fabrication',
  heroSubheadline:
    'Custom CNC cutting, bending, and decorative panels in MS, Aluminum, Brass & Copper for Delhi NCR.',
  phoneDisplay: '+91 98717 53201',
  phoneDigits: '919871753201',
  email: 'info@bhumiengineers.com',
  address: '45BP, Block K, 2, New Industrial Township, Faridabad, Haryana',
  hours: 'Mon-Sat: 9:00 AM – 6:00 PM',
  leadershipNote:
    'Established in 2009 and led by Mr. Manish Kumar Sharma, Bhumi Engineers brings over 15 years of hands-on experience serving industrial OEMs, architects, and businesses across Faridabad and Delhi NCR with high-precision CNC fiber laser cutting and sheet metal fabrication.',
  logoPath: '/images/bhumi-logo.png',
} as const;

export const OWNER = {
  name: 'Mr. Manish Kumar Sharma',
  role: 'Founder & Proprietor',
  established: 'Estd. 2009',
  experience: '15+ Years of Experience in Serving People',
  location: 'Faridabad, Haryana (Delhi NCR)',
  bio: 'With over 15 years of dedicated industry experience since founding Bhumi Engineers in 2009, Mr. Manish Kumar Sharma has built the company around honest pricing, strict engineering tolerances, and dependable on-time service for every customer—from single custom prototypes to high-volume OEM production runs.',
  quote:
    'Precision in every cut, transparency in every quote, and long-term trust with the people we serve.',
  highlights: [
    { label: 'Established', value: '2009' },
    { label: 'Experience', value: '15+ Years Serving Clients' },
    { label: 'Projects Delivered', value: '1,200+ Completed' },
    { label: 'Service Region', value: 'Faridabad & Delhi NCR' },
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'services', label: 'Services', to: '/services' },
  { id: 'capabilities', label: 'Capabilities', to: '/capabilities' },
  { id: 'projects', label: 'Projects', to: '/projects' },
  { id: 'about', label: 'About', to: '/about' },
  { id: 'contact', label: 'Contact', to: '/contact' },
];

export const TRUST_METRICS: TrustMetric[] = [
  { label: 'ESTD. 2009', sublabel: '15+ Years of Serving People' },
  { label: 'GST VERIFIED', sublabel: 'Fully Compliant Billing' },
  { label: '4.5★ RATED', sublabel: '1,200+ Projects Completed' },
  { label: 'PAN-NCR DISPATCH', sublabel: 'Fast Delivery across Delhi NCR' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ms-laser',
    title: 'MS Laser Cutting',
    category: 'MS Laser Cutting',
    rateLabel: 'From ₹50/min',
    description: 'High-speed cutting for mild steel up to 25mm thickness.',
    image: '/images/service-ms.png',
    imageAlt: 'CNC fiber laser cutting mild steel sheet with bright sparks',
    specs: ['Up to 25mm MS', 'Clean kerf edge', 'CAD/DXF nesting'],
  },
  {
    id: 'aluminum-laser',
    title: 'Aluminum Laser Cutting',
    category: 'Aluminum Laser Cutting',
    rateLabel: 'From ₹50/min',
    description: 'Burr-free precision cutting for grade-specific aluminum.',
    image: '/images/service-aluminum.png',
    imageAlt: 'Precision CNC fiber laser cutting brushed aluminum plate',
    specs: ['5052 / 6061 Grades', 'Nitrogen assist', 'Zero thermal warp'],
  },
  {
    id: 'brass-copper',
    title: 'Brass & Copper Cutting',
    category: 'Brass & Copper Cutting',
    rateLabel: 'From ₹60/min',
    description: 'Specialized cutting for non-ferrous reflective metals.',
    image: '/images/service-brass-copper.png',
    imageAlt: 'CNC fiber laser cutting polished brass and copper sheets',
    specs: ['Reflective optics', 'Busbars & plates', 'Fine slot detail'],
  },
  {
    id: 'cnc-fiber',
    title: 'CNC Fiber Laser Cutting',
    category: 'CNC Fiber Laser Cutting',
    rateLabel: 'From ₹50/sq ft',
    description: 'High precision CNC profiles and customized sheet cutting.',
    image: '/images/service-cnc-fiber.jpg',
    imageAlt: 'Industrial gantry CNC fiber laser machine bed in operation',
    specs: ['±0.05mm accuracy', '3000×1500mm bed', 'Rapid batch runs'],
  },
  {
    id: 'sheet-metal-fab',
    title: 'Sheet Metal Fabrication',
    category: 'Sheet Metal Fabrication',
    rateLabel: 'Custom Job Work',
    description: 'Bending, welding, punching, and complete structural assembly.',
    image: '/images/service-fabrication.png',
    imageAlt: 'Hydraulic CNC press brake bending heavy sheet metal plate',
    specs: ['CNC Press Brake', 'MIG / TIG Welding', 'Powder coat ready'],
  },
  {
    id: 'designer-panels',
    title: 'Designer Wall Panels',
    category: 'Designer Wall Panels',
    rateLabel: 'Architectural Metal',
    description: 'CNC laser-cut jali, facade panels, and decorative metal screens.',
    image: '/images/service-panels.jpg',
    imageAlt: 'Decorative geometric CNC laser-cut architectural metal jali panel',
    specs: ['Custom vector jali', 'MS / SS / Corten', 'Indoor & facade'],
  },
];

export const CAPABILITIES: CapabilitySpec[] = [
  {
    id: 'bed-size',
    title: 'Max Cutting Bed',
    value: '3000 × 1500 mm',
    detail: 'Large-format sheet processing for full industrial plates and architectural panels.',
  },
  {
    id: 'tolerance',
    title: 'Positioning Accuracy',
    value: '±0.05 mm',
    detail: 'Tight repeatable CNC servo tolerances inspected against your DXF/STEP drawings.',
  },
  {
    id: 'thickness',
    title: 'Material Thickness',
    value: '0.5 mm – 25 mm',
    detail: 'Covers Mild Steel, Stainless Steel, Aluminum, Brass, Copper, and Galvanized sheets.',
  },
  {
    id: 'turnaround',
    title: 'NCR Turnaround',
    value: '24 – 72 hrs',
    detail: 'Rapid job-work nesting and dedicated fleet dispatch across Faridabad, Gurugram & Noida.',
  },
];

export const MATERIAL_MATRIX = [
  { material: 'Mild Steel (MS / CRCA / HR)', range: '0.8 mm – 25 mm', assistGas: 'Oxygen / N₂', finish: 'Oxide-free / paint-ready' },
  { material: 'Stainless Steel (SS 304 / 316)', range: '0.5 mm – 16 mm', assistGas: 'High-Purity N₂', finish: 'Bright burr-free silver edge' },
  { material: 'Aluminum (5052 / 6061)', range: '0.8 mm – 12 mm', assistGas: 'High-Purity N₂', finish: 'Smooth micro-clean cut' },
  { material: 'Brass & Electrolytic Copper', range: '0.5 mm – 8 mm', assistGas: 'Nitrogen', finish: 'Anti-reflection precision' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-enclosures',
    title: 'IP-Rated Control Panel Enclosures',
    category: 'Enclosures',
    material: 'CRCA Mild Steel • 2.0mm',
    location: 'IMT Faridabad',
    summary: 'Batch fabrication of CNC laser-cut, press-bent, and welded electrical cabinet housings with louvered ventilation.',
    image: '/images/project-enclosure.jpg',
    imageAlt: 'Powder-coated industrial electrical sheet metal control enclosures',
  },
  {
    id: 'proj-jali',
    title: 'Architectural Facade & Interior Jali',
    category: 'Architectural',
    material: 'MS & Corten Steel • 3.0mm',
    location: 'Gurugram Sector 44',
    summary: 'Custom geometric laser-cut screens engineered with concealed mounting flanges for commercial lobbies.',
    image: '/images/service-panels.jpg',
    imageAlt: 'Architectural CNC laser-cut decorative metal wall screen panel',
  },
  {
    id: 'proj-automotive',
    title: 'Heavy Structural Gussets & Chassis Plates',
    category: 'Industrial',
    material: 'HR Mild Steel • 16mm–20mm',
    location: 'Ballabgarh Industrial Area',
    summary: 'High-volume thick plate profile cutting with tight bore concentricity for material-handling OEMs.',
    image: '/images/about-workshop.jpg',
    imageAlt: 'Neatly stacked precision laser-cut steel frames on workshop pallets',
  },
  {
    id: 'proj-busbars',
    title: 'Non-Ferrous Switchgear Busbars & Brackets',
    category: 'Precision Parts',
    material: 'Brass & Copper • 4.0mm',
    location: 'Okhla & Noida Phase II',
    summary: 'Reflective fiber laser slotting and punching for electrical distribution assemblies and switchgear mounts.',
    image: '/images/service-brass-copper.png',
    imageAlt: 'Laser-cut precision holes in polished brass and copper plates',
  },
];

export const ABOUT_PILLARS = [
  {
    title: 'Custom Job Work',
    detail: 'Tailored to exact CAD drawings',
  },
  {
    title: 'Quality Tested',
    detail: 'Strict engineering tolerance checks',
  },
  {
    title: 'Competitive Pricing',
    detail: 'Transparent, volume-based rates',
  },
  {
    title: 'On-Time Delivery',
    detail: 'Reliable Delhi NCR fleet dispatch',
  },
] as const;
