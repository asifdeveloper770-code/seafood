import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { a as supabase, d as require_react, i as toast, l as require_jsx_runtime } from "./utils-BXy3gMoN.js";
import { t as useNavigate } from "./useNavigate-YTUFdTmq.js";
import { L as createLucideIcon } from "./dist-CyeHULZt.js";
import { n as Boxes, t as Ship } from "./ship-DrFOsjyy.js";
import { t as Input } from "./input-DexfqyDE.js";
import { t as Button } from "./button-8IxZYsIb.js";
import { t as Label } from "./label-BwS8DYHa.js";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CmgDLysT.js";
import { t as LogoMark } from "./logo-DgHN9XtP.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Anchor = createLucideIcon("anchor", [
	["path", {
		d: "M12 6v16",
		key: "nqf5sj"
	}],
	["path", {
		d: "m19 13 2-1a9 9 0 0 1-18 0l2 1",
		key: "y7qv08"
	}],
	["path", {
		d: "M9 11h6",
		key: "1fldmi"
	}],
	["circle", {
		cx: "12",
		cy: "4",
		r: "2",
		key: "muu5ef"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChartColumn = createLucideIcon("chart-column", [
	["path", {
		d: "M3 3v16a2 2 0 0 0 2 2h16",
		key: "c24i48"
	}],
	["path", {
		d: "M18 17V9",
		key: "2bz60n"
	}],
	["path", {
		d: "M13 17V5",
		key: "1frdt8"
	}],
	["path", {
		d: "M8 17v-3",
		key: "17ska0"
	}]
]);
//#endregion
//#region node_modules/@lovable.dev/cloud-auth-js/dist/index.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var EXPECTED_MESSAGE_TYPE = "authorization_response";
var DEFAULT_OAUTH_BROKER_URL = "/~oauth/initiate";
var DEFAULT_SUPPORTED_OAUTH_ORIGINS = ["https://oauth.lovable.app", "https://lovable.dev"];
var DEFAULT_MOBILE_DEEP_LINK_REDIRECT_URI = "lovable://oauth-callback";
var DEFAULT_DESKTOP_LOCALHOST_REDIRECT_URI = "http://127.0.0.1/iframe-oauth/callback";
var POPUP_CHECK_INTERVAL_MS = 500;
var IFRAME_FALLBACK_TIMEOUT_MS = 12e4;
var POPUP_RESULT_TIMEOUT_MS = 3e5;
var MOBILE_APP_SCHEME_UA_TOKEN = /LovableAppScheme\/([a-z0-9.+-]+)/i;
function mobileDeepLinkRedirectUri(ua) {
	const scheme = MOBILE_APP_SCHEME_UA_TOKEN.exec(ua)?.[1];
	return scheme ? `${scheme}://oauth-callback` : DEFAULT_MOBILE_DEEP_LINK_REDIRECT_URI;
}
function sameOriginRedirectUri(redirectUri) {
	const pageOrigin = window.location.origin;
	if (pageOrigin === "null") return redirectUri;
	let parsed;
	try {
		parsed = new URL(redirectUri, window.location.href);
	} catch {
		return redirectUri;
	}
	if (parsed.origin === pageOrigin) return redirectUri;
	const rewritten = `${pageOrigin}${parsed.pathname}${parsed.search}${parsed.hash}`;
	console.warn(`[cloud-auth-js] redirect_uri origin ${parsed.origin} differs from the page origin ${pageOrigin}; using ${rewritten} so the popup result can reach this window`);
	return rewritten;
}
function startWebMessageListener(supportedOrigins) {
	let resolvePromise;
	const promise = new Promise((resolve) => {
		resolvePromise = resolve;
	});
	const callback = (e) => {
		if (!supportedOrigins.some((origin) => e.origin === origin)) return;
		const data = e.data;
		if (!data || typeof data !== "object") return;
		if (data.type !== EXPECTED_MESSAGE_TYPE) return;
		resolvePromise(data.response);
	};
	const cleanup = () => {
		window.removeEventListener("message", callback);
	};
	window.addEventListener("message", callback);
	return {
		cleanup,
		messagePromise: promise
	};
}
function getPopupDimensions(isInIframe) {
	const hasBrowserPosition = window.screenX !== 0 || window.screenY !== 0 || !isInIframe;
	const width = hasBrowserPosition ? window.outerWidth * .5 : window.screen.width * .5;
	const height = hasBrowserPosition ? window.outerHeight * .5 : window.screen.height * .5;
	return {
		width,
		height,
		left: hasBrowserPosition ? window.screenX + (window.outerWidth - width) / 2 : (window.screen.width - width) / 2,
		top: hasBrowserPosition ? window.screenY + (window.outerHeight - height) / 2 : (window.screen.height - height) / 2
	};
}
function processOAuthResponse(data, expectedState) {
	if (data.state !== expectedState) return { error: /* @__PURE__ */ new Error("State is invalid") };
	if (data.error) {
		if (data.error === "legacy_flow") return { error: /* @__PURE__ */ new Error("This flow is not supported in Preview mode. Please open the app in a new tab to sign in.") };
		return { error: new Error(data.error_description ?? "Sign in failed") };
	}
	if (!data.access_token || !data.refresh_token) return { error: /* @__PURE__ */ new Error("No tokens received") };
	return {
		tokens: {
			access_token: data.access_token,
			refresh_token: data.refresh_token
		},
		error: null
	};
}
function isDevice() {
	const ua = navigator.userAgent;
	if (/iPhone|iPad|iPod|Android/i.test(ua)) return true;
	if (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) return true;
	return false;
}
function generateState() {
	if (typeof crypto !== "undefined" && crypto.getRandomValues) return [...crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");
	return Math.random().toString(36).substring(2) + Date.now().toString(36);
}
function createAuth(config = {}) {
	const oauthBrokerUrl = config.oauthBrokerUrl ?? DEFAULT_OAUTH_BROKER_URL;
	const supportedOAuthOrigins = config.supportedOAuthOrigins ?? DEFAULT_SUPPORTED_OAUTH_ORIGINS;
	async function signInWithOAuth(provider, opts = {}) {
		let isInIframe = false;
		try {
			isInIframe = window.self !== window.top;
		} catch {
			isInIframe = true;
		}
		const ua = navigator.userAgent;
		const isMobileApp = /LovableApp\//.test(ua);
		const isDesktopApp = !isMobileApp && /lovable/i.test(ua);
		const state = generateState();
		let redirectUri = opts.redirect_uri ?? window.location.origin;
		if (isMobileApp && isInIframe) redirectUri = mobileDeepLinkRedirectUri(ua);
		else if (isDesktopApp && isInIframe) redirectUri = DEFAULT_DESKTOP_LOCALHOST_REDIRECT_URI;
		const useWebMessage = isInIframe && !isMobileApp && !isDesktopApp;
		if (useWebMessage) redirectUri = sameOriginRedirectUri(redirectUri);
		const params = new URLSearchParams({
			...opts.extraParams,
			provider,
			redirect_uri: redirectUri,
			state
		});
		if (!isInIframe) {
			window.location.href = `${oauthBrokerUrl}?${params.toString()}`;
			return {
				error: null,
				redirected: true
			};
		}
		if (useWebMessage) params.set("response_mode", "web_message");
		const url = `${oauthBrokerUrl}?${params.toString()}`;
		const { messagePromise, cleanup } = startWebMessageListener(isDesktopApp ? [...supportedOAuthOrigins, window.location.origin] : supportedOAuthOrigins);
		let popup;
		if (isDevice()) popup = window.open(url, "_blank");
		else {
			const { width, height, left, top } = getPopupDimensions(isInIframe);
			popup = window.open(url, "oauth", `width=${width},height=${height},left=${left},top=${top}`);
		}
		if (!popup && (isMobileApp || isDesktopApp)) {
			let webViewTimeoutId;
			const webViewTimeoutPromise = new Promise((_, reject) => {
				webViewTimeoutId = setTimeout(() => {
					reject(/* @__PURE__ */ new Error("OAuth timed out waiting for response"));
				}, IFRAME_FALLBACK_TIMEOUT_MS);
			});
			try {
				return processOAuthResponse(await Promise.race([messagePromise, webViewTimeoutPromise]), state);
			} catch (error) {
				return { error: error instanceof Error ? error : new Error(String(error)) };
			} finally {
				if (webViewTimeoutId) clearTimeout(webViewTimeoutId);
				cleanup();
			}
		}
		if (!popup) {
			cleanup();
			return { error: /* @__PURE__ */ new Error("Popup was blocked") };
		}
		let popupCheckInterval;
		const popupClosedPromise = new Promise((_, reject) => {
			popupCheckInterval = setInterval(() => {
				if (popup.closed) {
					clearInterval(popupCheckInterval);
					reject(/* @__PURE__ */ new Error("Sign in was cancelled"));
				}
			}, POPUP_CHECK_INTERVAL_MS);
		});
		let resultTimeoutId;
		const resultTimeoutPromise = new Promise((_, reject) => {
			resultTimeoutId = setTimeout(() => {
				reject(/* @__PURE__ */ new Error("Sign-in timed out waiting for the sign-in window. If it is still open, finish there, or open the app in a new browser tab to sign in."));
			}, POPUP_RESULT_TIMEOUT_MS);
		});
		try {
			return processOAuthResponse(await Promise.race([
				messagePromise,
				popupClosedPromise,
				resultTimeoutPromise
			]), state);
		} catch (error) {
			return { error: error instanceof Error ? error : new Error(String(error)) };
		} finally {
			clearTimeout(resultTimeoutId);
			clearInterval(popupCheckInterval);
			cleanup();
			popup?.close();
		}
	}
	return { signInWithOAuth };
}
function createLovableAuth(config = {}) {
	return createAuth(config);
}
//#endregion
//#region src/integrations/lovable/index.ts
var lovableAuth = createLovableAuth();
var lovable = { auth: { signInWithOAuth: async (provider, opts) => {
	const result = await lovableAuth.signInWithOAuth(provider, {
		...opts,
		extraParams: { ...opts?.extraParams }
	});
	if (result.redirected) return result;
	if (result.error) return result;
	try {
		await supabase.auth.setSession(result.tokens);
	} catch (e) {
		return { error: e instanceof Error ? e : new Error(String(e)) };
	}
	return result;
} } };
//#endregion
//#region src/routes/auth.tsx?tsr-split=component
var import_jsx_runtime = require_jsx_runtime();
function GoogleG() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 48 48",
		className: "size-4",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#FFC107",
				d: "M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#FF3D00",
				d: "m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#4CAF50",
				d: "M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#1976D2",
				d: "M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"
			})
		]
	});
}
function AuthPage() {
	const navigate = useNavigate();
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	const [mode, setMode] = (0, import_react.useState)("signin");
	async function signIn(e) {
		e.preventDefault();
		setBusy(true);
		const { error } = await supabase.auth.signInWithPassword({
			email,
			password
		});
		setBusy(false);
		if (error) {
			toast.error(error.message);
			return;
		}
		navigate({ to: "/dashboard" });
	}
	async function signUp(e) {
		e.preventDefault();
		setBusy(true);
		const { data, error } = await supabase.auth.signUp({
			email,
			password,
			options: {
				emailRedirectTo: window.location.origin,
				data: { full_name: name }
			}
		});
		setBusy(false);
		if (error) {
			toast.error(error.message);
			return;
		}
		if (data.session) navigate({ to: "/dashboard" });
		else toast.success("Check your email to confirm your account, then sign in.");
	}
	async function forgot(e) {
		e.preventDefault();
		setBusy(true);
		const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
		setBusy(false);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success("If that email has an account, a reset link is on its way.");
		setMode("signin");
	}
	async function google() {
		if ((await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin })).error) toast.error("Google sign-in failed. Please try again.");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid min-h-screen lg:grid-cols-[1.1fr_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "relative hidden overflow-hidden bg-hero p-12 text-sidebar-accent-foreground lg:flex lg:flex-col lg:justify-between",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoMark, { className: "size-10" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg font-semibold",
						children: "SeaTrade ERP"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-sidebar-foreground",
						children: "Karachi · Seoul · Dubai · Guangzhou"
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-lg",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-4xl font-semibold leading-tight",
							children: "Complete control over your seafood export business."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sidebar-foreground",
							children: "From the fish harbour jetty to the buyer's cold store: every kilogram traced, every rupee posted, every shipment on schedule."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-10 grid grid-cols-2 gap-4 text-sm",
							children: [
								[Anchor, "Supplier-to-shipment batch traceability"],
								[Boxes, "Live stock with export allocations"],
								[Ship, "Shipment timeline and export documents"],
								[ChartColumn, "Double-entry accounts and live profitability"]
							].map(([Icon, t]) => {
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-2 rounded-md border border-sidebar-border/60 bg-sidebar/40 p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "mt-0.5 size-4 shrink-0 text-sidebar-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t })]
								}, t);
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-sidebar-foreground",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" SeaTrade ERP"
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "flex items-center justify-center p-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-8 flex items-center gap-3 lg:hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoMark, { className: "size-9" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg font-semibold",
						children: "SeaTrade ERP"
					})]
				}), mode === "forgot" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: forgot,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl font-semibold",
							children: "Reset password"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: "We'll email you a link to set a new password."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "r-email",
								children: "Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "r-email",
								type: "email",
								required: true,
								value: email,
								onChange: (e) => setEmail(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							className: "w-full",
							disabled: busy,
							children: "Send reset link"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "link",
							className: "w-full",
							onClick: () => setMode("signin"),
							children: "Back to sign in"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl font-semibold",
						children: "Welcome"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: "Sign in to manage procurement, stock, exports and accounts."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						className: "mt-6 w-full",
						onClick: google,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleG, {}), " Continue with Google"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "my-5 flex items-center gap-3 text-xs text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-border" }),
							"or",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-border" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
						value: mode,
						onValueChange: (v) => setMode(v),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
								className: "grid w-full grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "signin",
									children: "Sign in"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "signup",
									children: "Create account"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
								value: "signin",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: signIn,
									className: "space-y-4 pt-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "email",
												children: "Email"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "email",
												type: "email",
												required: true,
												autoComplete: "email",
												value: email,
												onChange: (e) => setEmail(e.target.value)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "password",
													children: "Password"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													className: "text-xs text-teal hover:underline",
													onClick: () => setMode("forgot"),
													children: "Forgot password?"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "password",
												type: "password",
												required: true,
												autoComplete: "current-password",
												value: password,
												onChange: (e) => setPassword(e.target.value)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "submit",
											className: "w-full",
											disabled: busy,
											children: busy ? "Signing in…" : "Sign in"
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
								value: "signup",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: signUp,
									className: "space-y-4 pt-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "name",
												children: "Full name"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "name",
												required: true,
												value: name,
												onChange: (e) => setName(e.target.value)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "s-email",
												children: "Work email"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "s-email",
												type: "email",
												required: true,
												autoComplete: "email",
												value: email,
												onChange: (e) => setEmail(e.target.value)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "s-password",
												children: "Password"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "s-password",
												type: "password",
												required: true,
												minLength: 8,
												autoComplete: "new-password",
												value: password,
												onChange: (e) => setPassword(e.target.value)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "submit",
											className: "w-full",
											disabled: busy,
											children: busy ? "Creating…" : "Create account"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: "The first account becomes the Administrator. Later accounts start as Staff until an Administrator assigns a role."
										})
									]
								})
							})
						]
					})
				] })]
			})
		})]
	});
}
//#endregion
export { AuthPage as component };
