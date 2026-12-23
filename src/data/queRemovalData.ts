import heroLondonImg from '../assets/images/hero_london_removals_1798022378767.jpg';
import heroHouseImg from '../assets/images/hero_house_move_1798022380569.jpg';
import heroOfficeImg from '../assets/images/hero_office_relocation_1798022381263.jpg';
import packingImg from '../assets/images/service_packing_1798022381578.jpg';
import assemblyImg from '../assets/images/service_furniture_assembly_1798022381181.jpg';
import pianoImg from '../assets/images/service_piano_specialist_1798022383412.jpg';

export const COMPANY_INFO = {
  name: 'Que Removal Ltd',
  brandMark: 'Que Removal',
  established: '2015',
  companyNumber: '12263472',
  websiteUrl: 'https://www.queremoval.com/',
  facebookPhotosUrl: 'https://www.facebook.com/queremoval/photos',
  address: 'Catherall Road, London, N5 2LD, United Kingdom',
  shortAddress: 'Catherall Road, London N5 2LD',
  phones: [
    { display: '020 8123 7369', href: 'tel:02081237369' },
    { display: '020 3103 6927', href: 'tel:02031036927' },
  ],
  emails: [
    { display: 'info@queremoval.com', href: 'mailto:info@queremoval.com' },
    { display: 'queremoval@gmail.com', href: 'mailto:queremoval@gmail.com' },
  ],
  hours: 'Monday – Sunday, 8:00 AM – 10:00 PM',
  insurance: {
    goodsInTransit: '£50,000',
    publicLiability: '£1,000,000',
    liabilityNote: 'Valid up to 24 hours after your move',
  },
  accreditations: [
    {
      name: 'National Guild of Removers & Storers',
      short: 'NGRS Member',
      detail: 'Recognised trade guild member upholding professional moving standards.',
    },
    {
      name: 'Removals Industry Ombudsman Scheme',
      short: 'RIOS Participant',
      detail: 'Independent dispute resolution framework supporting customer confidence.',
    },
  ],
};

export const IMAGES = {
  heroLondon: heroLondonImg,
  heroHouse: heroHouseImg,
  heroOffice: heroOfficeImg,
  packing: packingImg,
  assembly: assemblyImg,
  piano: pianoImg,
} as const;

export interface HeroSlide {
  id: string;
  indexLabel: string;
  kicker: string;
  headline: string;
  description: string;
  ctaLabel: string;
  ctaService: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'house-removals',
    indexLabel: '01',
    kicker: 'Established 2015 · Islington, London N5',
    headline: 'Careful house & office removals across London',
    description:
      'A family-run team of trained removal specialists covering North, East, and Greater London with £50,000 goods in transit cover and seven-day availability.',
    ctaLabel: 'Request a Moving Quote',
    ctaService: 'House & Flat Removals',
    image: IMAGES.heroLondon,
    imageAlt: 'White Luton removal van with tail lift parked outside Victorian terraced houses in North London as movers carry a wrapped armchair',
    imagePosition: 'object-center',
  },
  {
    id: 'packing-handling',
    indexLabel: '02',
    kicker: 'Full & Partial Packing · Double-Walled Materials',
    headline: 'Organised packing that protects every room',
    description:
      'From quilted transit blankets and wardrobe hanging boxes to room-by-room labelling and fragile wrapping, every item is prepared calmly before loading.',
    ctaLabel: 'Book Packing Support',
    ctaService: 'Packing & Unpacking Services',
    image: IMAGES.heroHouse,
    imageAlt: 'Bright London townhouse living room with neatly stacked labelled moving boxes, wardrobe boxes, and sofa wrapped in navy transit blankets',
    imagePosition: 'object-center',
  },
  {
    id: 'office-relocations',
    indexLabel: '03',
    kicker: 'Commercial Moves · Weekend & After-Hours Slots',
    headline: 'Planned office moves with minimal downtime',
    description:
      'Evening and weekend commercial transitions across London using protective crates, structured floor labelling, and coordinated unloading.',
    ctaLabel: 'Plan an Office Move',
    ctaService: 'Office & Commercial Relocations',
    image: IMAGES.heroOffice,
    imageAlt: 'Uniformed removal crew moving stacked protective plastic crates through a modern London office at twilight',
    imagePosition: 'object-center',
  },
  {
    id: 'piano-specialist',
    indexLabel: '04',
    kicker: 'Specialist Transport · Padded Strapping & Dollies',
    headline: 'Precision handling for pianos & bulky items',
    description:
      'Trained two-person crews equipped with heavy-duty blankets, woven safety straps, and floor protection for upright pianos, antiques, and oversized furniture.',
    ctaLabel: 'Get a Specialist Quote',
    ctaService: 'Piano & Specialist Transport',
    image: IMAGES.piano,
    imageAlt: 'Two trained removal specialists carrying a walnut upright piano secured with quilted navy blankets and straps across a London hallway',
    imagePosition: 'object-center',
  },
];

