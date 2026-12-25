import type { Text } from "../i18n";
import { HOODS, type HoodId } from "./places";

export type PropertyType = "apartment" | "villa" | "studio" | "land";
export type Tag = "university" | "downtown" | "gym" | "quiet" | "school" | "work";

export type Property = {
  id: string;
  type: PropertyType;
  deal: "rent" | "sale";
  price: number;
  beds: number;
  baths: number;
  area: number;
  floor: number;
  furnished: boolean;
  hood: HoodId;
  lat: number;
  lng: number;
  owner: string;
  verified: boolean;
  plot: string;
  basin: number;
  photos: string[];
  title: Text;
  tags: Tag[];
  /** Minutes to the main business district. */
  workMin: number;
  featured?: boolean;
};

export const pricePerMetre = (p: Property) => (p.price / p.area).toFixed(2);

export type Owner = { id: string; name: Text; rating: number; reviews: number; photo?: string };

export const OWNERS: Owner[] = [
  { id: "ahmad", name: { en: "Ahmad Al-Abbadi", ar: "أحمد العبادي" }, rating: 4.8, reviews: 12, photo: "ahmad" },
  { id: "rania", name: { en: "Rania Haddadin", ar: "رانيا حدادين" }, rating: 4.9, reviews: 21 },
  { id: "yousef", name: { en: "Yousef Nimri", ar: "يوسف النمري" }, rating: 4.6, reviews: 8 },
  { id: "huda", name: { en: "Huda Majali", ar: "هدى المجالي" }, rating: 4.7, reviews: 15 },
  { id: "faris", name: { en: "Faris Zoubi", ar: "فارس الزعبي" }, rating: 4.3, reviews: 5 },
];

export type PersonId = "lina" | "samer" | "daniel" | "emma" | "ahmad";
export type Situation = { origin: "local" | "foreign"; student: boolean; employee: boolean; tourist: boolean; married: boolean };
export type Person = { id: PersonId; name: Text; about: Text; role: "seeker" | "owner"; photo?: string; situation: Situation };

const situation = (origin: Situation["origin"], rest: Partial<Situation> = {}): Situation => ({
  origin,
  student: false,
  employee: false,
  tourist: false,
  married: false,
  ...rest,
});

export const PEOPLE: Person[] = [
  { id: "lina", role: "seeker", photo: "lina", name: { en: "Lina", ar: "لينا" }, about: { en: "Local, employed, single", ar: "مقيمة، موظفة، عزباء" }, situation: situation("local", { employee: true }) },
  { id: "samer", role: "seeker", name: { en: "Samer", ar: "سامر" }, about: { en: "Local family, employed", ar: "عائلة مقيمة، موظف" }, situation: situation("local", { employee: true, married: true }) },
  { id: "daniel", role: "seeker", photo: "omar", name: { en: "Daniel", ar: "دانيال" }, about: { en: "Foreign student", ar: "طالب أجنبي" }, situation: situation("foreign", { student: true }) },
  { id: "emma", role: "seeker", name: { en: "Emma", ar: "إيما" }, about: { en: "Tourist", ar: "سائحة" }, situation: situation("foreign", { tourist: true }) },
  { id: "ahmad", role: "owner", photo: "ahmad", name: { en: "Ahmad", ar: "أحمد" }, about: { en: "Property owner", ar: "مالك عقار" }, situation: situation("local", { employee: true, married: true }) },
];

type Spec = [
  id: string,
  type: PropertyType,
  deal: "rent" | "sale",
  price: number,
  beds: number,
  baths: number,
  area: number,
  floor: number,
  furnished: 0 | 1,
  hood: HoodId,
  offset: [number, number],
  owner: string,
  plot: string,
  photos: string,
  en: string,
  ar: string,
  extra?: { tags?: Tag[]; workMin?: number; unverified?: true; featured?: true },
];

const make = ([id, type, deal, price, beds, baths, area, floor, furnished, hood, offset, owner, plot, photos, en, ar, extra = {}]: Spec): Property => ({
  id,
  type,
  deal,
  price,
  beds,
  baths,
  area,
  floor,
  furnished: furnished === 1,
  hood,
  lat: HOODS[hood].at[0] + offset[0],
  lng: HOODS[hood].at[1] + offset[1],
  owner,
  verified: !extra.unverified,
  plot,
  basin: 7,
  photos: photos.split(" "),
  title: { en, ar },
  tags: extra.tags ?? [],
  workMin: extra.workMin ?? 20,
  featured: extra.featured,
});

