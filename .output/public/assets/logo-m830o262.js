import { l as require_jsx_runtime } from "./utils-DUqdwNLx.js";
//#region src/components/erp/logo.tsx
var import_jsx_runtime = require_jsx_runtime();
function LogoMark({ className = "size-8" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 64 64",
		className,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				width: "64",
				height: "64",
				rx: "14",
				fill: "currentColor",
				className: "text-sidebar-accent"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M12 38c6-6 12-6 18 0s12 6 18 0",
				stroke: "var(--sidebar-primary)",
				strokeWidth: "5",
				fill: "none",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M12 26c6-6 12-6 18 0s12 6 18 0",
				stroke: "white",
				strokeWidth: "5",
				fill: "none",
				strokeLinecap: "round"
			})
		]
	});
}
//#endregion
export { LogoMark as t };
