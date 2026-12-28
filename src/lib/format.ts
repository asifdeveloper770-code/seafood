const pkr = new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 });
const dec2 = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const num0 = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const num2 = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });

export const n = (v: unknown): number => {
  const x = typeof v === "number" ? v : Number(v ?? 0);
  return Number.isFinite(x) ? x : 0;
};
export const money = (v: unknown) => `Rs ${pkr.format(n(v))}`;
export const compactMoney = (v: unknown) => {
  const x = n(v);
  const a = Math.abs(x);
  if (a >= 1e7) return `Rs ${(x / 1e7).toFixed(2)} Cr`;
  if (a >= 1e5) return `Rs ${(x / 1e5).toFixed(2)} Lac`;
  return money(x);
};
export const fc = (v: unknown, cur: string) => `${cur} ${dec2.format(n(v))}`;
export const kg = (v: unknown) => `${num2.format(n(v))} KG`;
export const num = (v: unknown) => num0.format(n(v));
export const amt = (v: unknown) => dec2.format(n(v));
export const pct = (v: unknown) => `${num2.format(n(v))}%`;
export const date = (v: string | null | undefined) =>
  v ? new Date(v.length === 10 ? `${v}T00:00:00` : v).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "—";
export const dateTime = (v: string | null | undefined) =>
  v ? new Date(v).toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "—";
export const today = () => new Date().toISOString().slice(0, 10);
export const monthLabel = (v: string) =>
  new Date(`${v.slice(0, 10)}T00:00:00`).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