export type ServiceCategory = 'all' | 'residential' | 'commercial' | 'specialist';

export interface RemovalService {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  featured?: boolean;
}

export const REMOVAL_SERVICES: RemovalService[] = [
  {
    id: 'house-removals',
    number: '01',
    title: 'House & Flat Removals',
    category: 'residential',
    categoryLabel: 'Residential',
    summary:
      'Complete domestic moves for studio flats, apartments, and family homes across London and surrounding UK regions—planned around stairs, lifts, and street access.',
    highlights: ['Flats, townhouses & family homes', 'Quilted furniture blankets included', 'Written quote confirmation recommended'],
    image: IMAGES.heroLondon,
    imageAlt: 'Movers carrying wrapped furniture into a Victorian terraced home in North London',
    imagePosition: 'object-center',
    featured: true,
  },
  {
    id: 'office-relocations',
    number: '02',
    title: 'Office & Commercial Relocations',
    category: 'commercial',
    categoryLabel: 'Commercial',
    summary:
      'Structured business moves including weekend and out-of-hours transitions designed to keep teams running with minimal disruption.',
    highlights: ['Weekend & evening schedules', 'Crate & workstation handling', 'Clear floor-by-floor placement'],
    image: IMAGES.heroOffice,
    imageAlt: 'Commercial relocation team wheeling stacked office crates past desks overlooking London',
    imagePosition: 'object-center',
  },
  {
    id: 'packing-services',
    number: '03',
    title: 'Packing & Unpacking Services',
    category: 'residential',
    categoryLabel: 'Residential',
    summary:
      'Full or partial packing options with careful wrapping for fragile glassware, ceramics, electronics, and clothing alongside sturdy boxes and materials.',
    highlights: ['Fragile wrapping & cushioning', 'Boxes, tape & wardrobe cartons', 'Optional room-by-room unpacking'],
    image: IMAGES.packing,
    imageAlt: 'Hands carefully wrapping crystal wine glass in protective paper beside a labelled fragile box',
    imagePosition: 'object-[18%_center]',
  },
  {
    id: 'furniture-assembly',
    number: '04',
    title: 'Furniture Assembly & Disassembly',
    category: 'specialist',
    categoryLabel: 'Specialist',
    summary:
      'Safe dismantling and reassembly of bulky beds, wardrobes, and dining tables so awkward hallways and tight staircases stay protected.',
    highlights: ['Bed frames & large wardrobes', 'Dining tables & flat-pack units', 'Protective floor runners during setup'],
    image: IMAGES.assembly,
    imageAlt: 'Removal specialist assembling a solid oak bed frame on protective canvas floor sheets in a sunlit London bedroom',
    imagePosition: 'object-center',
    featured: true,
  },
  {
    id: 'piano-specialist',
    number: '05',
    title: 'Piano & Specialist Transport',
    category: 'specialist',
    categoryLabel: 'Specialist',
    summary:
      'Dedicated transport for upright pianos, oversized sofas, and fragile statement items using padded strapping, webbing, and careful team lifting.',
    highlights: ['Heavy-duty padded blankets', 'Multi-point securing straps', 'Two-person & larger crews available'],
    image: IMAGES.piano,
    imageAlt: 'Two movers carrying a blanket-wrapped upright piano across a herringbone wood floor',
    imagePosition: 'object-center',
  },
  {
    id: 'man-and-van',
    number: '06',
    title: 'Man & Van Hire',
    category: 'commercial',
    categoryLabel: 'Flexible Local',
    summary:
      'Flexible local hire for single items, student moves, courier drops, and short-notice or last-minute relocations across London.',
    highlights: ['Single-item & flat-share moves', 'Short-notice availability when open', '7 days a week, 8 AM – 10 PM'],
  },
  {
    id: 'storage-logistics',
    number: '07',
    title: 'Storage & Logistics Support',
    category: 'commercial',
    categoryLabel: 'Logistics',
    summary:
      'Coordinated loading, transport, and unloading to and from London storage facilities when move-in and move-out dates do not line up.',
    highlights: ['Door-to-unit scheduled transfers', 'Protected long-stay stacking', 'Multi-stop collection routing'],
  },
];

