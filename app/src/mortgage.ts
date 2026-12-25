/** Monthly instalment of an amortised loan, or null when the values make no sense. */
export function monthlyInstalment(price: number, down: number, yearlyRate: number, years: number): number | null {
  if (!(price > 0) || !(down >= 0) || down > price || !(yearlyRate >= 0) || !(years > 0)) return null;
  const loan = price - down;
  const months = Math.round(years * 12);
  if (months < 1) return null;
  const rate = yearlyRate / 100 / 12;
  return rate === 0 ? loan / months : (loan * rate) / (1 - (1 + rate) ** -months);
}