export const PROPERTIES: Property[] = (
  [
    ["p1", "apartment", "rent", 450, 2, 1, 110, 3, 1, "abdoun", [0, 0], "ahmad", "214", "living balcony kitchen bed dining living2 loft block", "Two-bedroom flat in Abdoun", "شقة بغرفتين في عبدون", { workMin: 12, featured: true }],
    ["p2", "apartment", "rent", 450, 1, 1, 95, 1, 1, "abdoun", [0.003, -0.003], "ahmad", "318", "living dining kitchen", "Garden flat in Abdoun", "شقة بحديقة في عبدون"],
    ["p3", "apartment", "rent", 380, 1, 1, 85, 1, 1, "jabalAmman", [0, 0], "rania", "87", "loft kitchen bed", "Bright flat in Jabal Amman", "شقة مضيئة في جبل عمّان", { tags: ["quiet", "gym", "downtown"], workMin: 15 }],
    ["p4", "apartment", "rent", 520, 3, 2, 150, 2, 0, "deirGhbar", [0, 0], "yousef", "143", "living2 dining balcony", "Wide family flat in Deir Ghbar", "شقة عائلية واسعة في دير غبار", { tags: ["school", "quiet"] }],
    ["p5", "apartment", "rent", 380, 2, 1, 95, 2, 0, "abdoun", [0.006, -0.008], "huda", "96", "bed kitchen", "Calm two-bedroom near Abdoun circle", "شقة هادئة بغرفتين قرب دوار عبدون", { tags: ["quiet"], workMin: 14 }],
    ["p6", "apartment", "rent", 420, 2, 2, 105, 4, 0, "abdoun", [0.008, 0.004], "faris", "172", "dining living", "Two-bedroom with balcony in Abdoun", "شقة بغرفتين وشرفة في عبدون", { unverified: true }],
    ["p7", "apartment", "rent", 900, 2, 2, 160, 5, 1, "abdoun", [-0.004, 0.009], "rania", "55", "balcony living2", "Penthouse in Abdoun", "روف فاخر في عبدون", { workMin: 10 }],
    ["p8", "apartment", "rent", 550, 2, 2, 120, 2, 1, "abdoun", [-0.007, -0.006], "huda", "61", "kitchen living", "Furnished two-bedroom in Abdoun", "شقة مفروشة بغرفتين في عبدون", { tags: ["gym"] }],
    ["p9", "villa", "sale", 285000, 4, 3, 320, 0, 0, "jabalAmman", [0.002, -0.003], "yousef", "12", "stone living2 dining", "Stone house in Jabal Amman", "بيت حجري في جبل عمّان", { tags: ["downtown"] }],
    ["p10", "villa", "sale", 420000, 5, 4, 480, 0, 0, "dabouq", [0.003, 0.002], "huda", "405", "villa living balcony", "Family villa in Dabouq", "فيلا عائلية في دابوق", { tags: ["school", "quiet"] }],
    ["p11", "apartment", "rent", 480, 3, 2, 140, 3, 0, "khalda", [0, 0], "faris", "233", "block kitchen bed", "Three-bedroom flat in Khalda", "شقة بثلاث غرف في خلدا", { tags: ["school"] }],
    ["p12", "apartment", "sale", 118000, 3, 2, 135, 2, 0, "sweifieh", [0, 0], "rania", "310", "brick dining", "Stone-front flat in Sweifieh", "شقة بواجهة حجرية في الصويفية"],
    ["s1", "studio", "rent", 260, 0, 1, 45, 1, 1, "jubeiha", [0, 0], "ahmad", "52", "studio bed kitchen", "Studio in Jubeiha", "استوديو في الجبيهة", { tags: ["university"] }],
    ["s2", "studio", "rent", 290, 0, 1, 40, 2, 1, "sweileh", [0, 0], "faris", "77", "bed studio", "Studio in Sweileh", "استوديو في صويلح", { tags: ["university"], unverified: true }],
    ["s3", "studio", "rent", 340, 0, 1, 50, 3, 1, "shmeisani", [0, 0], "rania", "129", "loft studio", "Studio in Shmeisani", "استوديو في الشميساني", { tags: ["gym"], workMin: 8 }],
    ["s4", "studio", "rent", 320, 0, 1, 48, 1, 0, "weibdeh", [0, 0], "yousef", "18", "studio brick", "Studio in Weibdeh", "استوديو في اللويبدة", { tags: ["downtown"] }],
    ["l1", "land", "sale", 64000, 0, 0, 750, 0, 0, "dabouq", [-0.002, -0.004], "ahmad", "517", "land", "Land in Dabouq", "أرض في دابوق"],
    ["l2", "land", "sale", 52000, 0, 0, 500, 0, 0, "khalda", [0.004, 0.003], "huda", "264", "land city", "Building plot in Khalda", "قطعة أرض للبناء في خلدا"],
    ["l3", "land", "sale", 88000, 0, 0, 1000, 0, 0, "dabouq", [0.006, -0.008], "faris", "530", "land", "Large plot in Dabouq", "أرض واسعة في دابوق", { unverified: true }],
    ["p13", "apartment", "rent", 600, 3, 2, 165, 1, 1, "khalda", [-0.004, 0.005], "rania", "241", "dining living2 kitchen", "Furnished family flat in Khalda", "شقة عائلية مفروشة في خلدا", { tags: ["school", "quiet"] }],
    ["p14", "apartment", "rent", 400, 1, 1, 70, 2, 1, "jabalAmman", [-0.003, 0.002], "huda", "34", "sunset loft bed", "Flat off Rainbow Street", "شقة قرب شارع الرينبو", { tags: ["downtown"] }],
    ["p15", "apartment", "rent", 350, 1, 1, 65, 1, 1, "weibdeh", [0.002, -0.002], "yousef", "41", "brick bed", "Old-town flat in Weibdeh", "شقة تراثية في اللويبدة", { tags: ["downtown", "quiet"] }],
    ["p16", "villa", "sale", 320000, 4, 3, 360, 0, 0, "sweifieh", [-0.003, -0.004], "faris", "288", "villa stone", "Villa in Sweifieh", "فيلا في الصويفية"],
    ["p17", "apartment", "sale", 135000, 3, 2, 150, 4, 0, "shmeisani", [0.003, 0.003], "huda", "190", "city living", "City-view flat in Shmeisani", "شقة بإطلالة في الشميساني", { unverified: true }],
    ["b1", "apartment", "sale", 98000, 2, 2, 110, 2, 0, "abdoun", [0.004, 0.006], "rania", "412", "living kitchen", "Two-bedroom for sale in Abdoun", "شقة بغرفتين للبيع في عبدون", { workMin: 12 }],
    ["b2", "apartment", "sale", 72000, 2, 1, 95, 1, 0, "jabalAmman", [0.004, 0.004], "yousef", "73", "brick dining", "Stone-front flat for sale in Jabal Amman", "شقة بواجهة حجرية للبيع في جبل عمّان", { tags: ["downtown", "quiet"], workMin: 15 }],
    ["b3", "apartment", "sale", 85000, 2, 2, 115, 3, 1, "khalda", [0.003, -0.004], "huda", "218", "living2 bed", "Furnished two-bedroom for sale in Khalda", "شقة مفروشة بغرفتين للبيع في خلدا", { tags: ["school"] }],
    ["b4", "apartment", "sale", 64000, 2, 1, 80, 2, 0, "jubeiha", [0.004, 0.003], "ahmad", "59", "bed kitchen", "Flat near the university in Jubeiha", "شقة قرب الجامعة في الجبيهة", { tags: ["university"] }],
    ["b5", "apartment", "sale", 125000, 3, 2, 165, 1, 0, "deirGhbar", [0.004, -0.003], "faris", "147", "dining living", "Family flat for sale in Deir Ghbar", "شقة عائلية للبيع في دير غبار", { tags: ["school", "quiet"] }],
    ["b6", "apartment", "sale", 155000, 3, 3, 190, 5, 0, "abdoun", [-0.002, 0.004], "huda", "66", "balcony living2", "Roof flat for sale in Abdoun", "روف للبيع في عبدون", { workMin: 10 }],
    ["b7", "apartment", "sale", 58000, 1, 1, 65, 1, 1, "weibdeh", [-0.003, 0.002], "yousef", "44", "loft sunset", "Old-town flat for sale in Weibdeh", "شقة تراثية للبيع في اللويبدة", { tags: ["downtown"] }],
    ["b8", "villa", "sale", 240000, 4, 3, 300, 0, 0, "khalda", [-0.002, 0.006], "rania", "295", "villa stone", "Villa for sale in Khalda", "فيلا للبيع في خلدا", { tags: ["school"] }],
  ] as Spec[]
).map(make);
