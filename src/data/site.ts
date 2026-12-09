import type { ImageMetadata } from 'astro';
import stairs from '../assets/work/hillside-concrete-stairs-landings.webp';
import driveway from '../assets/work/two-car-concrete-driveway.webp';
import flatwork from '../assets/work/residential-concrete-flatwork.webp';
import entry from '../assets/work/front-entry-concrete-steps-landing.webp';
import sidewalk from '../assets/photos/sidewalk-curb-gutter.webp';
import foundation from '../assets/photos/foundation-forms-rebar.webp';
import pour from '../assets/photos/commercial-concrete-pour.webp';
import asphalt from '../assets/photos/asphalt-paving.webp';
import grading from '../assets/photos/excavation-grading.webp';

export const business = {
  name: 'Galmec Engineering',
  phone: '(916) 694-7304',
  phoneHref: 'tel:+19166947304',
  phoneE164: '+1-916-694-7304',
  email: 'mannygalan.paving@icloud.com',
  city: 'Sacramento',
  region: 'CA',
  license: '1165442',
  licenseClass: 'California General Engineering Contractor – Class A',
  cslbUrl: 'https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CheckLicense.aspx',
  serviceArea: 'Sacramento and surrounding areas throughout Northern California',
  street: '9672 Gavern Lane',
  zip: '95829',
  sameAs: ['https://www.yelp.com/biz/galmec-engineering-sacramento', 'https://www.instagram.com/galmecengineering/'],
  contact2: { name: 'Miguel Galan', phone: '(916) 882-7606', phoneHref: 'tel:+19168827606', phoneE164: '+1-916-882-7606' },
};

export const photos = { stairs, driveway, flatwork, entry, sidewalk, foundation, pour, asphalt, grading };

export type Work = { img: ImageMetadata; title: string; alt: string; place?: string };
// Real Galmec job photos.
export const work: Work[] = [
  { img: stairs, title: 'Hillside stairs & landings', alt: 'Concrete stairs and landings built on a sloped lot' },
  { img: driveway, title: 'Two-car driveway', alt: 'New two-car concrete driveway with control joints' },
  { img: flatwork, title: 'Side-yard flatwork', alt: 'Freshly poured side-yard concrete walkway' },
  { img: entry, title: 'Front entry steps', alt: 'Concrete front entry steps and curved landing' },
];

export type Service = {
  slug: string;
  name: string;
  short: string;
  h1: string;
  title: string;
  description: string;
  img: ImageMetadata;
  imgAlt: string;
  real: boolean;
  intro: string[];
  includes: string[];
  faqs: [string, string][];
  primary: boolean;
};

