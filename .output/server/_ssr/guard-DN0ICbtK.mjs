import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as ShieldAlert } from "../_libs/lucide-react25.mjs";
import { l as useAccess } from "./ui-C27RgPSo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/guard-DN0ICbtK.js
var import_jsx_runtime = require_jsx_runtime();
function Guard({ module, children }) {
	const { can } = useAccess();
	if (!can(module)) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto mt-16 max-w-md rounded-lg border bg-card p-8 text-center shadow-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "mx-auto size-8 text-muted-foreground" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 text-lg font-semibold",
				children: "You don't have access to this area"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: "Ask an Administrator to give your role access in Settings → Permissions."
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
//#endregion
export { Guard as t };
