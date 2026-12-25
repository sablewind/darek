import type { Property, Situation } from "./data/seed";
import type { Text } from "./i18n";

export type Ranked = { property: Property; score: number; why: Text };

/** Monthly rent the person is assumed to be comfortable with, in JOD. */
export function budgetFor(s: Situation) {
  if (s.married) return 700;
  if (s.tourist) return 600;
  if (s.student) return 300;
  return 500;
}

type Rule = { when: boolean; points: number; why?: Text };

function rulesFor(p: Property, s: Situation): Rule[] {
  // The budget is a monthly rent, so it says nothing about a sale price.
  const rent = p.deal === "rent";
  const has = (tag: Property["tags"][number]) => p.tags.includes(tag);
  const single = !s.married && !s.tourist && !s.student;
  // Listed in the order their reasons read best.
  return [
    { when: s.student && has("university"), points: 50, why: { en: "near your university", ar: "قريب من جامعتك" } },
    { when: s.tourist && has("downtown"), points: 40, why: { en: "a short walk to downtown", ar: "على بُعد خطوات من وسط البلد" } },
    { when: s.married && p.beds >= 3, points: 40, why: { en: "room for the family", ar: "مساحة تكفي العائلة" } },
    { when: s.married && has("school"), points: 15, why: { en: "close to schools", ar: "قريب من المدارس" } },
    { when: s.employee && p.workMin <= 12, points: 30, why: { en: `${p.workMin} minutes from your work`, ar: `${p.workMin} دقيقة عن عملك` } },
    { when: s.employee && p.workMin > 12 && p.workMin <= 20, points: 10 },
    { when: single && has("quiet"), points: 5, why: { en: "quiet street", ar: "شارع هادئ" } },
    { when: single && has("gym"), points: 5, why: { en: "close to your gym", ar: "قريب من ناديك" } },
    { when: (s.origin === "foreign" || s.tourist) && p.furnished, points: 20, why: { en: "furnished", ar: "مفروش" } },
    { when: s.student && p.type === "studio", points: 10 },
    { when: !s.student && p.type === "studio", points: -10 },
    { when: single && s.employee && (p.beds === 1 || p.beds === 2), points: 10 },
    { when: rent && p.price <= budgetFor(s), points: 25, why: { en: "within your budget", ar: "ضمن ميزانيتك" } },
    { when: rent && p.price > budgetFor(s), points: -30, why: { en: "above your usual budget", ar: "أعلى من ميزانيتك المعتادة" } },
    { when: p.verified, points: 15 },
  ];
}

/** The order for someone nothing is known about: featured homes first, then verified ones. */
export function general(list: Property[], deal: Property["deal"]): Property[] {
  const weight = (p: Property) => (p.featured ? 2 : 0) + (p.verified ? 1 : 0);
  return list.filter((p) => p.deal === deal).sort((a, b) => weight(b) - weight(a));
}

export function rank(list: Property[], s: Situation, deal: Property["deal"] = "rent"): Ranked[] {
  return list
    .filter((p) => p.deal === deal)
    .map((property) => {
      const hits = rulesFor(property, s).filter((r) => r.when);
      const reasons = hits.flatMap((r) => (r.why ? [r.why] : [])).slice(0, 2);
      const en = reasons.map((r) => r.en).join(", ");
      return {
        property,
        score: hits.reduce((sum, r) => sum + r.points, 0),
        why: { en: en.charAt(0).toUpperCase() + en.slice(1), ar: reasons.map((r) => r.ar).join("، ") },
      };
    })
    .sort((a, b) => b.score - a.score);
}
