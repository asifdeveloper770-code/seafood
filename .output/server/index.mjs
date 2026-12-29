globalThis.__nitro_main__ = import.meta.url;
import { n as serve, t as NodeResponse } from "./_libs/srvx.mjs";
import { i as toEventHandler, n as defineHandler, o as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.svg": {
		"type": "image/svg+xml",
		"etag": "\"153-Lm83R/O3tJsY120Zq3U7per+oz0\"",
		"mtime": "2026-12-29T00:17:40.816Z",
		"size": 339,
		"path": "../public/favicon.svg"
	},
	"/assets/arrow-left-DCCjePEM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a0-xZQuuOO2g5PLI3SRbW+zgBWKjBI\"",
		"mtime": "2026-12-29T00:17:36.115Z",
		"size": 416,
		"path": "../public/assets/arrow-left-DCCjePEM.js"
	},
	"/assets/arrow-right-left-B0gMO0M_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"221-WeDyfkhnj7lB71cevacHLlyGQ34\"",
		"mtime": "2026-12-29T00:17:36.115Z",
		"size": 545,
		"path": "../public/assets/arrow-right-left-B0gMO0M_.js"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-12-29T00:17:40.816Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/audit-CuKigqzT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1070-6zIizGNSU+pJ8b5in47dIJV6GSk\"",
		"mtime": "2026-12-29T00:17:36.115Z",
		"size": 4208,
		"path": "../public/assets/audit-CuKigqzT.js"
	},
	"/assets/accounting-DjQneedE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9343-AuTk4kF19C0ZZPUh1M0BzEW8OVk\"",
		"mtime": "2026-12-29T00:17:36.115Z",
		"size": 37699,
		"path": "../public/assets/accounting-DjQneedE.js"
	},
	"/assets/auth-BrWXFI63.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58fe-L4JwUhXAD6J4fIcnbzNCy2BGzNk\"",
		"mtime": "2026-12-29T00:17:36.115Z",
		"size": 22782,
		"path": "../public/assets/auth-BrWXFI63.js"
	},
	"/assets/button-D5Z5VzgK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7b9-jQcy3hb2XH0kG1AYwGBQ45dIIk8\"",
		"mtime": "2026-12-29T00:17:36.115Z",
		"size": 1977,
		"path": "../public/assets/button-D5Z5VzgK.js"
	},
	"/assets/browser-mBwH8jN0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a13-Cj9Bugo8LGjdFQt0P9ZKGIUOKH0\"",
		"mtime": "2026-12-29T00:17:36.115Z",
		"size": 23059,
		"path": "../public/assets/browser-mBwH8jN0.js"
	},
	"/assets/circle-check-XOI2vzeX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b7-zDLpbSZE3fDw2vf6CSxoWAQXuDA\"",
		"mtime": "2026-12-29T00:17:36.115Z",
		"size": 439,
		"path": "../public/assets/circle-check-XOI2vzeX.js"
	},
	"/assets/checkbox-EYskQSmT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"281c-elEF/wypiuYBvN99+fhiHPJ4ZdM\"",
		"mtime": "2026-12-29T00:17:36.115Z",
		"size": 10268,
		"path": "../public/assets/checkbox-EYskQSmT.js"
	},
	"/assets/commodities-L9j0qEUE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23fb-dikNrPZdlIrVWXF+rIi9x4dLVZ4\"",
		"mtime": "2026-12-29T00:17:36.115Z",
		"size": 9211,
		"path": "../public/assets/commodities-L9j0qEUE.js"
	},
	"/assets/confirm-D-dV28ND.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2786-bdQ3kUs9gY3OtmVVUp6ArFDYfcg\"",
		"mtime": "2026-12-29T00:17:36.115Z",
		"size": 10118,
		"path": "../public/assets/confirm-D-dV28ND.js"
	},
	"/assets/crm.index-BQst7gZU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3982-bwoaUOmIQrJN0hudgGFL9CuKODU\"",
		"mtime": "2026-12-29T00:17:36.115Z",
		"size": 14722,
		"path": "../public/assets/crm.index-BQst7gZU.js"
	},
	"/assets/crm.customers._id-UIatmeUu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3373-A11B55xcYjFtjeXFFXW1xzRhhx8\"",
		"mtime": "2026-12-29T00:17:36.115Z",
		"size": 13171,
		"path": "../public/assets/crm.customers._id-UIatmeUu.js"
	},
	"/assets/crud-CSNLHNQi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1102-EMUjzS5+rAYD2aUYA/uMCV9L4u4\"",
		"mtime": "2026-12-29T00:17:36.115Z",
		"size": 4354,
		"path": "../public/assets/crud-CSNLHNQi.js"
	},
	"/assets/browser-BvNHYWII.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2133d-rZgrk3vZk61bpEelTbIPIm/hfQI\"",
		"mtime": "2026-12-29T00:17:36.115Z",
		"size": 135997,
		"path": "../public/assets/browser-BvNHYWII.js"
	},
	"/assets/data-table-C6P4JZh4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13abd-qIKEOhaBpu1bXZq9SwaX2tu1jjg\"",
		"mtime": "2026-12-29T00:17:36.116Z",
		"size": 80573,
		"path": "../public/assets/data-table-C6P4JZh4.js"
	},
	"/assets/db-CTt_lIus.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12950-zqmj2RLRFH+wRLiYgLerwwMVexI\"",
		"mtime": "2026-12-29T00:17:36.116Z",
		"size": 76112,
		"path": "../public/assets/db-CTt_lIus.js"
	},
	"/assets/dialog-CENnCh11.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"da3-XWaNvri5fB/fcMRFy8QuDGijXLY\"",
		"mtime": "2026-12-29T00:17:36.116Z",
		"size": 3491,
		"path": "../public/assets/dialog-CENnCh11.js"
	},
	"/assets/dist-D291B53t.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c25-3XGQfFDWdbWJGLiPEPNsF8oQsos\"",
		"mtime": "2026-12-29T00:17:36.116Z",
		"size": 7205,
		"path": "../public/assets/dist-D291B53t.js"
	},
	"/assets/dist-Cm_wjukO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ecd6-Km6p8VNK/gkCg0j4XtCBnp0JbqI\"",
		"mtime": "2026-12-29T00:17:36.116Z",
		"size": 60630,
		"path": "../public/assets/dist-Cm_wjukO.js"
	},
	"/assets/dist-CbFI1a34.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4eec-M3Hr8Ogv5fsnfjhsskXE4vnv/SM\"",
		"mtime": "2026-12-29T00:17:36.116Z",
		"size": 20204,
		"path": "../public/assets/dist-CbFI1a34.js"
	},
	"/assets/dropdown-menu-VNXQtvAd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"31daa-9ppXCDDQdu91+UEyUHtBSVK2OGo\"",
		"mtime": "2026-12-29T00:17:36.117Z",
		"size": 204202,
		"path": "../public/assets/dropdown-menu-VNXQtvAd.js"
	},
	"/assets/dashboard-DfvaWui7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f7008-k9q9WHULSteAglyBUB8wF1iSJWk\"",
		"mtime": "2026-12-29T00:17:36.116Z",
		"size": 1011720,
		"path": "../public/assets/dashboard-DfvaWui7.js"
	},
	"/assets/exports._id-DHs_PjDF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a28e-JQz8R0HuqIQXiTjRMdDknx32DGY\"",
		"mtime": "2026-12-29T00:17:36.117Z",
		"size": 41614,
		"path": "../public/assets/exports._id-DHs_PjDF.js"
	},
	"/assets/exports.index-j-rSZScw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2469-ttHfRMLv6PTemWQ4xWIO2OxQ+zU\"",
		"mtime": "2026-12-29T00:17:36.117Z",
		"size": 9321,
		"path": "../public/assets/exports.index-j-rSZScw.js"
	},
	"/assets/file-down-D6KSqL7H.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"280-iLy0OWsHw0WblZo9dlysO11dH8M\"",
		"mtime": "2026-12-29T00:17:36.117Z",
		"size": 640,
		"path": "../public/assets/file-down-D6KSqL7H.js"
	},
	"/assets/financial-statements-BAngQXBq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3879-dxi+h9+svfpsvtdWehXDre6C7T8\"",
		"mtime": "2026-12-29T00:17:36.117Z",
		"size": 14457,
		"path": "../public/assets/financial-statements-BAngQXBq.js"
	},
	"/assets/hr-Bmhg_U3X.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6867-DOok/MI4+htPNqw8FQIVpuFjYH0\"",
		"mtime": "2026-12-29T00:17:36.117Z",
		"size": 26727,
		"path": "../public/assets/hr-Bmhg_U3X.js"
	},
	"/assets/html2canvas-DOaOVaJ7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"510b3-+R6JKkiI6AEME+vC3r7vPyfNSRU\"",
		"mtime": "2026-12-29T00:17:36.117Z",
		"size": 331955,
		"path": "../public/assets/html2canvas-DOaOVaJ7.js"
	},
	"/assets/index.es-BaMCPpwg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"55afe-ymPjTdwASYjAIn32+5exGLJqDMs\"",
		"mtime": "2026-12-29T00:17:36.117Z",
		"size": 350974,
		"path": "../public/assets/index.es-BaMCPpwg.js"
	},
	"/assets/input-aPI4ZUQa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3286-8/BWpr/8py2+meJyKo/ZpFplCE8\"",
		"mtime": "2026-12-29T00:17:36.117Z",
		"size": 12934,
		"path": "../public/assets/input-aPI4ZUQa.js"
	},
	"/assets/jspdf.plugin.autotable-CzTs7md7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ef85-AlORU68JgwuPmdBHxt0yG7oaAXM\"",
		"mtime": "2026-12-29T00:17:36.118Z",
		"size": 61317,
		"path": "../public/assets/jspdf.plugin.autotable-CzTs7md7.js"
	},
	"/assets/format-Cx2qdv2-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"65e-IRmWKGVsznRDuh07iu1VZnmEs1Q\"",
		"mtime": "2026-12-29T00:17:36.117Z",
		"size": 1630,
		"path": "../public/assets/format-Cx2qdv2-.js"
	},
	"/assets/inventory-C8ofnEQz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"430a-STXhBoi578XQaV345iWs0uI5OFE\"",
		"mtime": "2026-12-29T00:17:36.117Z",
		"size": 17162,
		"path": "../public/assets/inventory-C8ofnEQz.js"
	},
	"/assets/inventory-shared-Bj6kXQWw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1204-7Bn8OJAM+X7G+07+SEhnu17VWtk\"",
		"mtime": "2026-12-29T00:17:36.117Z",
		"size": 4612,
		"path": "../public/assets/inventory-shared-Bj6kXQWw.js"
	},
	"/assets/head-D7y_lhYJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"33ba-HCUR9pQ3lKtbS6Svz2LMUK5YRCc\"",
		"mtime": "2026-12-29T00:17:36.117Z",
		"size": 13242,
		"path": "../public/assets/head-D7y_lhYJ.js"
	},
	"/assets/label-NyrdXPKg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"582-R/gvbzgAAKSADV3OLzC1MrDNJRg\"",
		"mtime": "2026-12-29T00:17:36.118Z",
		"size": 1410,
		"path": "../public/assets/label-NyrdXPKg.js"
	},
	"/assets/logo-m830o262.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c2-AovlMoyaWceMEJwIbLjpPzETl54\"",
		"mtime": "2026-12-29T00:17:36.118Z",
		"size": 962,
		"path": "../public/assets/logo-m830o262.js"
	},
	"/assets/notifications-Ba9UXb9G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"159-9fwuc8oFwKd1xHqr17X2l9/bV5E\"",
		"mtime": "2026-12-29T00:17:36.118Z",
		"size": 345,
		"path": "../public/assets/notifications-Ba9UXb9G.js"
	},
	"/assets/lookups-K1HwQtw8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4804-4lmvNeH4ILFHRqWn2IIsXLnyCN8\"",
		"mtime": "2026-12-29T00:17:36.118Z",
		"size": 18436,
		"path": "../public/assets/lookups-K1HwQtw8.js"
	},
	"/assets/link-Ex2TWnb0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26046-CshQ0Vl14IZHq7YGRJelLpDrLL8\"",
		"mtime": "2026-12-29T00:17:36.118Z",
		"size": 155718,
		"path": "../public/assets/link-Ex2TWnb0.js"
	},
	"/assets/guard-_0CYJyi5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"691-dXPLoIeGjD4f66gz4P3iQG4Jyf4\"",
		"mtime": "2026-12-29T00:17:36.117Z",
		"size": 1681,
		"path": "../public/assets/guard-_0CYJyi5.js"
	},
	"/assets/lines-editor-mOXBIRQ4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1147-wIvW+5tKClzkzsAjZV05K+0F8VI\"",
		"mtime": "2026-12-29T00:17:36.118Z",
		"size": 4423,
		"path": "../public/assets/lines-editor-mOXBIRQ4.js"
	},
	"/assets/index-Djog5RYD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b9bca-m+Vgf1PKe03qQoCv9BvgfZZCAIY\"",
		"mtime": "2026-12-29T00:17:36.115Z",
		"size": 760778,
		"path": "../public/assets/index-Djog5RYD.js"
	},
	"/assets/logistics-CL2ivhWJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4050-+k5VS7aswr7NL9D8up4qNMMXX4Q\"",
		"mtime": "2026-12-29T00:17:36.118Z",
		"size": 16464,
		"path": "../public/assets/logistics-CL2ivhWJ.js"
	},
	"/assets/notifications-BwfJQ_ZU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14f5-uTYhsOsQBIjm9ZOGEoASf/yC1ik\"",
		"mtime": "2026-12-29T00:17:36.118Z",
		"size": 5365,
		"path": "../public/assets/notifications-BwfJQ_ZU.js"
	},
	"/assets/jspdf.es.min-CXrzoZsi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"97e16-95iH9/jAexmf6xfAX7DjlcKPeEQ\"",
		"mtime": "2026-12-29T00:17:36.118Z",
		"size": 622102,
		"path": "../public/assets/jspdf.es.min-CXrzoZsi.js"
	},
	"/assets/package-check-DWnJdJR_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2e8-drQNkPQJlS5JM1SCuhvat+c//m8\"",
		"mtime": "2026-12-29T00:17:36.119Z",
		"size": 744,
		"path": "../public/assets/package-check-DWnJdJR_.js"
	},
	"/assets/payments-EehfF_El.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e7b-QPqHrpFk/TVXiecjyvPxANHYTWs\"",
		"mtime": "2026-12-29T00:17:36.119Z",
		"size": 3707,
		"path": "../public/assets/payments-EehfF_El.js"
	},
	"/assets/payroll._id-CD2AelWA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30e7-562ABUO+PsXWUaOVWBfDi/0KO3w\"",
		"mtime": "2026-12-29T00:17:36.119Z",
		"size": 12519,
		"path": "../public/assets/payroll._id-CD2AelWA.js"
	},
	"/assets/payroll.index-D8d2tmb0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2e3a-oEpLJ7gPBPxc0+Tw+ZpOSQ579k4\"",
		"mtime": "2026-12-29T00:17:36.119Z",
		"size": 11834,
		"path": "../public/assets/payroll.index-D8d2tmb0.js"
	},
	"/assets/plus-rYuOYiMw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18a-LcqR2utk3dyK6MnzlW+tE58IfjQ\"",
		"mtime": "2026-12-29T00:17:36.119Z",
		"size": 394,
		"path": "../public/assets/plus-rYuOYiMw.js"
	},
	"/assets/preload-helper-DxWiKyOd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"889-9hwwmjYl5wSL3MPLF2cPP0U/8uk\"",
		"mtime": "2026-12-29T00:17:36.119Z",
		"size": 2185,
		"path": "../public/assets/preload-helper-DxWiKyOd.js"
	},
	"/assets/processing-BN8TAKRL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4a45-4MfGLdWUh7LpMdTGP+kL1nOLJT0\"",
		"mtime": "2026-12-29T00:17:36.119Z",
		"size": 19013,
		"path": "../public/assets/processing-BN8TAKRL.js"
	},
	"/assets/procurement.index-DQNThEa5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"447b-QG24NgVBgaNinMFVhSrfnfigV5I\"",
		"mtime": "2026-12-29T00:17:36.119Z",
		"size": 17531,
		"path": "../public/assets/procurement.index-DQNThEa5.js"
	},
	"/assets/procurement.po._id-6pTbMyih.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5497-Icd9B9OQyzhO6pqZpdAUsWhCO2A\"",
		"mtime": "2026-12-29T00:17:36.119Z",
		"size": 21655,
		"path": "../public/assets/procurement.po._id-6pTbMyih.js"
	},
	"/assets/procurement.suppliers._id-B40XJ8bV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20be-/h/FyuZSD3MG3aOs3pfVBlD/t8E\"",
		"mtime": "2026-12-29T00:17:36.119Z",
		"size": 8382,
		"path": "../public/assets/procurement.suppliers._id-B40XJ8bV.js"
	},
	"/assets/purify.es-3HLV2OoG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17131-To7wWWvJuNZgO32fUTZz/EZnE1Y\"",
		"mtime": "2026-12-29T00:17:36.119Z",
		"size": 94513,
		"path": "../public/assets/purify.es-3HLV2OoG.js"
	},
	"/assets/receipt-BuB1CC-9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"232-IMW9By6yuZG2Xu1vPpMe9AEhnhs\"",
		"mtime": "2026-12-29T00:17:36.119Z",
		"size": 562,
		"path": "../public/assets/receipt-BuB1CC-9.js"
	},
	"/assets/reports-CXIXuPqB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"605d-iQ7PIHg1SzrC6Ca456DNsT2QSV8\"",
		"mtime": "2026-12-29T00:17:36.119Z",
		"size": 24669,
		"path": "../public/assets/reports-CXIXuPqB.js"
	},
	"/assets/reset-password-BmUbSoFB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9a7-Cuxj6ue+SltK0LXkswqXMXL0sFQ\"",
		"mtime": "2026-12-29T00:17:36.119Z",
		"size": 2471,
		"path": "../public/assets/reset-password-BmUbSoFB.js"
	},
	"/assets/rolldown-runtime-DC62tzP2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a5-iMtVMDUPh2XAnVShcQTYT+USLRA\"",
		"mtime": "2026-12-29T00:17:36.119Z",
		"size": 1445,
		"path": "../public/assets/rolldown-runtime-DC62tzP2.js"
	},
	"/assets/route-CJVbgkwb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17783-cnWSy5Qx6SVnW5GQP2rUk8MSveY\"",
		"mtime": "2026-12-29T00:17:36.119Z",
		"size": 96131,
		"path": "../public/assets/route-CJVbgkwb.js"
	},
	"/assets/ship-BNGjJUwW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"77f-oUpxP7kAIxNY74qWBXNjSNocm9s\"",
		"mtime": "2026-12-29T00:17:36.120Z",
		"size": 1919,
		"path": "../public/assets/ship-BNGjJUwW.js"
	},
	"/assets/settings-XMUFm5xC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8088-z69U7sA+Iyoj3mNcuSPfYXeVSJQ\"",
		"mtime": "2026-12-29T00:17:36.120Z",
		"size": 32904,
		"path": "../public/assets/settings-XMUFm5xC.js"
	},
	"/assets/trash-2-CDdywH_z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26e-bqIXGv2nMzcC/td0NrITwvj5wtI\"",
		"mtime": "2026-12-29T00:17:36.120Z",
		"size": 622,
		"path": "../public/assets/trash-2-CDdywH_z.js"
	},
	"/assets/tabs-DIa0NCCF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21ae-2GbAh5wh4kz3/233l+whqCBUMEY\"",
		"mtime": "2026-12-29T00:17:36.120Z",
		"size": 8622,
		"path": "../public/assets/tabs-DIa0NCCF.js"
	},
	"/assets/triangle-alert-C_ncGjCK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"223-zluN7Uw7P0qNdkrfNsbOynR5KYc\"",
		"mtime": "2026-12-29T00:17:36.120Z",
		"size": 547,
		"path": "../public/assets/triangle-alert-C_ncGjCK.js"
	},
	"/assets/typeof-KEtdrNHU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a7-JTPN923RGbOkVYIGnqQQ1pshyZU\"",
		"mtime": "2026-12-29T00:17:36.120Z",
		"size": 423,
		"path": "../public/assets/typeof-KEtdrNHU.js"
	},
	"/assets/schemas-CUGQ7nnD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26420-hbUcb6o8i//ejbpMkR7XZzzBKPo\"",
		"mtime": "2026-12-29T00:17:36.119Z",
		"size": 156704,
		"path": "../public/assets/schemas-CUGQ7nnD.js"
	},
	"/assets/styles-DDrd4pzM.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"192b3-Ro+JsnwfsXEfV0tlZbbLOJvPvlE\"",
		"mtime": "2026-12-29T00:17:36.121Z",
		"size": 103091,
		"path": "../public/assets/styles-DDrd4pzM.css"
	},
	"/assets/save-D2iWKDp7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24f-cJGKDE67iN8FkPSz8DNTUDaviTw\"",
		"mtime": "2026-12-29T00:17:36.119Z",
		"size": 591,
		"path": "../public/assets/save-D2iWKDp7.js"
	},
	"/assets/ui-DD0MRfP-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d86f-ztMUuiiKNZXl4MiOhp9GBAJIUnU\"",
		"mtime": "2026-12-29T00:17:36.120Z",
		"size": 55407,
		"path": "../public/assets/ui-DD0MRfP-.js"
	},
	"/assets/useMatch-DpEL6ZwQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ed9-o1/M4EkcM0EuBEl9Klhfj+J7jjo\"",
		"mtime": "2026-12-29T00:17:36.120Z",
		"size": 7897,
		"path": "../public/assets/useMatch-DpEL6ZwQ.js"
	},
	"/assets/useNavigate-BKJouCC7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"464-xi1qgk+cbpBmF2NuWyUBDrXg1EI\"",
		"mtime": "2026-12-29T00:17:36.120Z",
		"size": 1124,
		"path": "../public/assets/useNavigate-BKJouCC7.js"
	},
	"/assets/useRouter-ChbspAEv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c0-RJiY94WnF6ZsN5+UVtM9b6M8HnU\"",
		"mtime": "2026-12-29T00:17:36.120Z",
		"size": 960,
		"path": "../public/assets/useRouter-ChbspAEv.js"
	},
	"/assets/users-Dz2c6ceH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"725-BYlhiEM4u6cXwTa3i5pmhRv7+KA\"",
		"mtime": "2026-12-29T00:17:36.120Z",
		"size": 1829,
		"path": "../public/assets/users-Dz2c6ceH.js"
	},
	"/assets/undo-2-BndItKq5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c3-BTTkC071+Q/sgGHiRjhIS8KMOEE\"",
		"mtime": "2026-12-29T00:17:36.120Z",
		"size": 451,
		"path": "../public/assets/undo-2-BndItKq5.js"
	},
	"/assets/wallet-DiCMW1qy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"213-SKvRDZrntxfT+hqFi6kX8Ux2tDQ\"",
		"mtime": "2026-12-29T00:17:36.120Z",
		"size": 531,
		"path": "../public/assets/wallet-DiCMW1qy.js"
	},
	"/assets/upload-B9JN-QVv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f2-t9oEERtbSVzAOJtfWMrn4PBDwfo\"",
		"mtime": "2026-12-29T00:17:36.120Z",
		"size": 498,
		"path": "../public/assets/upload-B9JN-QVv.js"
	},
	"/assets/aistudio/image_9bcea952.png": {
		"type": "image/png",
		"etag": "\"20009-vEW+a2zJ6xBUly23efllw+goW8w\"",
		"mtime": "2026-12-29T00:17:40.816Z",
		"size": 131081,
		"path": "../public/assets/aistudio/image_9bcea952.png"
	},
	"/assets/aistudio/image_c91cc41a.png": {
		"type": "image/png",
		"etag": "\"8ede9-R5+wxJ9YH31HqpD/PivWxTd6HvE\"",
		"mtime": "2026-12-29T00:17:40.816Z",
		"size": 585193,
		"path": "../public/assets/aistudio/image_c91cc41a.png"
	},
	"/assets/utils-DUqdwNLx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e6a3d-VRWXZJP+S6vch0kaHl7mWzcbnzE\"",
		"mtime": "2026-12-29T00:17:36.120Z",
		"size": 944701,
		"path": "../public/assets/utils-DUqdwNLx.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_0jRgqU = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_0jRgqU
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default)].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
//#endregion
//#region #nitro/virtual/tracing
var tracingSrvxPlugins = [];
//#endregion
//#region node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch,
	plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
var node_server_default = {};
//#endregion
export { node_server_default as default };
