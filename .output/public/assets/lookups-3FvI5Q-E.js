import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { a as supabase, d as require_react, l as require_jsx_runtime, t as cn } from "./utils-BXy3gMoN.js";
import { c as useData } from "./ui-C1Q-XUYN.js";
import { i as unwrap } from "./db-Bn6e-sDw.js";
import { D as isFormElement, I as createContextScope, b as getOwnerDocument, f as useCallbackRef, h as composeEventHandlers, l as useIsHydrated2, m as addFormResetListener, u as useControllableState, x as getOwnerWindow } from "./dist-CyeHULZt.js";
import { D as useSize } from "./dropdown-menu-ClQ8cT-R.js";
import { c as SelectItem, d as useSyncAfterFormReset, f as useFieldsetDisabled, l as SelectTrigger, o as Select, s as SelectContent, u as SelectValue } from "./data-table-BXhQO_JZ.js";
import { n as Primitive, t as Input, u as useComposedRefs } from "./input-DexfqyDE.js";
import { t as Button } from "./button-8IxZYsIb.js";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-BHITw0id.js";
import { t as Label } from "./label-BwS8DYHa.js";
//#region node_modules/@radix-ui/react-switch/dist/index.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", {
	value,
	configurable: true
});
var SWITCH_NAME = "Switch";
var [createSwitchContext, createSwitchScope] = createContextScope(SWITCH_NAME);
var [SwitchProviderImpl, useSwitchContext] = createSwitchContext(SWITCH_NAME);
function SwitchProvider(props) {
	const { __scopeSwitch, checked: checkedProp, children, defaultChecked, disabled: disabledProp, form, name, onCheckedChange, required, value = "on", internal_do_not_use_render } = props;
	const [checked, setChecked] = useControllableState({
		prop: checkedProp,
		defaultProp: defaultChecked ?? false,
		onChange: onCheckedChange,
		caller: SWITCH_NAME
	});
	const [initialChecked] = import_react.useState(checked);
	const resetChecked = checkedProp === void 0 ? defaultChecked ?? false : initialChecked;
	const [control, setControl] = import_react.useState(null);
	const isFieldsetDisabled = useFieldsetDisabled(control);
	const disabled = disabledProp || isFieldsetDisabled;
	const [bubbleInput, setBubbleInput] = import_react.useState(null);
	const [userClick, setUserClick] = import_react.useState(null);
	const isHydrated = useIsHydrated2();
	const context = {
		checked,
		setChecked,
		disabled,
		control,
		setControl,
		name,
		form,
		value,
		userClick,
		onUserClick: setUserClick,
		required,
		resetChecked,
		isFormControl: control ? !!form || !!control.closest("form") : !isHydrated,
		bubbleInput,
		setBubbleInput
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchProviderImpl, {
		scope: __scopeSwitch,
		...context,
		children: isFunction(internal_do_not_use_render) ? internal_do_not_use_render(context) : children
	});
}
__name(SwitchProvider, "SwitchProvider");
var TRIGGER_NAME = "SwitchTrigger";
var SwitchTrigger = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function SwitchTrigger2({ __scopeSwitch, onClick, ...switchProps }, forwardedRef) {
	const { control, form, value, disabled, checked, required, setControl, setChecked, onUserClick, isFormControl, bubbleInput, resetChecked } = useSwitchContext(TRIGGER_NAME, __scopeSwitch);
	const composedRefs = useComposedRefs(forwardedRef, setControl);
	const handleReset = useCallbackRef(() => setChecked(resetChecked));
	import_react.useEffect(() => {
		const associatedForm = form && control ? getOwnerDocument(control).getElementById(form) : control?.form;
		if (isFormElement(associatedForm)) return addFormResetListener(associatedForm, handleReset);
	}, [
		control,
		form,
		handleReset
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.button, {
		type: "button",
		role: "switch",
		"aria-checked": checked,
		"aria-required": required,
		"data-state": getState(checked),
		"data-disabled": disabled ? "" : void 0,
		disabled,
		value,
		...switchProps,
		ref: composedRefs,
		onClick: composeEventHandlers(onClick, (event) => {
			const hasConsumerStoppedPropagation = event.isPropagationStopped();
			onUserClick({
				requestedChecked: !checked,
				hasConsumerStoppedPropagation
			});
			setChecked((prevChecked) => !prevChecked);
			if (bubbleInput && isFormControl) {
				if (!hasConsumerStoppedPropagation) event.stopPropagation();
			}
		})
	});
}, "SwitchTrigger"));
var Switch$1 = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function Switch2(props, forwardedRef) {
	const { __scopeSwitch, name, checked, defaultChecked, required, disabled, value, onCheckedChange, form, ...switchProps } = props;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchProvider, {
		__scopeSwitch,
		checked,
		defaultChecked,
		disabled,
		required,
		onCheckedChange,
		name,
		form,
		value,
		internal_do_not_use_render: ({ isFormControl }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchTrigger, {
			...switchProps,
			ref: forwardedRef,
			__scopeSwitch
		}), isFormControl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchBubbleInput, { __scopeSwitch })] })
	});
}, "Switch"));
var THUMB_NAME = "SwitchThumb";
var SwitchThumb = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function SwitchThumb2(props, forwardedRef) {
	const { __scopeSwitch, ...thumbProps } = props;
	const context = useSwitchContext(THUMB_NAME, __scopeSwitch);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.span, {
		"data-state": getState(context.checked),
		"data-disabled": context.disabled ? "" : void 0,
		...thumbProps,
		ref: forwardedRef
	});
}, "SwitchThumb"));
var BUBBLE_INPUT_NAME = "SwitchBubbleInput";
var SwitchBubbleInput = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function SwitchBubbleInput2({ __scopeSwitch, onClick, ...props }, forwardedRef) {
	const { control, userClick, checked, resetChecked, required, disabled, name, value, form, bubbleInput, setBubbleInput } = useSwitchContext(BUBBLE_INPUT_NAME, __scopeSwitch);
	const composedRefs = useComposedRefs(forwardedRef, setBubbleInput);
	const controlSize = useSize(control);
	const shouldStopClickPropagationRef = import_react.useRef(false);
	const prevCheckedRef = import_react.useRef(checked);
	const handledUserClickRef = import_react.useRef(userClick);
	const pendingUserClickRef = import_react.useRef(null);
	import_react.useEffect(() => {
		const input = bubbleInput;
		if (!input) return;
		const inputProto = getOwnerWindow(input).HTMLInputElement.prototype;
		const setChecked = Object.getOwnPropertyDescriptor(inputProto, "checked").set;
		if (!setChecked) return;
		const checkedChanged = prevCheckedRef.current !== checked;
		prevCheckedRef.current = checked;
		const isNewUserClick = userClick !== null && userClick !== handledUserClickRef.current;
		handledUserClickRef.current = userClick;
		if (isNewUserClick) {
			pendingUserClickRef.current = checkedChanged ? null : userClick;
			if (checkedChanged) setChecked.call(input, checked);
			input.dispatchEvent(new Event("click", { bubbles: !userClick.hasConsumerStoppedPropagation }));
		} else if (checkedChanged) {
			const pendingUserClick = pendingUserClickRef.current;
			pendingUserClickRef.current = null;
			const isPendingUserChange = pendingUserClick?.requestedChecked === checked;
			shouldStopClickPropagationRef.current = true;
			setChecked.call(input, checked);
			input.dispatchEvent(new Event("click", { bubbles: !(isPendingUserChange && pendingUserClick.hasConsumerStoppedPropagation) }));
			shouldStopClickPropagationRef.current = false;
		}
	}, [
		bubbleInput,
		checked,
		userClick
	]);
	const syncAfterReset = useCallbackRef(() => {
		if (bubbleInput) bubbleInput.checked = checked;
	});
	useSyncAfterFormReset(bubbleInput, form, syncAfterReset);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.input, {
		type: "checkbox",
		"aria-hidden": true,
		defaultChecked: bubbleInput ? resetChecked : checked,
		required,
		disabled,
		name,
		value,
		form,
		...props,
		tabIndex: -1,
		ref: composedRefs,
		onClick: composeEventHandlers(onClick, (event) => {
			if (shouldStopClickPropagationRef.current) event.stopPropagation();
		}),
		style: {
			...props.style,
			...controlSize,
			position: "absolute",
			pointerEvents: "none",
			opacity: 0,
			margin: 0,
			transform: "translateX(-100%)"
		}
	});
}, "SwitchBubbleInput"));
function isFunction(value) {
	return typeof value === "function";
}
__name(isFunction, "isFunction");
function getState(checked) {
	return checked ? "checked" : "unchecked";
}
__name(getState, "getState");
//#endregion
//#region src/components/ui/switch.tsx
var Switch = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch$1, {
	className: cn("peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input", className),
	...props,
	ref,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, { className: cn("pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0") })
}));
Switch.displayName = Switch$1.displayName;
//#endregion
//#region src/components/ui/textarea.tsx
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
//#endregion
//#region src/components/erp/form-dialog.tsx
var NONE = "__none";
function FormFields({ fields, values, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
		children: fields.map((f) => {
			const id = `f-${f.name}`;
			const v = values[f.name];
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("space-y-1.5", (f.full || f.type === "textarea") && "sm:col-span-2"),
				children: [f.type === "switch" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 pt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
						id,
						checked: Boolean(v),
						onCheckedChange: (c) => onChange(f.name, c)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: id,
						children: f.label
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
					htmlFor: id,
					children: [f.label, f.required && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-destructive",
						children: " *"
					})]
				}), f.type === "select" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: v == null || v === "" ? (f.options ?? []).some((o) => o.value === "") ? NONE : "" : String(v),
					onValueChange: (x) => onChange(f.name, x === NONE ? "" : x),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						id,
						"aria-label": f.label,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: f.placeholder ?? "Select…" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: (f.options ?? []).map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: o.value || NONE,
						children: o.label
					}, o.value || NONE)) })]
				}) : f.type === "textarea" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id,
					value: v == null ? "" : String(v),
					onChange: (e) => onChange(f.name, e.target.value),
					rows: 3,
					placeholder: f.placeholder
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id,
					type: f.type ?? "text",
					step: f.step ?? (f.type === "number" ? "any" : void 0),
					min: f.min,
					value: v == null ? "" : String(v),
					onChange: (e) => onChange(f.name, e.target.value),
					placeholder: f.placeholder
				})] }), f.help && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: f.help
				})]
			}, f.name);
		})
	});
}
/** Casts form strings back to numbers for number fields and blanks to null. */
function cleanValues(fields, values) {
	const out = {};
	for (const f of fields) {
		const v = values[f.name];
		if (f.type === "number") out[f.name] = v === "" || v == null ? 0 : Number(v);
		else if (f.type === "switch") out[f.name] = Boolean(v);
		else if ((f.type === "date" || f.type === "select" || f.type === "time" || f.type === "month") && (v === "" || v == null)) out[f.name] = f.keepBlank ? "" : null;
		else out[f.name] = v == null ? "" : v;
	}
	return out;
}
function FormDialog({ open, onOpenChange, title, description, fields, initial, onSubmit, submitLabel = "Save", children, wide }) {
	const [values, setValues] = (0, import_react.useState)(initial);
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (open) setValues(initial);
	}, [open]);
	const missing = fields.filter((f) => f.required && (values[f.name] === "" || values[f.name] == null));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: cn("max-h-[90vh] overflow-y-auto", wide ? "sm:max-w-3xl" : "sm:max-w-xl"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: title }), description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: description })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: async (e) => {
					e.preventDefault();
					if (missing.length) return;
					setBusy(true);
					try {
						await onSubmit(cleanValues(fields, values));
						onOpenChange(false);
					} catch {} finally {
						setBusy(false);
					}
				},
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormFields, {
						fields,
						values,
						onChange: (k, v) => setValues((p) => ({
							...p,
							[k]: v
						}))
					}),
					children,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						onClick: () => onOpenChange(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: busy || missing.length > 0,
						children: busy ? "Saving…" : submitLabel
					})] })
				]
			})]
		})
	});
}
//#endregion
//#region src/components/erp/lookups.ts
/** Shared reference lists for dropdowns. */
function useLookups() {
	return useData(["lookups"], async () => {
		const [commodities, suppliers, customers, warehouses, countries, currencies, departments, banks, accounts, methods, vendors, vehicles, drivers, grades] = await Promise.all([
			unwrap(supabase.from("commodities").select("id, name, sku, category, unit, selling_price, selling_currency, active").order("name")),
			unwrap(supabase.from("suppliers").select("id, name, code, active").order("name")),
			unwrap(supabase.from("customers").select("id, company_name, code, currency_code, country_id, payment_terms_days").order("company_name")),
			unwrap(supabase.from("warehouses").select("id, name, code, active").order("code")),
			unwrap(supabase.from("countries").select("id, name").order("name")),
			unwrap(supabase.from("currencies").select("code, name").eq("active", true).order("code")),
			unwrap(supabase.from("departments").select("id, name").order("name")),
			unwrap(supabase.from("bank_accounts").select("id, name, account_type, currency_code, account_id").eq("active", true).order("name")),
			unwrap(supabase.from("chart_of_accounts").select("id, code, name, type").eq("active", true).order("code")),
			unwrap(supabase.from("payment_methods").select("name").eq("active", true).order("name")),
			unwrap(supabase.from("transport_vendors").select("id, name, service_type").order("name")),
			unwrap(supabase.from("vehicles").select("id, registration_no, vehicle_type").order("registration_no")),
			unwrap(supabase.from("drivers").select("id, full_name").order("full_name")),
			unwrap(supabase.from("commodity_grades").select("attribute, value, sort_order").order("sort_order"))
		]);
		return {
			commodities,
			suppliers,
			customers,
			warehouses,
			countries,
			currencies,
			departments,
			banks,
			accounts,
			methods,
			vendors,
			vehicles,
			drivers,
			grades
		};
	});
}
var opt = (rows, value, label) => rows.map((r) => ({
	value: value(r),
	label: label(r)
}));
var strOpts = (xs) => xs.map((x) => ({
	value: x,
	label: x
}));
var EXPORT_STATUSES = [
	"Draft",
	"Order Confirmed",
	"Stock Allocated",
	"Processing",
	"Quality Approved",
	"Packed",
	"Documentation Pending",
	"Ready for Dispatch",
	"Dispatched",
	"In Transit",
	"Customs Clearance",
	"Delivered",
	"Completed",
	"Cancelled"
];
var DOC_TYPES = [
	"Commercial Invoice",
	"Packing List",
	"Certificate of Origin",
	"Health Certificate",
	"Phytosanitary Certificate",
	"Seafood Inspection Certificate",
	"Customs Goods Declaration",
	"Bill of Lading / Airway Bill",
	"Live Aquatic Animal Quarantine Certificate",
	"Halal Certificate",
	"Importer Registration Certificate",
	"Other"
];
//#endregion
export { useLookups as a, cleanValues as c, strOpts as i, Textarea as l, EXPORT_STATUSES as n, FormDialog as o, opt as r, FormFields as s, DOC_TYPES as t };
