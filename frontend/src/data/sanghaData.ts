import type { Branch, Festival, SacredCentre } from "@/types";
import { imageAssets } from "@/constants/imageAssets";

export const VERIFIED_CENTRES: SacredCentre[] = [
  {
    id: "mayapur",
    order: "Centre I",
    name: "Sri Dham Mayapur Headquarters",
    slug: "mayapur",
    location: "Nadia, West Bengal",
    description:
      "The world headquarters of International Gaudiya Sangha, situated in the sacred land of Sri Chaitanya Mahaprabhu's advent.",
    address: "Sri Chaitanya Math Road, Sri Dham Mayapur, Nadia, West Bengal 741313",
    phone: "+91 3472 245 218",
    timings: "Pending official verification",
    imageKey: "mayapur",
    isActive: true,
    isVerified: true,
  },
  {
    id: "vrindavan",
    order: "Centre II",
    name: "Sri Vrindavan Dham",
    slug: "vrindavan",
    location: "Vrindavan, Mathura, Uttar Pradesh",
    description:
      "Located along Parikrama Marg near Keshi Ghat, welcoming pilgrims to the sacred land of Sri Radha and Krishna.",
    address: "Parikrama Marg, Near Keshi Ghat, Vrindavan, Mathura, Uttar Pradesh 281121",
    phone: null,
    timings: "Pending official verification",
    imageKey: "vrindavan",
    isActive: true,
    isVerified: true,
  },
  {
    id: "bankura",
    order: "Centre III",
    name: "Bankura Temple Center",
    slug: "bankura",
    location: "Bankura, West Bengal",
    description:
      "A regional sanctuary on Nutanchati Mandir Lane fostering daily worship, kirtan, and community Prasadam distribution.",
    address: "Nutanchati Mandir Lane, Bankura, West Bengal 722101",
    phone: null,
    timings: "Pending official verification",
    imageKey: "bankura",
    isActive: true,
    isVerified: true,
  },
  {
    id: "centre-4",
    order: "Centre IV",
    name: "Primary Holy Centre IV — Pending Verification",
    slug: "centre-4-pending",
    location: "Pending Official Confirmation",
    description:
      "Designated slot in the Sangha's six primary holy centres. Official name, location, and photography will be published upon verification.",
    address: "Pending official verification",
    phone: null,
    timings: null,
    imageKey: "centreFour",
    isActive: false,
    isVerified: false,
  },
  {
    id: "centre-5",
    order: "Centre V",
    name: "Primary Holy Centre V — Pending Verification",
    slug: "centre-5-pending",
    location: "Pending Official Confirmation",
    description:
      "Designated slot in the Sangha's six primary holy centres. Official name, location, and photography will be published upon verification.",
    address: "Pending official verification",
    phone: null,
    timings: null,
    imageKey: "centreFive",
    isActive: false,
    isVerified: false,
  },
  {
    id: "centre-6",
    order: "Centre VI",
    name: "Primary Holy Centre VI — Pending Verification",
    slug: "centre-6-pending",
    location: "Pending Official Confirmation",
    description:
      "Designated slot in the Sangha's six primary holy centres. Official name, location, and photography will be published upon verification.",
    address: "Pending official verification",
    phone: null,
    timings: null,
    imageKey: "centreSix",
    isActive: false,
    isVerified: false,
  },
];

export const VERIFIED_BRANCHES: Branch[] = [
  {
    id: "mayapur",
    number: 1,
    name: "Sri Dham Mayapur Headquarters",
    slug: "mayapur",
    region: "East India",
    city: "Sri Dham Mayapur",
    state: "West Bengal",
    address: "Sri Chaitanya Math Road, Sri Dham Mayapur, Nadia, West Bengal 741313",
    phone: "+91 3472 245 218",
    email: "info@gaudiyasangha.org",
    timings: "Pending official verification",
    description: "World headquarters of International Gaudiya Sangha.",
    isActive: true,
    isVerified: true,
  },
  {
    id: "vrindavan",
    number: 2,
    name: "Sri Vrindavan Dham",
    slug: "vrindavan",
    region: "North India",
    city: "Vrindavan",
    state: "Uttar Pradesh",
    address: "Parikrama Marg, Near Keshi Ghat, Vrindavan, Mathura, Uttar Pradesh 281121",
    phone: null,
    email: "info@gaudiyasangha.org",
    timings: "Pending official verification",
    description: "Pilgrimage and devotional sanctuary near Keshi Ghat.",
    isActive: true,
    isVerified: true,
  },
  {
    id: "bankura",
    number: 3,
    name: "Bankura Temple Center",
    slug: "bankura",
    region: "East India",
    city: "Bankura",
    state: "West Bengal",
    address: "Nutanchati Mandir Lane, Bankura, West Bengal 722101",
    phone: null,
    email: "info@gaudiyasangha.org",
    timings: "Pending official verification",
    description: "Regional sanctuary serving devotees in Bankura.",
    isActive: true,
    isVerified: true,
  },
  ...Array.from({ length: 19 }, (_, idx): Branch => {
    const num = idx + 4;
    return {
      id: `branch-pending-${num}`,
      number: num,
      name: `Sacred Branch ${String(num).padStart(2, "0")} — Pending Verification`,
      slug: `branch-${num}-pending`,
      region: "Pending Verification",
      city: "Pending",
      state: "Pending Official Confirmation",
      address: "Unpublished placeholder awaiting official Sangha verification.",
      phone: null,
      email: null,
      timings: null,
      description:
        "Slot reserved for one of the 22 advertised Sangha branches without fabricating unverified records.",
      isActive: false,
      isVerified: false,
    };
  }),
];

