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
		"mtime": "2026-12-29T00:03:22.294Z",
		"size": 339,
		"path": "../public/favicon.svg"
	},
	"/assets/accounting-CO5nmHPO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9343-a/SWZExV5loiEraIIAPXXKUUXek\"",
		"mtime": "2026-12-29T00:03:16.788Z",
		"size": 37699,
		"path": "../public/assets/accounting-CO5nmHPO.js"
	},
	"/assets/arrow-left-CKiH5Cbl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a0-EQhzbuqL+QreLiXrZZ7F3lFiYTg\"",
		"mtime": "2026-12-29T00:03:16.788Z",
		"size": 416,
		"path": "../public/assets/arrow-left-CKiH5Cbl.js"
	},
	"/assets/arrow-right-left-CM592cxL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"221-o6/7bsJP+Vbm79CSDo54YtC/lnw\"",
		"mtime": "2026-12-29T00:03:16.788Z",
		"size": 545,
		"path": "../public/assets/arrow-right-left-CM592cxL.js"
	},
	"/assets/audit-Jkd7qerN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1070-Dznm5vp6h4uHyZPOUkrbZZqNtHw\"",
		"mtime": "2026-12-29T00:03:16.788Z",
		"size": 4208,
		"path": "../public/assets/audit-Jkd7qerN.js"
	},
	"/assets/auth-BITCnM0w.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58fe-LxD4KgE4ZhgQ9iGl1iZpHPEAXxY\"",
		"mtime": "2026-12-29T00:03:16.788Z",
		"size": 22782,
		"path": "../public/assets/auth-BITCnM0w.js"
	},
	"/assets/browser-mBwH8jN0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a13-Cj9Bugo8LGjdFQt0P9ZKGIUOKH0\"",
		"mtime": "2026-12-29T00:03:16.789Z",
		"size": 23059,
		"path": "../public/assets/browser-mBwH8jN0.js"
	},
	"/assets/browser-BvNHYWII.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2133d-rZgrk3vZk61bpEelTbIPIm/hfQI\"",
		"mtime": "2026-12-29T00:03:16.789Z",
		"size": 135997,
		"path": "../public/assets/browser-BvNHYWII.js"
	},
	"/assets/checkbox-Bs53WPG4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"281c-BPad9l+JV4LUZpy9Vax5ysErqiE\"",
		"mtime": "2026-12-29T00:03:16.789Z",
		"size": 10268,
		"path": "../public/assets/checkbox-Bs53WPG4.js"
	},
	"/assets/button-8IxZYsIb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7b9-FpP5X1deukC4txn1tVguSI47iDk\"",
		"mtime": "2026-12-29T00:03:16.789Z",
		"size": 1977,
		"path": "../public/assets/button-8IxZYsIb.js"
	},
	"/assets/commodities-lY7Gkur-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23fb-Jlr34YpqV1KitBRqCyvAIWAzvQM\"",
		"mtime": "2026-12-29T00:03:16.789Z",
		"size": 9211,
		"path": "../public/assets/commodities-lY7Gkur-.js"
	},
	"/assets/circle-check-CoIV4QYG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b7-QxVyQzGeW55w1YtFRSOfXKaWrhg\"",
		"mtime": "2026-12-29T00:03:16.789Z",
		"size": 439,
		"path": "../public/assets/circle-check-CoIV4QYG.js"
	},
	"/assets/confirm-uz3hsx97.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2786-MUxe5GFyB/Xq7ZgZmjYu7KixTAA\"",
		"mtime": "2026-12-29T00:03:16.789Z",
		"size": 10118,
		"path": "../public/assets/confirm-uz3hsx97.js"
	},
	"/assets/crm.index-WL3tzacs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3982-Vow23dIrHZHinwJnQj5U/iexjhw\"",
		"mtime": "2026-12-29T00:03:16.789Z",
		"size": 14722,
		"path": "../public/assets/crm.index-WL3tzacs.js"
	},
	"/assets/crud-DcnKTXux.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1102-dgPf6BJeD1o0e7s3TXMgTZuaKsA\"",
		"mtime": "2026-12-29T00:03:16.789Z",
		"size": 4354,
		"path": "../public/assets/crud-DcnKTXux.js"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-12-29T00:03:22.294Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/crm.customers._id-B-UQ5ZfA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3373-fVv3RbOwcjyjHCESODXH+6o1yco\"",
		"mtime": "2026-12-29T00:03:16.789Z",
		"size": 13171,
		"path": "../public/assets/crm.customers._id-B-UQ5ZfA.js"
	},
	"/assets/db-Bn6e-sDw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12950-UrmI5CXXR5yqs4XUPUCbnBEd0U4\"",
		"mtime": "2026-12-29T00:03:16.790Z",
		"size": 76112,
		"path": "../public/assets/db-Bn6e-sDw.js"
	},
	"/assets/dist-BlYHV6wl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4eec-MQA5IkZO3y8lZDbQHk6Hh6TmwiU\"",
		"mtime": "2026-12-29T00:03:16.790Z",
		"size": 20204,
		"path": "../public/assets/dist-BlYHV6wl.js"
	},
	"/assets/dist-CyeHULZt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ecd6-2uBXX3CCgm2oYOr8lK2CnIgBliQ\"",
		"mtime": "2026-12-29T00:03:16.790Z",
		"size": 60630,
		"path": "../public/assets/dist-CyeHULZt.js"
	},
	"/assets/dist-DjQp78JP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c25-4zeNBotzYD0mAIdeAmYNabeqE1A\"",
		"mtime": "2026-12-29T00:03:16.790Z",
		"size": 7205,
		"path": "../public/assets/dist-DjQp78JP.js"
	},
	"/assets/dropdown-menu-ClQ8cT-R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"31daa-dgIti5nfS+trm2c6GoDu06mrb2Y\"",
		"mtime": "2026-12-29T00:03:16.790Z",
		"size": 204202,
		"path": "../public/assets/dropdown-menu-ClQ8cT-R.js"
	},
	"/assets/dialog-BHITw0id.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"da3-w7rQGMke1arobBdox7F/2qkln98\"",
		"mtime": "2026-12-29T00:03:16.790Z",
		"size": 3491,
		"path": "../public/assets/dialog-BHITw0id.js"
	},
	"/assets/data-table-BXhQO_JZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13abd-M54fLks5W31Nk+bIQv7CmUDSdo8\"",
		"mtime": "2026-12-29T00:03:16.790Z",
		"size": 80573,
		"path": "../public/assets/data-table-BXhQO_JZ.js"
	},
	"/assets/dashboard-CxK9os92.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f7008-yRjvDXh8+W+2xWXnoUEGOJ1IUlI\"",
		"mtime": "2026-12-29T00:03:16.790Z",
		"size": 1011720,
		"path": "../public/assets/dashboard-CxK9os92.js"
	},
	"/assets/exports._id-DJkMOMkT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a28e-OAF1v1qBnz19O5BVblptwT6PjB4\"",
		"mtime": "2026-12-29T00:03:16.790Z",
		"size": 41614,
		"path": "../public/assets/exports._id-DJkMOMkT.js"
	},
	"/assets/file-down-CUG8-PpN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"280-GmsdQovSu0spapYEq8OLq00VK1k\"",
		"mtime": "2026-12-29T00:03:16.791Z",
		"size": 640,
		"path": "../public/assets/file-down-CUG8-PpN.js"
	},
	"/assets/financial-statements-D7KYzej4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3879-l8bBMZ88jH/NmP6FdfxZb94jwmM\"",
		"mtime": "2026-12-29T00:03:16.791Z",
		"size": 14457,
		"path": "../public/assets/financial-statements-D7KYzej4.js"
	},
	"/assets/format-Cx2qdv2-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"65e-IRmWKGVsznRDuh07iu1VZnmEs1Q\"",
		"mtime": "2026-12-29T00:03:16.791Z",
		"size": 1630,
		"path": "../public/assets/format-Cx2qdv2-.js"
	},
	"/assets/guard-CuVAat6E.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"691-wtj1gD10nZhcHea33IkjImxBu74\"",
		"mtime": "2026-12-29T00:03:16.791Z",
		"size": 1681,
		"path": "../public/assets/guard-CuVAat6E.js"
	},
	"/assets/exports.index-DBz5eeBw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2469-9YxHCuZ8zlDEM1mp+H966Ce8qLk\"",
		"mtime": "2026-12-29T00:03:16.790Z",
		"size": 9321,
		"path": "../public/assets/exports.index-DBz5eeBw.js"
	},
	"/assets/inventory-shared-BB3blFvD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1204-2xa4QNnwf+kBS4rOoTtWH6o0SZ8\"",
		"mtime": "2026-12-29T00:03:16.791Z",
		"size": 4612,
		"path": "../public/assets/inventory-shared-BB3blFvD.js"
	},
	"/assets/html2canvas-DOaOVaJ7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"510b3-+R6JKkiI6AEME+vC3r7vPyfNSRU\"",
		"mtime": "2026-12-29T00:03:16.791Z",
		"size": 331955,
		"path": "../public/assets/html2canvas-DOaOVaJ7.js"
	},
	"/assets/label-BwS8DYHa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"582-tLpQb5O405wj1YhYvZTOveUvyNc\"",
		"mtime": "2026-12-29T00:03:16.791Z",
		"size": 1410,
		"path": "../public/assets/label-BwS8DYHa.js"
	},
	"/assets/jspdf.plugin.autotable-CzTs7md7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ef85-AlORU68JgwuPmdBHxt0yG7oaAXM\"",
		"mtime": "2026-12-29T00:03:16.791Z",
		"size": 61317,
		"path": "../public/assets/jspdf.plugin.autotable-CzTs7md7.js"
	},
	"/assets/logistics-DEW0aCuN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4050-PF51Th6/skciarez5hdldK1TO28\"",
		"mtime": "2026-12-29T00:03:16.792Z",
		"size": 16464,
		"path": "../public/assets/logistics-DEW0aCuN.js"
	},
	"/assets/logo-DgHN9XtP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c2-1Aq8MOqr/JfDI9kFRLRn1WePpk8\"",
		"mtime": "2026-12-29T00:03:16.792Z",
		"size": 962,
		"path": "../public/assets/logo-DgHN9XtP.js"
	},
	"/assets/lookups-3FvI5Q-E.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4804-MRBA/bsVTX3ehw5QzS/9hddA5z8\"",
		"mtime": "2026-12-29T00:03:16.792Z",
		"size": 18436,
		"path": "../public/assets/lookups-3FvI5Q-E.js"
	},
	"/assets/notifications-CcGR3Jer.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"159-oJDAPBZjd9qhjRfF3z3Mrv0ehso\"",
		"mtime": "2026-12-29T00:03:16.792Z",
		"size": 345,
		"path": "../public/assets/notifications-CcGR3Jer.js"
	},
	"/assets/link-DNvfJWC0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26046-kfXqHYM4VxYIYaQSEEBsOUP3480\"",
		"mtime": "2026-12-29T00:03:16.792Z",
		"size": 155718,
		"path": "../public/assets/link-DNvfJWC0.js"
	},
	"/assets/inventory-KnOaL1BL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"430a-fGNDmKoCqfo2234gbSJp3UOub/0\"",
		"mtime": "2026-12-29T00:03:16.791Z",
		"size": 17162,
		"path": "../public/assets/inventory-KnOaL1BL.js"
	},
	"/assets/notifications-DUTF8yK3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14f5-wUqgbv0DDSaPnrGsXHBuHEKbo84\"",
		"mtime": "2026-12-29T00:03:16.792Z",
		"size": 5365,
		"path": "../public/assets/notifications-DUTF8yK3.js"
	},
	"/assets/input-DexfqyDE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3286-MVeRER3rRg3+9+CqVYpNz4p6T/w\"",
		"mtime": "2026-12-29T00:03:16.791Z",
		"size": 12934,
		"path": "../public/assets/input-DexfqyDE.js"
	},
	"/assets/head-DXsVelJ-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"33ba-HOcrWR7hDWF9byOMTyDy4l9Osl4\"",
		"mtime": "2026-12-29T00:03:16.791Z",
		"size": 13242,
		"path": "../public/assets/head-DXsVelJ-.js"
	},
	"/assets/hr-CWGLqkqz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6867-3OBJv0z+1s0lF+hkP61NNXmyyco\"",
		"mtime": "2026-12-29T00:03:16.791Z",
		"size": 26727,
		"path": "../public/assets/hr-CWGLqkqz.js"
	},
	"/assets/lines-editor-B6PSy_rF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1147-EiCF6UbtEwksadEW8Ultx0e0VCU\"",
		"mtime": "2026-12-29T00:03:16.791Z",
		"size": 4423,
		"path": "../public/assets/lines-editor-B6PSy_rF.js"
	},
	"/assets/index.es-BaMCPpwg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"55afe-ymPjTdwASYjAIn32+5exGLJqDMs\"",
		"mtime": "2026-12-29T00:03:16.791Z",
		"size": 350974,
		"path": "../public/assets/index.es-BaMCPpwg.js"
	},
	"/assets/jspdf.es.min-CXrzoZsi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"97e16-95iH9/jAexmf6xfAX7DjlcKPeEQ\"",
		"mtime": "2026-12-29T00:03:16.791Z",
		"size": 622102,
		"path": "../public/assets/jspdf.es.min-CXrzoZsi.js"
	},
	"/assets/index-BxOTC1fK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b9d2e-8Avo7yYrcDXildJTVcUdAyPGUGE\"",
		"mtime": "2026-12-29T00:03:16.788Z",
		"size": 761134,
		"path": "../public/assets/index-BxOTC1fK.js"
	},
	"/assets/package-check-D1TMWNxd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2e8-V0bDhYGa5I3A5yPnH4PIinSl1Nw\"",
		"mtime": "2026-12-29T00:03:16.792Z",
		"size": 744,
		"path": "../public/assets/package-check-D1TMWNxd.js"
	},
	"/assets/payroll._id-objPlYGs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30e7-3Z1n3RSUMzfW45uLytkQH7EppJs\"",
		"mtime": "2026-12-29T00:03:16.792Z",
		"size": 12519,
		"path": "../public/assets/payroll._id-objPlYGs.js"
	},
	"/assets/preload-helper-DxWiKyOd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"889-9hwwmjYl5wSL3MPLF2cPP0U/8uk\"",
		"mtime": "2026-12-29T00:03:16.792Z",
		"size": 2185,
		"path": "../public/assets/preload-helper-DxWiKyOd.js"
	},
	"/assets/processing-DsQCkrlO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4a45-w6Lugx1SdzkDghQwcFN9B/cGRBQ\"",
		"mtime": "2026-12-29T00:03:16.792Z",
		"size": 19013,
		"path": "../public/assets/processing-DsQCkrlO.js"
	},
	"/assets/procurement.index-0fnkoQ6T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"447b-FL6ZHfhvIixB054q+E6qbXf+1bc\"",
		"mtime": "2026-12-29T00:03:16.792Z",
		"size": 17531,
		"path": "../public/assets/procurement.index-0fnkoQ6T.js"
	},
	"/assets/procurement.po._id-Vh-MNk9e.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5497-XymZ1X/erHFlCf2nSlGcQCoYz0s\"",
		"mtime": "2026-12-29T00:03:16.792Z",
		"size": 21655,
		"path": "../public/assets/procurement.po._id-Vh-MNk9e.js"
	},
	"/assets/procurement.suppliers._id-CT19vUIX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20be-msDkyKF3awYQWyjazp56H2TH8m4\"",
		"mtime": "2026-12-29T00:03:16.792Z",
		"size": 8382,
		"path": "../public/assets/procurement.suppliers._id-CT19vUIX.js"
	},
	"/assets/purify.es-3HLV2OoG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17131-To7wWWvJuNZgO32fUTZz/EZnE1Y\"",
		"mtime": "2026-12-29T00:03:16.792Z",
		"size": 94513,
		"path": "../public/assets/purify.es-3HLV2OoG.js"
	},
	"/assets/receipt-DsYhWXCJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"232-0zBVWS+hoIRIJl4QyUgSQneerBk\"",
		"mtime": "2026-12-29T00:03:16.792Z",
		"size": 562,
		"path": "../public/assets/receipt-DsYhWXCJ.js"
	},
	"/assets/reports-BrtlvHzY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"605d-uWOhyaEfRflWxwxKafuTYXZi4GA\"",
		"mtime": "2026-12-29T00:03:16.792Z",
		"size": 24669,
		"path": "../public/assets/reports-BrtlvHzY.js"
	},
	"/assets/reset-password-CapGTqFF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9a7-/Hpcbh4xc9b98Trr5HGEXHVDXEQ\"",
		"mtime": "2026-12-29T00:03:16.793Z",
		"size": 2471,
		"path": "../public/assets/reset-password-CapGTqFF.js"
	},
	"/assets/rolldown-runtime-DC62tzP2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a5-iMtVMDUPh2XAnVShcQTYT+USLRA\"",
		"mtime": "2026-12-29T00:03:16.793Z",
		"size": 1445,
		"path": "../public/assets/rolldown-runtime-DC62tzP2.js"
	},
	"/assets/route-C18gwzro.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17765-1jfQG73BsxshSOiq+iUmb0GLLjQ\"",
		"mtime": "2026-12-29T00:03:16.793Z",
		"size": 96101,
		"path": "../public/assets/route-C18gwzro.js"
	},
	"/assets/save-B_W6aDks.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24f-R0PfYWOzw0MISCbcuueiGAfivh0\"",
		"mtime": "2026-12-29T00:03:16.793Z",
		"size": 591,
		"path": "../public/assets/save-B_W6aDks.js"
	},
	"/assets/schemas-CUGQ7nnD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26420-hbUcb6o8i//ejbpMkR7XZzzBKPo\"",
		"mtime": "2026-12-29T00:03:16.793Z",
		"size": 156704,
		"path": "../public/assets/schemas-CUGQ7nnD.js"
	},
	"/assets/payments-BHcJzbvG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e7b-hdY99HZu23KzOLjtvaFdFMHOHls\"",
		"mtime": "2026-12-29T00:03:16.792Z",
		"size": 3707,
		"path": "../public/assets/payments-BHcJzbvG.js"
	},
	"/assets/ship-DrFOsjyy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"77f-lBrh9ReOebcO3opLn2sdpCXPJpk\"",
		"mtime": "2026-12-29T00:03:16.793Z",
		"size": 1919,
		"path": "../public/assets/ship-DrFOsjyy.js"
	},
	"/assets/styles-DDrd4pzM.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"192b3-Ro+JsnwfsXEfV0tlZbbLOJvPvlE\"",
		"mtime": "2026-12-29T00:03:16.794Z",
		"size": 103091,
		"path": "../public/assets/styles-DDrd4pzM.css"
	},
	"/assets/tabs-CmgDLysT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21ae-xGiS8EDdoX3rjjctSxXx534Hq20\"",
		"mtime": "2026-12-29T00:03:16.793Z",
		"size": 8622,
		"path": "../public/assets/tabs-CmgDLysT.js"
	},
	"/assets/trash-2-VOh3BMjW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26e-ImjhmPIjDaCEjgRHi4jXOeCQdnE\"",
		"mtime": "2026-12-29T00:03:16.793Z",
		"size": 622,
		"path": "../public/assets/trash-2-VOh3BMjW.js"
	},
	"/assets/plus-OK_bugpK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18a-r1MA63fIBtPSDu1XFuQcK0UlA1o\"",
		"mtime": "2026-12-29T00:03:16.792Z",
		"size": 394,
		"path": "../public/assets/plus-OK_bugpK.js"
	},
	"/assets/payroll.index-DHsnPU0M.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2e3a-UESdRmbZxP9G+tZfEXP53Bcnmw0\"",
		"mtime": "2026-12-29T00:03:16.792Z",
		"size": 11834,
		"path": "../public/assets/payroll.index-DHsnPU0M.js"
	},
	"/assets/settings--nLBvkTF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8088-eUafBaXEqof0NBFss0RZM554szE\"",
		"mtime": "2026-12-29T00:03:16.793Z",
		"size": 32904,
		"path": "../public/assets/settings--nLBvkTF.js"
	},
	"/assets/triangle-alert-BUffa0b7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"223-jzsiWuqsW/iLlfPn+npx6zLfsxU\"",
		"mtime": "2026-12-29T00:03:16.793Z",
		"size": 547,
		"path": "../public/assets/triangle-alert-BUffa0b7.js"
	},
	"/assets/typeof-KEtdrNHU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a7-JTPN923RGbOkVYIGnqQQ1pshyZU\"",
		"mtime": "2026-12-29T00:03:16.793Z",
		"size": 423,
		"path": "../public/assets/typeof-KEtdrNHU.js"
	},
	"/assets/ui-C1Q-XUYN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d78a-/JF5L86QBkPZpwiHqRqn479ytPs\"",
		"mtime": "2026-12-29T00:03:16.793Z",
		"size": 55178,
		"path": "../public/assets/ui-C1Q-XUYN.js"
	},
	"/assets/upload-CnanYTwt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f2-fS9X1rEwU/GKHBIwQKju4IQrU0g\"",
		"mtime": "2026-12-29T00:03:16.793Z",
		"size": 498,
		"path": "../public/assets/upload-CnanYTwt.js"
	},
	"/assets/undo-2-RxktHwzn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c3-f62+ikDE+UVQMRT3NCeSIP8namU\"",
		"mtime": "2026-12-29T00:03:16.793Z",
		"size": 451,
		"path": "../public/assets/undo-2-RxktHwzn.js"
	},
	"/assets/useNavigate-YTUFdTmq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"464-CF/7wC1Blx3/7CjkU6uWK/4EPcA\"",
		"mtime": "2026-12-29T00:03:16.793Z",
		"size": 1124,
		"path": "../public/assets/useNavigate-YTUFdTmq.js"
	},
	"/assets/useRouter-D_Xf9_gk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c0-dxDIsyfDdzWTkyM51MDSiX4fgn4\"",
		"mtime": "2026-12-29T00:03:16.793Z",
		"size": 960,
		"path": "../public/assets/useRouter-D_Xf9_gk.js"
	},
	"/assets/users-DhhBqbPH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"725-Ea90glih5bBcufNLOl7z5maS3CY\"",
		"mtime": "2026-12-29T00:03:16.793Z",
		"size": 1829,
		"path": "../public/assets/users-DhhBqbPH.js"
	},
	"/assets/wallet-leFscmtm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"213-1iNver6b8FqEiH+3vuI2i2AXdZ8\"",
		"mtime": "2026-12-29T00:03:16.794Z",
		"size": 531,
		"path": "../public/assets/wallet-leFscmtm.js"
	},
	"/assets/aistudio/image_9bcea952.png": {
		"type": "image/png",
		"etag": "\"20009-vEW+a2zJ6xBUly23efllw+goW8w\"",
		"mtime": "2026-12-29T00:03:22.294Z",
		"size": 131081,
		"path": "../public/assets/aistudio/image_9bcea952.png"
	},
	"/assets/useMatch-CjskeuyB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ed9-ZKAn4mrNjdg6sn+N2pDBZyKDlUA\"",
		"mtime": "2026-12-29T00:03:16.793Z",
		"size": 7897,
		"path": "../public/assets/useMatch-CjskeuyB.js"
	},
	"/assets/utils-BXy3gMoN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e6387-RUQCEyO+nsnLQltZLAZ3Xl3sg1s\"",
		"mtime": "2026-12-29T00:03:16.794Z",
		"size": 942983,
		"path": "../public/assets/utils-BXy3gMoN.js"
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
