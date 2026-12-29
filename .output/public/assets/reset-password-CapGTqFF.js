import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { a as supabase, d as require_react, i as toast, l as require_jsx_runtime } from "./utils-BXy3gMoN.js";
import { t as useNavigate } from "./useNavigate-YTUFdTmq.js";
import { t as Input } from "./input-DexfqyDE.js";
import { t as Button } from "./button-8IxZYsIb.js";
import { t as Label } from "./label-BwS8DYHa.js";
//#region src/routes/reset-password.tsx?tsr-split=component
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Reset() {
	const navigate = useNavigate();
	const [pw, setPw] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [isRecovery, setRecovery] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setRecovery(window.location.hash.includes("type=recovery"));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "w-full max-w-sm space-y-4",
			onSubmit: async (e) => {
				e.preventDefault();
				setBusy(true);
				const { error } = await supabase.auth.updateUser({ password: pw });
				setBusy(false);
				if (error) {
					toast.error(error.message);
					return;
				}
				toast.success("Password updated");
				navigate({ to: "/dashboard" });
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-semibold",
					children: "Set a new password"
				}),
				!isRecovery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Open this page from the link in your password reset email."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "pw",
						children: "New password"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "pw",
						type: "password",
						minLength: 8,
						required: true,
						value: pw,
						onChange: (e) => setPw(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					className: "w-full",
					disabled: busy,
					children: "Update password"
				})
			]
		})
	});
}
//#endregion
export { Reset as component };
