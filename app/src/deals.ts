import type { PersonId } from "./data/seed";
import { addDays, endOfTerm, monthsFrom, now, toIso } from "./dates";
import type { Text } from "./i18n";
import { decideOffer } from "./offers";
import { findProperty, store, type Deal, type Dispute, type Message, type State } from "./state";

export const STEPS = 4;
const LOG: Text[] = [
  { en: "agreement signed", ar: "توقيع الاتفاق" },
  { en: "documents checked", ar: "تدقيق المستندات" },
  { en: "payment held in escrow", ar: "استلام الدفعة في الضمان" },
  { en: "keys handed over", ar: "تسليم المفاتيح" },
];

export function seedDeals(today: Date): Deal[] {
  const at = (daysAgo: number, time: string) => `${toIso(addDays(today, -daysAgo))}T${time}`;
  const month = (n: number, day: number) => toIso(monthsFrom(today, n, day));
  const finished = (id: string, property: string, seeker: PersonId, monthsAgo: number): Deal => ({
    id,
    property,
    seeker,
    from: month(-monthsAgo, 1),
    to: endOfTerm(month(-monthsAgo, 1), 12),
    step: STEPS,
    log: [...LOG].reverse().map((text, i) => ({ at: `${month(-monthsAgo, 1 + LOG.length - i)}T11:00`, text })),
  });
  return [
    { id: "d1", property: "p2", seeker: "lina", from: month(3, 7), to: endOfTerm(month(3, 7), 6), step: 2, log: [{ at: at(0, "10:12"), text: LOG[1] }, { at: at(1, "18:40"), text: LOG[0] }] },
    finished("d2", "p15", "lina", 14),
    finished("d3", "s3", "daniel", 9),
  ];
}

export function seedDisputes(today: Date): Dispute[] {
  return [{ id: "x1", property: "s1", by: "lina", at: toIso(addDays(today, -9)), status: "review", text: { en: "Jubeiha studio deposit", ar: "تأمين استوديو الجبيهة" } }];
}

export function seedMessages(today: Date): Record<string, Message[]> {
  const at = `${toIso(addDays(today, -2))}T16:00`;
  const m = (from: Message["from"], en: string, ar: string): Message => ({ from, at, text: { en, ar } });
  return {
    "lina:p1": [
      m("seeker", "Is the flat still available?", "هل الشقة ما زالت متاحة؟"),
      m("owner", "Yes. You can see it on Thursday afternoon.", "نعم. يمكنك رؤيتها الخميس بعد الظهر."),
      m("seeker", "Four o'clock works for me.", "الساعة الرابعة تناسبني."),
      m("owner", "See you then.", "بانتظارك."),
    ],
  };
}

const activeDeal = (s: State, seeker: PersonId, property: string) => s.deals.find((d) => d.seeker === seeker && d.property === property && d.step < STEPS);

/** Accepting an offer opens its deal; returns false when the dates are gone. */
export function acceptOffer(id: string) {
  if (!decideOffer(id, "accepted")) return false;
  store.update((s) => {
    const offer = s.offers.find((o) => o.id === id)!;
    s.deals.unshift({ id: `d-${id}`, property: offer.property, seeker: offer.by, offerId: id, from: offer.from, to: offer.to, step: 0, log: [{ at: now(), text: { en: "offer accepted", ar: "قبول العرض" } }] });
  });
  return true;
}

export function completeStep(id: string) {
  store.update((s) => {
    const deal = s.deals.find((d) => d.id === id);
    if (!deal || deal.step >= STEPS) return;
    deal.log.unshift({ at: now(), text: LOG[deal.step] });
    deal.step += 1;
    if (deal.step === STEPS) {
      const rent = findProperty(s, deal.property)?.price;
      s.events.push({ property: deal.property, kind: "rent", from: deal.from, to: deal.to, months: Math.round((Date.parse(deal.to) - Date.parse(deal.from)) / 2_630_000_000), amount: rent });
    }
  });
}

function replyTo(text: string, earlier: number): Text {
  const q = text.toLowerCase();
  if (/key|مفتاح|مفاتيح/.test(q)) return { en: "You'll get the keys at handover.", ar: "تستلم المفاتيح عند التسليم." };
  if (/price|rent|deposit|سعر|إيجار|تأمين/.test(q)) return { en: "The rent is as listed, with one month's deposit.", ar: "الإيجار كما في الإعلان، مع تأمين شهر واحد." };
  if (/o'clock|\d|الساعة/.test(q)) return { en: "See you then.", ar: "بانتظارك." };
  if (/avail|متاح/.test(q) || earlier === 0) return { en: "Yes. You can see it on Thursday afternoon.", ar: "نعم. يمكنك رؤيتها الخميس بعد الظهر." };
  return { en: "Thank you, I'll get back to you today.", ar: "شكراً لك، سأرد عليك اليوم." };
}

/** Adds a message and, shortly after, the other side's scripted reply. */
export function sendMessage(seeker: PersonId, property: string, from: Message["from"], text: string) {
  const key = `${seeker}:${property}`;
  const add = (side: Message["from"], body: Message["text"], note: Text) =>
    store.update((s) => {
      (s.messages[key] ??= []).push({ from: side, at: now(), text: body });
      activeDeal(s, seeker, property)?.log.unshift({ at: now(), text: note });
    });
  const earlier = store.get().messages[key]?.length ?? 0;
  add(from, text, { en: "message sent", ar: "إرسال رسالة" });
  const reply = replyTo(text, earlier);
  setTimeout(() => add(from === "seeker" ? "owner" : "seeker", reply, { en: "reply received", ar: "وصول رد" }), 600);
}

export function publishReview(deal: string, stars: number, text: string) {
  store.update((s) => {
    s.reviews.unshift({ deal, by: s.person, stars, text, at: now().slice(0, 10) });
    s.deals.find((d) => d.id === deal)?.log.unshift({ at: now(), text: { en: "review published", ar: "نشر التقييم" } });
  });
}

export function fileDispute(deal: string, property: string, text: string) {
  store.update((s) => {
    const at = now().slice(0, 10);
    s.disputes.unshift({ id: `x${Date.now().toString(36)}`, property, by: s.person, at, status: "review", text });
    s.deals.find((d) => d.id === deal)?.log.unshift({ at: now(), text: { en: "problem reported", ar: "الإبلاغ عن مشكلة" } });
    s.events.push({ property, kind: "dispute", from: at, note: { en: "Dispute, under review", ar: "نزاع قيد المراجعة" } });
  });
}