export interface GalleryPhoto {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Islington Terraced House Move',
    category: 'House Removals · North London',
    caption: 'Tail-lift Luton van staged outside Victorian terraces with blanket-wrapped armchair loading.',
    image: IMAGES.heroLondon,
    imageAlt: 'White Luton removal van with tail lift outside Victorian terraces in Islington',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-2',
    title: 'Room-by-Room Packing Prep',
    category: 'Packing · Residential',
    caption: 'Double-walled labelled boxes, hanging wardrobe cartons, and quilted navy transit covers.',
    image: IMAGES.heroHouse,
    imageAlt: 'Bright London living room prepared for move with labelled boxes and wrapped sofa',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-3',
    title: 'After-Hours Office Relocation',
    category: 'Commercial · Central London',
    caption: 'Evening crate transition minimizing weekday downtime for a London studio workspace.',
    image: IMAGES.heroOffice,
    imageAlt: 'Uniformed team wheeling office crates through a glass-walled London office',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-4',
    title: 'Fragile Glassware Wrapping',
    category: 'Packing Materials · Kitchen & Dining',
    caption: 'Individual protective wrapping and reinforced box sealing for delicate crockery and glass.',
    image: IMAGES.packing,
    imageAlt: 'Wrapping delicate glassware in protective paper next to fragile moving box',
    imagePosition: 'object-[18%_center]',
  },
  {
    id: 'gal-5',
    title: 'Bed Frame Reassembly',
    category: 'Assembly · Bedroom Setup',
    caption: 'Solid oak frame rebuilt over padded canvas sheets with all hardware carefully tracked.',
    image: IMAGES.assembly,
    imageAlt: 'Technician assembling oak bed frame over protective sheet in London bedroom',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-6',
    title: 'Upright Piano Relocation',
    category: 'Specialist Transport · Heavy Items',
    caption: 'Walnut upright piano braced with quilted blankets and woven straps across parquet flooring.',
    image: IMAGES.piano,
    imageAlt: 'Two specialists transporting a wrapped upright piano across a London hallway',
    imagePosition: 'object-center',
  },
];

export interface CoverageArea {
  id: string;
  name: string;
  postcodePrefix: string;
  role: string;
  details: string;
  accessNotes: string[];
}

export const COVERAGE_AREAS: CoverageArea[] = [
  {
    id: 'islington',
    name: 'Islington',
    postcodePrefix: 'N1 / N5 / N7',
    role: 'Home Base (Catherall Road HQ)',
    details: 'Our operational base in N5 2LD allows fast morning dispatch across Highbury, Angel, Canonbury, and Holloway.',
    accessNotes: ['Controlled parking zone (CPZ) bay planning', 'Georgian & Victorian townhouse staircases', 'Same-day local checks when available'],
  },
  {
    id: 'camden',
    name: 'Camden',
    postcodePrefix: 'NW1 / NW3 / NW5',
    role: 'Core North-West London Zone',
    details: 'Regular domestic and creative-office moves across Camden Town, Kentish Town, Chalk Farm, and surrounding streets.',
    accessNotes: ['Narrow residential street positioning', 'Apartment block & concierge lift slots', 'Weekend commercial access coordination'],
  },
  {
    id: 'hackney',
    name: 'Hackney',
    postcodePrefix: 'E5 / E8 / E9',
    role: 'Core East London Zone',
    details: 'Frequent flat removals, warehouse conversions, and studio moves serving Hackney Central, London Fields, and Clapton.',
    accessNotes: ['Low-traffic neighbourhood route planning', 'Top-floor flat & loft-conversion moves', 'Flexible van sizing for tight courts'],
  },
  {
    id: 'finsbury-park',
    name: 'Finsbury Park',
    postcodePrefix: 'N4',
    role: 'Local Priority Hub',
    details: 'Minutes from our N5 base for fast flat moves, student transitions, and family home relocations across Stroud Green and Manor House.',
    accessNotes: ['Quick turnaround for partial loads', 'Permit-aware loading on residential roads', 'Early morning departures to beat junction traffic'],
  },
  {
    id: 'highbury-holloway',
    name: 'Highbury & Holloway',
    postcodePrefix: 'N5 / N7',
    role: 'Neighbourhood Coverage',
    details: 'Close-proximity moving teams familiar with period mansion blocks, new-build developments, and match-day traffic restrictions.',
    accessNotes: ['Emirates Stadium event-day route planning', 'Heavy sofa & bed frame disassembly', 'Dedicated door-to-door packing service'],
  },
  {
    id: 'stoke-newington-dalston',
    name: 'Stoke Newington & Dalston',
    postcodePrefix: 'N16 / E8',
    role: 'North-East London Route',
    details: 'Tailored moving schedules for Victorian flats, creative workspaces, and family homes along Church Street, Kingsland, and Shacklewell.',
    accessNotes: ['Red-route timing & loading windows', 'Careful stairwell protection in older homes', 'Storage unit shuttles nearby'],
  },
  {
    id: 'hampstead',
    name: 'Hampstead',
    postcodePrefix: 'NW3',
    role: 'North-West Specialist Zone',
    details: 'Full-service residential moves with dedicated packing and specialist care for upright pianos, antiques, and larger family properties.',
    accessNotes: ['Steep hill & narrow lane van positioning', 'Multi-day packing & unpacking options', 'Enhanced fragile item protection'],
  },
  {
    id: 'greater-london',
    name: 'Greater London & Surrounding UK',
    postcodePrefix: 'M25 & UK',
    role: 'Extended Regional Coverage',
    details: 'Beyond North and East London, our crews handle longer UK relocations connecting London with surrounding towns and regions.',
    accessNotes: ['Advance route & arrival scheduling', '£50,000 goods in transit insurance cover', 'Clear single-load direct delivery'],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Request a Clear Written Quote',
    description:
      'Share your addresses, access details, and inventory so you receive a written estimate confirming scope, crew size, and insurance coverage upfront.',
  },
  {
    step: '02',
    title: 'Careful Packing & Loading',
    description:
      'Our team arrives within your scheduled window, blankets every major piece of furniture, protects doorways and floors, and loads systematically.',
  },
  {
    step: '03',
    title: 'Delivery & Reassembly',
    description:
      'Items are placed room by room at your new home or office, beds and bulky frames are reassembled, and final checks are completed with you.',
  },
];