export const services: Service[] = [
  {
    slug: 'concrete-driveways-sacramento',
    name: 'Concrete Driveways',
    short: 'New and replacement driveways: old concrete out, base rebuilt, new slab poured with clean control joints.',
    h1: 'Concrete Driveways in Sacramento',
    title: 'Concrete Driveway Contractor in Sacramento, CA',
    description: 'New and replacement concrete driveways in Sacramento and Northern California. Demo, grading, base, rebar and a clean broom finish. CA Lic. #1165442.',
    img: driveway, imgAlt: 'Two-car concrete driveway poured by Galmec Engineering', real: true, primary: true,
    intro: [
      'A driveway takes the weight of your cars every day for decades, and most of the ones that crack, sink or heave failed underneath long before the surface showed it.',
      'Galmec handles the whole job with one crew: breaking out and hauling the old driveway, excavating to depth, building and compacting a proper base, setting forms and steel, then pouring and finishing the new slab with control joints laid out where they will do their job.',
    ],
    includes: ['Removal and haul-off of the old driveway', 'Excavation and grading for drainage', 'Compacted aggregate base', 'Forms and rebar', 'Broom finish and tooled control joints', 'Approaches and walkway tie-ins'],
    faqs: [
      ['Can you replace just part of my driveway?', 'Often, yes. Damaged sections can be cut out at joints and replaced. We will tell you on the site visit whether a partial replacement makes sense or whether the base problem means the whole slab should go.'],
      ['Do you handle the city approach and sidewalk?', 'Yes. Galmec also builds sidewalks, curb and gutter, so the driveway approach and any sidewalk sections can be done as part of the same job.'],
    ],
  },
  {
    slug: 'concrete-patios-flatwork-sacramento',
    name: 'Patios & Flatwork',
    short: 'Patios, walkways, side yards and slabs, graded to drain and finished to fit the house.',
    h1: 'Concrete Patios & Flatwork in Sacramento',
    title: 'Concrete Patios, Walkways & Flatwork in Sacramento, CA',
    description: 'Concrete patios, walkways, side yards and slabs in Sacramento, graded to drain and built on a compacted base. Licensed contractor, CA Lic. #1165442.',
    img: flatwork, imgAlt: 'Residential concrete flatwork walkway poured by Galmec Engineering', real: true, primary: true,
    intro: [
      'Flatwork is everything flat around a home or building: patios, walkways, side yards, pads for sheds and equipment, and slabs.',
      'Good flatwork looks simple, and that is the point. It sits flat, sheds water away from the house, and has joints laid out so the slab can move without cracking across the middle.',
    ],
    includes: ['Patios and outdoor living slabs', 'Walkways and side yards', 'Equipment, shed and AC pads', 'Grading to drain away from structures', 'Compacted base and reinforcement', 'Broom or smooth finish'],
    faqs: [
      ['Can you tie a new patio into my existing concrete?', 'Yes. New slabs can be doweled into existing concrete where needed so the two sections stay level with each other.'],
      ['How do you keep water away from the house?', 'The subgrade is graded and the forms are set with a slope away from the structure before any concrete is poured, so water runs off instead of pooling against the foundation.'],
    ],
  },
  {
    slug: 'concrete-steps-stairs-sacramento',
    name: 'Steps, Stairs & Landings',
    short: 'Front entries, hillside stairs and landings with even risers and solid footing.',
    h1: 'Concrete Steps, Stairs & Landings in Sacramento',
    title: 'Concrete Steps & Stairs Contractor in Sacramento, CA',
    description: 'Concrete front entry steps, hillside stairs and landings in Sacramento, formed for even risers and solid footing. Licensed contractor, CA Lic. #1165442.',
    img: stairs, imgAlt: 'Hillside concrete stairs and landings built by Galmec Engineering', real: true, primary: true,
    intro: [
      'Steps are the most-used concrete at most homes, and the least forgiving. Uneven risers and slick treads are a trip hazard, and steps that settle pull away from the house.',
      'Galmec forms stairs and landings to consistent rise and run, reinforces them, and ties them into the slopes and walls around them, from a few front entry steps to long runs of stairs up a hillside lot.',
    ],
    includes: ['Front entry steps and landings', 'Hillside and garden stairs', 'Tie-ins to walls and walkways', 'Consistent risers and treads', 'Reinforcement and footings', 'Non-slip broom finish'],
    faqs: [
      ['Can you replace steps that have pulled away from the house?', 'Yes. Old steps are removed, the footing problem is corrected, and new steps are formed and poured to the right height for the door threshold.'],
      ['Do you build stairs on steep lots?', 'Yes. Hillside stairs with multiple landings are part of the work Galmec does, including the excavation and forming that sloped sites need.'],
    ],
  },
  {
    slug: 'sidewalks-curb-gutter-sacramento',
    name: 'Sidewalks, Curb & Gutter',
    short: 'New and replacement sidewalk, curb and gutter for homes, developments and cities.',
    h1: 'Sidewalks, Curb & Gutter in Sacramento',
    title: 'Sidewalk, Curb & Gutter Contractor in Sacramento, CA',
    description: 'Concrete sidewalk, curb and gutter construction and replacement for property owners, developers, general contractors and municipalities in Northern California.',
    img: sidewalk, imgAlt: 'New concrete sidewalk with curb and gutter', real: false, primary: true,
    intro: [
      'Sidewalk, curb and gutter work has to meet the line, grade and drainage the street was designed for, and it usually has to match existing concrete on both ends.',
      'As a Class A general engineering contractor, Galmec builds new curb, gutter and sidewalk for developments and public projects, and replaces damaged sections for property owners.',
    ],
    includes: ['New sidewalk and replacement sections', 'Curb and gutter', 'Driveway approaches', 'Work for property owners and HOAs', 'Subcontract work for general contractors', 'Public works projects'],
    faqs: [
      ['Do you work with general contractors and cities?', 'Yes. Galmec works with commercial clients, general contractors and municipalities as well as property owners.'],
      ['Can you replace a single damaged sidewalk panel?', 'Yes. Individual panels can be cut out and replaced to match the surrounding sidewalk.'],
    ],
  },
  {
    slug: 'concrete-foundations-sacramento',
    name: 'Foundations',
    short: 'Footings, grade beams and slab foundations, excavated, formed and reinforced to plan.',
    h1: 'Concrete Foundations in Sacramento',
    title: 'Concrete Foundation Contractor in Sacramento, CA',
    description: 'Concrete footings, grade beams and slab foundations in Sacramento and Northern California, excavated, formed and reinforced to plan. CA Lic. #1165442.',
    img: foundation, imgAlt: 'Foundation formwork with rebar and anchor bolts ready for a pour', real: false, primary: true,
    intro: [
      'Everything built on a foundation depends on it being in the right place, at the right elevation and reinforced the way the engineer drew it.',
      'Galmec excavates, forms, places steel and pours footings, grade beams and slab foundations to the plans, for builders, general contractors and owners.',
    ],
    includes: ['Footings and grade beams', 'Slab-on-grade foundations', 'Excavation and pad preparation', 'Rebar and anchor bolts to plan', 'Coordination with inspections', 'Work for builders and GCs'],
    faqs: [
      ['Do you work from engineered plans?', 'Yes. Foundations are built to the plans and specifications for the project.'],
      ['Can you do the excavation and pad too?', 'Yes. Galmec does its own excavation and grading, so the pad and the foundation are handled by the same crew.'],
    ],
  },
  {
    slug: 'commercial-concrete-sacramento',
    name: 'Commercial Concrete',
    short: 'Site concrete for commercial and public projects, built to plans and specs.',
    h1: 'Commercial Concrete Contractor in Sacramento',
    title: 'Commercial Concrete Contractor in Sacramento, CA',
    description: 'Commercial site concrete in Sacramento for owners, general contractors and public agencies: flatwork, curb, walkways, pads and repairs. CA Class A Lic. #1165442.',
    img: pour, imgAlt: 'Crew screeding a commercial concrete pour', real: false, primary: true,
    intro: [
      'Commercial concrete runs on schedules, specs and other trades. The concrete sub has to show up when the schedule says and build what the plans say.',
      'Galmec works with property owners, general contractors and public agencies on site concrete: flatwork, walkways, curb and gutter, pads and repairs.',
    ],
    includes: ['Site flatwork and walkways', 'Curb, gutter and ramps', 'Equipment and dumpster pads', 'Repairs and replacements', 'Bid work for general contractors', 'Public works'],
    faqs: [
      ['Is Galmec licensed for public works?', 'Galmec holds a California General Engineering Contractor Class A license, number 1165442. Contact us with the project details and bid requirements.'],
      ['Do you also do the asphalt and grading on commercial sites?', 'Yes. Asphalt paving and repair, grading and excavation are available from the same crew.'],
    ],
  },
  {
    slug: 'asphalt-paving-sacramento',
    name: 'Asphalt Paving & Repair',
    short: 'Parking lots, private roads, patching and utility cuts.',
    h1: 'Asphalt Paving & Repair in Sacramento',
    title: 'Asphalt Paving & Repair in Sacramento, CA',
    description: 'Asphalt paving, patching and repair for parking lots, private roads and driveways in Sacramento and Northern California. CA Class A Lic. #1165442.',
    img: asphalt, imgAlt: 'Paver and roller laying asphalt on a commercial parking lot', real: false, primary: false,
    intro: [
      'Alongside concrete, Galmec paves and repairs asphalt for parking lots, private roads and driveways.',
      'Failed areas are cut out and rebuilt from the base up rather than skim-patched, so repairs last.',
    ],
    includes: ['New asphalt paving', 'Patching and pothole repair', 'Utility cut repairs', 'Base repair under failed areas'],
    faqs: [['Do you do both concrete and asphalt on the same project?', 'Yes. Concrete curb, gutter and flatwork and the asphalt next to it can be handled by one crew.']],
  },
  {
    slug: 'grading-excavation-sacramento',
    name: 'Grading & Excavation',
    short: 'Clearing, excavation, cut and fill, compaction and fine grading.',
    h1: 'Grading & Excavation in Sacramento',
    title: 'Grading, Excavation & Site Preparation in Sacramento, CA',
    description: 'Excavation, grading and site preparation in Sacramento and Northern California for concrete, foundations and paving. CA Class A Lic. #1165442.',
    img: grading, imgAlt: 'Excavator grading a building pad with survey stakes', real: false, primary: false,
    intro: [
      'Site work is what the concrete and paving sit on. Galmec does its own excavation, grading and site preparation.',
      'That covers pads and footings for new construction as well as the prep under driveways, patios and parking lots.',
    ],
    includes: ['Excavation and trenching', 'Rough and fine grading', 'Site clearing and preparation', 'Compaction'],
    faqs: [['Do you only do grading as part of a concrete job?', 'No. Grading, excavation and site preparation are available as stand-alone work too.']],
  },
];

