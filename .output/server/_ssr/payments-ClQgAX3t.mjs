import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-DSzeReva.mjs";
import { i as unwrap, r as rpc } from "./db-Dmn-gQeR.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Button } from "./button-D-6iHynp.mjs";
import { f as today, l as n, t as amt } from "./format-Cx2qdv2-.mjs";
import { u as useAction } from "./ui-BVgrBanT.mjs";
import { c as strOpts, l as useLookups, r as FormDialog, s as opt } from "./lookups-tCHa6Z6P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/payments-ClQgAX3t.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PayButton({ inv, label }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const lk = useLookups();
	const due = n(inv.total) - n(inv.paid);
	const isSales = inv.type === "Sales";
	const pay = useAction((v) => isSales ? rpc("record_customer_payment", {
		p_invoice: inv.id,
		p_amount: v["amount"],
		p_rate: v["rate"],
		p_date: v["date"],
		p_bank: v["bank"],
		p_method: v["method"],
		p_reference: v["reference"]
	}) : rpc("record_supplier_payment", {
		p_invoice: inv.id,
		p_amount: v["amount"],
		p_date: v["date"],
		p_bank: v["bank"],
		p_method: v["method"],
		p_reference: v["reference"]
	}), isSales ? "Payment received and posted" : "Supplier payment recorded and posted");
	const [rate, setRate] = (0, import_react.useState)(null);
	if (inv.status === "Paid" || inv.status === "Void") return null;
	async function openDialog() {
		if (isSales && inv.currency_code !== "PKR") {
			const r = await unwrap(supabase.from("exchange_rates").select("rate").eq("currency_code", inv.currency_code).order("rate_date", { ascending: false }).limit(1));
			setRate(n(r[0]?.rate) || n(inv.exchange_rate));
		} else setRate(1);
		setOpen(true);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		size: "sm",
		variant: "outline",
		onClick: (e) => {
			e.stopPropagation();
			openDialog();
		},
		children: label ?? (isSales ? "Receive payment" : "Pay")
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
		open,
		onOpenChange: setOpen,
		title: isSales ? `Receive payment — ${inv.invoice_number}` : `Pay supplier bill — ${inv.invoice_number}`,
		description: `Outstanding: ${inv.currency_code} ${amt(due)}${isSales && inv.currency_code !== "PKR" ? ` · booked at ${inv.exchange_rate} PKR` : ""}`,
		fields: [
			{
				name: "amount",
				label: `Amount (${inv.currency_code})`,
				type: "number",
				required: true
			},
			...isSales ? [{
				name: "rate",
				label: "Exchange rate on payment date (PKR)",
				type: "number",
				required: true,
				help: "The difference to the invoice rate is posted as realized exchange gain or loss."
			}] : [],
			{
				name: "date",
				label: "Payment date",
				type: "date",
				required: true
			},
			{
				name: "bank",
				label: isSales ? "Received into" : "Paid from",
				type: "select",
				required: true,
				options: opt(lk.banks, (b) => b.id, (b) => `${b.name} (${b.currency_code})`)
			},
			{
				name: "method",
				label: "Method",
				type: "select",
				options: strOpts(lk.methods.map((m) => m.name))
			},
			{
				name: "reference",
				label: "Reference"
			}
		],
		initial: {
			amount: due,
			rate: rate ?? 1,
			date: today(),
			bank: lk.banks.find((b) => isSales ? b.currency_code !== "PKR" : b.account_type === "Bank")?.id ?? "",
			method: isSales ? "Telegraphic Transfer (TT)" : "Bank Transfer",
			reference: ""
		},
		onSubmit: (v) => pay.mutateAsync(v),
		submitLabel: "Record payment"
	})] });
}
//#endregion
export { PayButton as t };