export const MOVING_TIPS = [
  {
    number: '01',
    title: 'Book 1–2 weeks in advance',
    description: 'Reserving your preferred slot early helps guarantee van size and crew availability, especially on Fridays and weekends.',
  },
  {
    number: '02',
    title: 'Declutter before you pack',
    description: 'Sorting out unwanted items ahead of moving day reduces box counts, speeds up loading, and saves space in your new property.',
  },
  {
    number: '03',
    title: 'Label every box by room',
    description: 'Mark both the destination room and fragile warnings on two sides of each carton so unloading flows directly to the right space.',
  },
  {
    number: '04',
    title: 'Notify utility providers early',
    description: 'Take final meter readings and update council tax, broadband, water, and energy accounts prior to handing over your keys.',
  },
];

export const REVIEW_PLATFORMS = [
  {
    platform: 'REVIEWS.io',
    rating: '4.3',
    scale: '/ 5',
    summary:
      'Satisfied local customers regularly praise the efficient booking process and polite, organised, careful moving teams.',
    note: 'We encourage every customer to review independent feedback and request a clear written quote detailing hours and insurance terms.',
    url: 'https://www.reviews.io/company-reviews/store/queremoval.com',
  },
  {
    platform: 'Trustpilot',
    rating: '3.0',
    scale: '/ 5',
    summary:
      'Mixed snapshot across a smaller pool of independent ratings highlighting both smooth local moves and the value of clear upfront scheduling.',
    note: 'Always confirm parking, access stairs, and any overtime terms in writing before moving day for complete clarity.',
    url: 'https://www.trustpilot.com/review/queremoval.com',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What insurance cover is included with Que Removal moves?',
    answer:
      'Moves are covered by up to £50,000 in Goods in Transit insurance and up to £1,000,000 in Public Liability insurance (valid up to 24 hours after the move). Ask for full policy terms with your written quote.',
  },
  {
    question: 'How far in advance should I book my move?',
    answer:
      'We recommend booking at least 1–2 weeks in advance to secure your ideal date and time. Short-notice and last-minute relocations are accommodated whenever our schedule allows.',
  },
  {
    question: 'Which areas of London do you cover?',
    answer:
      'Based on Catherall Road in Islington (N5 2LD), we cover North and East London—including Camden, Hackney, Finsbury Park, Highbury, Holloway, Stoke Newington, Dalston, and Hampstead—plus Greater London and surrounding UK regions.',
  },
  {
    question: 'What are your operating hours?',
    answer:
      'Que Removal Ltd operates seven days a week, Monday to Sunday, from 8:00 AM to 10:00 PM. Weekend and out-of-hours commercial office moves can be arranged by request.',
  },
  {
    question: 'Do you disassemble and reassemble beds and wardrobes?',
    answer:
      'Yes. Our crews provide furniture disassembly and reassembly for bulky items such as bed frames, wardrobes, and dining tables. Let us know which pieces require tools when requesting your quote.',
  },
  {
    question: 'How do you recommend preparing for an accurate quote?',
    answer:
      'Share both postcodes, floor levels, lift availability, parking restrictions (CPZ or red routes), approximate box counts, and any specialist items like upright pianos. Requesting a binding written quote helps avoid surprises on moving day.',
  },
];