export const cities = [
  'Sacramento', 'Elk Grove', 'Roseville', 'Folsom', 'Rancho Cordova',
  'Citrus Heights', 'West Sacramento', 'Rocklin', 'Carmichael', 'Davis',
].map((name) => ({ name, slug: name.toLowerCase().replace(/\s+/g, '-') + '-ca' }));

export const faqs: [string, string][] = [
  ['Is Galmec Engineering licensed?', 'Yes. Galmec Engineering holds a California General Engineering Contractor Class A license, number 1165442. You can verify it on the Contractors State License Board website.'],
  ['What kind of concrete work do you do?', 'Driveways, patios and flatwork, steps and stairs, sidewalks, curb and gutter, foundations and commercial site concrete. Asphalt paving, grading and excavation are available too.'],
  ['Do you work on homes or only commercial projects?', 'Both. Galmec works with homeowners, commercial property owners, general contractors and municipalities.'],
  ['Do you do the grading and base under the concrete?', 'Yes. Excavation, grading and base preparation are done by the same crew that pours the concrete.'],
  ['What areas do you serve?', 'Sacramento and the surrounding areas throughout Northern California.'],
  ['How do I get an estimate?', 'Call (916) 694-7304, email mannygalan.paving@icloud.com, or send your project details through the estimate form.'],
];

export const process = [
  ['Call or send your project', 'Tell us what you need, where it is and roughly how big. Photos help.'],
  ['Site visit & estimate', 'We look at the site, measure, check drainage and existing concrete, and go over options.'],
  ['Demo & ground prep', 'Old concrete comes out, the ground is excavated and graded, and base is compacted.'],
  ['Forms & steel', 'Forms are set to line and grade and reinforcement is placed and checked.'],
  ['Pour & finish', 'Concrete is placed, finished and jointed, and the site is cleaned up.'],
];