export const VERIFIED_FESTIVALS: Festival[] = [
  {
    id: "janmashtami",
    name: "Janmashtami",
    slug: "janmashtami",
    subtitle: "Appearance of Lord Sri Krishna",
    description:
      "Observed with fasting, Harinam Sankirtan, scriptural readings, Abhishek, and Midnight Arati.",
    eventDate: "Lunar calendar date · Schedule pending verification",
    imageKey: "janmashtami",
    isPublished: true,
  },
  {
    id: "gaura-purnima",
    name: "Gaura Purnima",
    slug: "gaura-purnima",
    subtitle: "Appearance of Sri Chaitanya Mahaprabhu",
    description:
      "Celebrated in Sri Dham Mayapur and regional sanctuaries with congregational chanting and Prasadam.",
    eventDate: "Phalguna Purnima · Schedule pending verification",
    imageKey: "gauraPurnima",
    isPublished: true,
  },
  {
    id: "kartik",
    name: "Kartik",
    slug: "kartik",
    subtitle: "Sacred Month of Damodara",
    description:
      "A month of evening lamp offerings, devotional recitation, and contemplative pilgrimage.",
    eventDate: "Annual autumn observance · Schedule pending verification",
    imageKey: "kartik",
    isPublished: true,
  },
];

export const SIX_GOSWAMIS_DATA = [
  {
    id: "rupa-goswami",
    name: "Sri Rupa Goswami",
    honorific: "Bhakti-rasacharya",
    imageKey: imageAssets.goswamis.rupaGoswami,
    summary:
      "Historical Gaudiya Vaishnava preceptor in Vrindavan who codified the theology of devotional aesthetics (bhakti-rasa). Full Sangha archival notes pending.",
  },
  {
    id: "sanatana-goswami",
    name: "Sri Sanatana Goswami",
    honorific: "Elder Preceptor of Vrindavan",
    imageKey: imageAssets.goswamis.sanatanGoswami,
    summary:
      "Elder brother of Sri Rupa Goswami and author of Brihad-bhagavatamrita, foundational to Gaudiya ethics and temple practice.",
  },
  {
    id: "jiva-goswami",
    name: "Sri Jiva Goswami",
    honorific: "Acharya of Acintya-bhedabheda",
    imageKey: imageAssets.goswamis.jivaGoswami,
    summary:
      "Philosophical systematiser of Gaudiya Vedanta and author of the Shat-sandarbha.",
  },
  {
    id: "raghunatha-dasa-goswami",
    name: "Sri Raghunatha Dasa Goswami",
    honorific: "Prayojana-acharya",
    imageKey: imageAssets.goswamis.raghunathDas,
    summary:
      "Exemplar of renunciation and prayerful absorption at Radha-kunda in Vrindavan.",
  },
  {
    id: "raghunatha-bhatta-goswami",
    name: "Sri Raghunatha Bhatta Goswami",
    honorific: "Exponent of Srimad Bhagavatam",
    imageKey: imageAssets.goswamis.raghunathBhatta,
    summary:
      "Renowned reciter of Srimad Bhagavatam in Vrindavan blessed by Sri Chaitanya Mahaprabhu.",
  },
  {
    id: "gopala-bhatta-goswami",
    name: "Sri Gopala Bhatta Goswami",
    honorific: "Acharya of Deity Worship",
    imageKey: imageAssets.goswamis.gopalaBhatta,
    summary:
      "Compiler of Hari-bhakti-vilasa and servant of Sri Radha-Ramanadeva in Vrindavan.",
  },
];

export const SEVA_CATEGORIES = [
  {
    id: "nitya-seva",
    title: "Nitya Seva",
    subtitle: "Daily Deity Worship",
    description:
      "Support daily offerings, lamps, flowers, and uninterrupted temple worship.",
  },
  {
    id: "anna-daan",
    title: "Anna Daan",
    subtitle: "Prasadam Distribution",
    description:
      "Provide sanctified vegetarian meals for visiting pilgrims and local communities.",
  },
  {
    id: "temple-preservation",
    title: "Temple Construction & Restoration",
    subtitle: "Sacred Architecture",
    description:
      "Assist in the upkeep and thoughtful preservation of Sangha sanctuaries.",
  },
  {
    id: "corpus-fund",
    title: "General Corpus Fund",
    subtitle: "Long-Term Stewardship",
    description:
      "Sustain the educational, cultural, and charitable work of the Sangha.",
  },
];
