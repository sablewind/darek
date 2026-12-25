import type { Situation } from "./data/seed";
import type { Text } from "./i18n";

export const FLAGS = [
  ["student", "Student", "طالب"],
  ["employee", "Employed", "موظف"],
  ["tourist", "Tourist", "سائح"],
  ["married", "Married", "متزوج"],
] as const;

/** A short line such as "local, student, single". */
export function describe(s: Situation): Text {
  const on = FLAGS.filter(([key]) => s[key]);
  const origin = s.origin === "local" ? ["local", "مقيم"] : ["foreign", "أجنبي"];
  const single = s.married ? [] : [["single", "أعزب"]];
  return {
    en: [origin[0], ...on.map((f) => f[1].toLowerCase()), ...single.map((x) => x[0])].join(", "),
    ar: [origin[1], ...on.map((f) => f[2]), ...single.map((x) => x[1])].join("، "),
  };
}
