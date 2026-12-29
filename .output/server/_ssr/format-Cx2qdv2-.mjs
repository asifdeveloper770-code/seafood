//#region node_modules/.nitro/vite/services/ssr/assets/format-Cx2qdv2-.js
var pkr = new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 });
var dec2 = new Intl.NumberFormat("en-US", {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2
});
var num0 = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
var num2 = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
var n = (v) => {
	const x = typeof v === "number" ? v : Number(v ?? 0);
	return Number.isFinite(x) ? x : 0;
};
var money = (v) => `Rs ${pkr.format(n(v))}`;
var compactMoney = (v) => {
	const x = n(v);
	const a = Math.abs(x);
	if (a >= 1e7) return `Rs ${(x / 1e7).toFixed(2)} Cr`;
	if (a >= 1e5) return `Rs ${(x / 1e5).toFixed(2)} Lac`;
	return money(x);
};
var fc = (v, cur) => `${cur} ${dec2.format(n(v))}`;
var kg = (v) => `${num2.format(n(v))} KG`;
var num = (v) => num0.format(n(v));
var amt = (v) => dec2.format(n(v));
var pct = (v) => `${num2.format(n(v))}%`;
var date = (v) => v ? new Date(v.length === 10 ? `${v}T00:00:00` : v).toLocaleDateString("en-GB", {
	day: "2-digit",
	month: "short",
	year: "numeric"
}) : "—";
var dateTime = (v) => v ? new Date(v).toLocaleString("en-GB", {
	day: "2-digit",
	month: "short",
	year: "numeric",
	hour: "2-digit",
	minute: "2-digit"
}) : "—";
var today = () => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
var monthLabel = (v) => (/* @__PURE__ */ new Date(`${v.slice(0, 10)}T00:00:00`)).toLocaleDateString("en-GB", {
	month: "long",
	year: "numeric"
});
//#endregion
export { fc as a, monthLabel as c, pct as d, today as f, dateTime as i, n as l, compactMoney as n, kg as o, date as r, money as s, amt as t, num as u };
