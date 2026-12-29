import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { a as supabase, d as require_react, l as require_jsx_runtime, t as cn } from "./utils-DUqdwNLx.js";
import { t as Link } from "./link-Ex2TWnb0.js";
import { t as useRouter } from "./useRouter-ChbspAEv.js";
import { n as useStructuralSharing, r as useSelector } from "./useMatch-DpEL6ZwQ.js";
import { t as useNavigate } from "./useNavigate-BKJouCC7.js";
import { c as useData, d as useAccess, l as AccessProvider, t as DemoBadge, u as ROLE_LABELS } from "./ui-DD0MRfP-.js";
import { i as unwrap, j as useQueryClient } from "./db-CTt_lIus.js";
import { d as Outlet, n as Skeleton, t as PageLoading } from "./index-Djog5RYD.js";
import { A as isNode, I as createContextScope, L as createLucideIcon, N as isTabbableCandidate, O as isFrame, P as isVisible, S as getRootActiveElement, _ as findVisible, b as getOwnerDocument, c as useId, g as createUntabbableRadioCheck, h as composeEventHandlers, j as isRadioInputElement, p as useLayoutEffect2, u as useControllableState, x as getOwnerWindow, y as getNextTabbableCandidates } from "./dist-Cm_wjukO.js";
import { n as Boxes, t as Ship } from "./ship-BNGjJUwW.js";
import { C as useFocusScopeTabBoundary, S as useFocusScopeBranchRegistry, T as DismissableLayerBranch, _ as PortalRegistryProvider, a as DropdownMenuSeparator, b as FocusScopeBranchProvider, c as VisuallyHidden, d as PopperContent, f as createPopperScope, g as Portal, h as useFocusGuards, i as DropdownMenuLabel, l as Popper, m as ReactRemoveScroll, n as DropdownMenuContent, o as DropdownMenuTrigger, p as hideOthers, r as DropdownMenuItem, t as DropdownMenu, u as PopperAnchor, v as usePortalRegistry, w as DismissableLayer, x as useFocusScopeBranch, y as FocusScope } from "./dropdown-menu-VNXQtvAd.js";
import { n as Truck, r as Factory, t as Users } from "./users-Dz2c6ceH.js";
import { t as Wallet } from "./wallet-DiCMW1qy.js";
import { a as DialogOverlay, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog, u as X } from "./dist-CbFI1a34.js";
import { a as Slot$1, i as cva, l as concatAriaDescribedby, n as Primitive, o as createSlot, s as createSlottable, t as Input, u as useComposedRefs } from "./input-aPI4ZUQa.js";
import { t as Button } from "./button-D5Z5VzgK.js";
import { t as Presence } from "./dist-D291B53t.js";
import { t as useNotifications } from "./notifications-Ba9UXb9G.js";
import { t as LogoMark } from "./logo-m830o262.js";
//#region node_modules/@tanstack/react-router/dist/esm/useRouterState.js
/**
* Subscribe to the router's state store with optional selection and
* structural sharing for render optimization.
*
* Options:
* - `select`: Project the full router state to a derived slice
* - `structuralSharing`: Replace-equal semantics for stable references
* - `router`: Read state from a specific router instance instead of context
*
* @returns The selected router state (or the full state by default).
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/useRouterStateHook
*/
function useRouterState(opts) {
	const contextRouter = useRouter({ warn: opts?.router === void 0 });
	const router = opts?.router || contextRouter;
	return useSelector(router.stores.__store, useStructuralSharing(opts, router));
}
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Bell = createLucideIcon("bell", [["path", {
	d: "M10.268 21a2 2 0 0 0 3.464 0",
	key: "vwvbt9"
}], ["path", {
	d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
	key: "11g9vi"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BookOpen = createLucideIcon("book-open", [["path", {
	d: "M12 7v14",
	key: "1akyts"
}], ["path", {
	d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
	key: "ruj8y"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileChartColumnIncreasing = createLucideIcon("file-chart-column-increasing", [
	["path", {
		d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
		key: "1oefj6"
	}],
	["path", {
		d: "M14 2v5a1 1 0 0 0 1 1h5",
		key: "wfsgrz"
	}],
	["path", {
		d: "M8 18v-2",
		key: "qcmpov"
	}],
	["path", {
		d: "M12 18v-4",
		key: "q1q25u"
	}],
	["path", {
		d: "M16 18v-6",
		key: "15y0np"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Fish = createLucideIcon("fish", [
	["path", {
		d: "M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z",
		key: "15baut"
	}],
	["path", {
		d: "M18 12v.5",
		key: "18hhni"
	}],
	["path", {
		d: "M16 17.93a9.77 9.77 0 0 1 0-11.86",
		key: "16dt7o"
	}],
	["path", {
		d: "M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33",
		key: "l9di03"
	}],
	["path", {
		d: "M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4",
		key: "1kjonw"
	}],
	["path", {
		d: "m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98",
		key: "1zlm23"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Handshake = createLucideIcon("handshake", [
	["path", {
		d: "m11 17 2 2a1 1 0 1 0 3-3",
		key: "efffak"
	}],
	["path", {
		d: "m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",
		key: "9pr0kb"
	}],
	["path", {
		d: "m21 3 1 11h-2",
		key: "1tisrp"
	}],
	["path", {
		d: "M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3",
		key: "1uvwmv"
	}],
	["path", {
		d: "M3 4h8",
		key: "1ep09j"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var History = createLucideIcon("history", [
	["path", {
		d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
		key: "1357e3"
	}],
	["path", {
		d: "M3 3v5h5",
		key: "1xhq8a"
	}],
	["path", {
		d: "M12 7v5l4 2",
		key: "1fdv2h"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LayoutDashboard = createLucideIcon("layout-dashboard", [
	["rect", {
		width: "7",
		height: "9",
		x: "3",
		y: "3",
		rx: "1",
		key: "10lvy0"
	}],
	["rect", {
		width: "7",
		height: "5",
		x: "14",
		y: "3",
		rx: "1",
		key: "16une8"
	}],
	["rect", {
		width: "7",
		height: "9",
		x: "14",
		y: "12",
		rx: "1",
		key: "1hutg5"
	}],
	["rect", {
		width: "7",
		height: "5",
		x: "3",
		y: "16",
		rx: "1",
		key: "ldoo1y"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LogOut = createLucideIcon("log-out", [
	["path", {
		d: "m16 17 5-5-5-5",
		key: "1bji2h"
	}],
	["path", {
		d: "M21 12H9",
		key: "dn1m92"
	}],
	["path", {
		d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
		key: "1uf3rs"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var PanelLeft = createLucideIcon("panel-left", [["rect", {
	width: "18",
	height: "18",
	x: "3",
	y: "3",
	rx: "2",
	key: "afitv7"
}], ["path", {
	d: "M9 3v18",
	key: "fh3hqa"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Settings = createLucideIcon("settings", [["path", {
	d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
	key: "1i5ecw"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "3",
	key: "1v7zrd"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ShoppingCart = createLucideIcon("shopping-cart", [
	["circle", {
		cx: "8",
		cy: "21",
		r: "1",
		key: "jimo8o"
	}],
	["circle", {
		cx: "19",
		cy: "21",
		r: "1",
		key: "13723u"
	}],
	["path", {
		d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
		key: "9zh506"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var UserRound = createLucideIcon("user-round", [["circle", {
	cx: "12",
	cy: "8",
	r: "5",
	key: "1hypcn"
}], ["path", {
	d: "M20 21a8 8 0 0 0-16 0",
	key: "rfgkzh"
}]]);
//#endregion
//#region src/hooks/use-mobile.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var MOBILE_BREAKPOINT = 768;
function useIsMobile() {
	const [isMobile, setIsMobile] = import_react.useState(void 0);
	import_react.useEffect(() => {
		const mql = window.matchMedia(`(max-width: 767px)`);
		const onChange = () => {
			setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
		};
		mql.addEventListener("change", onChange);
		setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
		return () => mql.removeEventListener("change", onChange);
	}, []);
	return !!isMobile;
}
//#endregion
//#region node_modules/@radix-ui/react-separator/dist/index.mjs
var import_jsx_runtime = require_jsx_runtime();
var __defProp$2 = Object.defineProperty;
var __name$2 = (target, value) => __defProp$2(target, "name", {
	value,
	configurable: true
});
var Orientation = {
	Horizontal: "horizontal",
	Vertical: "vertical"
};
var DEFAULT_ORIENTATION = Orientation.Horizontal;
var ORIENTATIONS = Object.values(Orientation);
var Separator$1 = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name$2(function Separator2(props, forwardedRef) {
	const { decorative, orientation: orientationProp = DEFAULT_ORIENTATION, ...domProps } = props;
	const orientation = isValidOrientation(orientationProp) ? orientationProp : DEFAULT_ORIENTATION;
	const ariaOrientation = orientation === Orientation.Vertical ? orientation : void 0;
	const semanticProps = decorative ? { role: "none" } : {
		"aria-orientation": ariaOrientation,
		role: "separator"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
		"data-orientation": orientation,
		...semanticProps,
		...domProps,
		ref: forwardedRef
	});
}, "Separator"));
function isValidOrientation(orientation) {
	return ORIENTATIONS.includes(orientation);
}
__name$2(isValidOrientation, "isValidOrientation");
//#endregion
//#region src/components/ui/separator.tsx
var Separator = import_react.forwardRef(({ className, orientation = "horizontal", decorative = true, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator$1, {
	ref,
	decorative,
	orientation,
	className: cn("shrink-0 bg-border", orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]", className),
	...props
}));
Separator.displayName = Separator$1.displayName;
//#endregion
//#region src/components/ui/sheet.tsx
var Sheet = Dialog;
var SheetPortal = DialogPortal;
var SheetOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
SheetOverlay.displayName = DialogOverlay.displayName;
var sheetVariants = cva("fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out", {
	variants: { side: {
		top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
		bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
		left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
		right: "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
	} },
	defaultVariants: { side: "right" }
});
var SheetContent = import_react.forwardRef(({ side = "right", className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
	ref,
	className: cn(sheetVariants({ side }), className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	}), children]
})] }));
SheetContent.displayName = DialogContent.displayName;
var SheetHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
SheetHeader.displayName = "SheetHeader";
var SheetFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
SheetFooter.displayName = "SheetFooter";
var SheetTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
	ref,
	className: cn("text-lg font-semibold text-foreground", className),
	...props
}));
SheetTitle.displayName = DialogTitle.displayName;
var SheetDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
SheetDescription.displayName = DialogDescription.displayName;
//#endregion
//#region node_modules/@radix-ui/react-tooltip/dist/index.mjs
var __defProp$1 = Object.defineProperty;
var __name$1 = (target, value) => __defProp$1(target, "name", {
	value,
	configurable: true
});
var [createTooltipContext, createTooltipScope] = createContextScope("Tooltip", [createPopperScope]);
var usePopperScope$1 = createPopperScope();
var PROVIDER_NAME = "TooltipProvider";
var DEFAULT_DELAY_DURATION = 700;
var TOOLTIP_OPEN = "tooltip.open";
var [TooltipProviderContextProvider, useTooltipProviderContext] = createTooltipContext(PROVIDER_NAME);
var interactionTrackers = /* @__PURE__ */ new WeakMap();
function trackInteractions(ownerDocument) {
	let tracker = interactionTrackers.get(ownerDocument);
	if (!tracker) {
		const newTracker = {
			isPointer: false,
			users: 0,
			handlePointerDown: /* @__PURE__ */ __name$1(() => newTracker.isPointer = true, "handlePointerDown"),
			handleKeyDown: /* @__PURE__ */ __name$1(() => newTracker.isPointer = false, "handleKeyDown")
		};
		ownerDocument.addEventListener("pointerdown", newTracker.handlePointerDown, true);
		ownerDocument.addEventListener("keydown", newTracker.handleKeyDown, true);
		interactionTrackers.set(ownerDocument, newTracker);
		tracker = newTracker;
	}
	const current = tracker;
	current.users++;
	return () => {
		current.users--;
		if (current.users > 0) return;
		ownerDocument.removeEventListener("pointerdown", current.handlePointerDown, true);
		ownerDocument.removeEventListener("keydown", current.handleKeyDown, true);
		interactionTrackers.delete(ownerDocument);
	};
}
__name$1(trackInteractions, "trackInteractions");
var isLastInteractionPointer = /* @__PURE__ */ __name$1((ownerDocument) => interactionTrackers.get(ownerDocument)?.isPointer ?? false, "isLastInteractionPointer");
var TooltipProvider$1 = /* @__PURE__ */ __name$1((props) => {
	const { __scopeTooltip, delayDuration = DEFAULT_DELAY_DURATION, skipDelayDuration = 300, disableHoverableContent = false, children } = props;
	const isOpenDelayedRef = import_react.useRef(true);
	const isPointerInTransitRef = import_react.useRef(false);
	const skipDelayTimerRef = import_react.useRef(0);
	const skipDelayDurationRef = import_react.useRef(skipDelayDuration);
	useLayoutEffect2(() => {
		skipDelayDurationRef.current = skipDelayDuration;
	}, [skipDelayDuration]);
	import_react.useEffect(() => {
		return () => window.clearTimeout(skipDelayTimerRef.current);
	}, []);
	import_react.useEffect(() => trackInteractions(getOwnerDocument(null)), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipProviderContextProvider, {
		scope: __scopeTooltip,
		isOpenDelayedRef,
		delayDuration,
		onOpen: import_react.useCallback(() => {
			if (skipDelayDurationRef.current <= 0) return;
			window.clearTimeout(skipDelayTimerRef.current);
			isOpenDelayedRef.current = false;
		}, []),
		onClose: import_react.useCallback(() => {
			if (skipDelayDurationRef.current <= 0) return;
			window.clearTimeout(skipDelayTimerRef.current);
			skipDelayTimerRef.current = window.setTimeout(() => isOpenDelayedRef.current = true, skipDelayDurationRef.current);
		}, []),
		isPointerInTransitRef,
		onPointerInTransitChange: import_react.useCallback((inTransit) => {
			isPointerInTransitRef.current = inTransit;
		}, []),
		disableHoverableContent,
		children
	});
}, "TooltipProvider");
var TOOLTIP_NAME = "Tooltip";
var [TooltipContextProvider, useTooltipContext] = createTooltipContext(TOOLTIP_NAME);
var Tooltip$1 = /* @__PURE__ */ __name$1((props) => {
	const { __scopeTooltip, children, open: openProp, defaultOpen, onOpenChange, disableHoverableContent: disableHoverableContentProp, delayDuration: delayDurationProp } = props;
	const providerContext = useTooltipProviderContext(TOOLTIP_NAME, props.__scopeTooltip);
	const popperScope = usePopperScope$1(__scopeTooltip);
	const triggerRef = import_react.useRef(null);
	const [triggerChangeListeners] = import_react.useState(() => /* @__PURE__ */ new Set());
	const onTriggerChange = import_react.useCallback((trigger) => {
		triggerRef.current = trigger;
		for (const listener of triggerChangeListeners) listener(trigger);
	}, [triggerChangeListeners]);
	const subscribeToTriggerChange = import_react.useCallback((listener) => {
		triggerChangeListeners.add(listener);
		return () => {
			triggerChangeListeners.delete(listener);
		};
	}, [triggerChangeListeners]);
	const [contentIdState, setContentId] = import_react.useState(void 0);
	const generatedContentId = useId();
	const openTimerRef = import_react.useRef(0);
	const disableHoverableContent = disableHoverableContentProp ?? providerContext.disableHoverableContent;
	const delayDuration = delayDurationProp ?? providerContext.delayDuration;
	const wasOpenDelayedRef = import_react.useRef(false);
	const contentId = contentIdState ?? generatedContentId;
	const [open, setOpen] = useControllableState({
		prop: openProp,
		defaultProp: defaultOpen ?? false,
		onChange: onOpenChange,
		caller: TOOLTIP_NAME
	});
	const isOpenRequestedRef = import_react.useRef(false);
	const contentIdRef = import_react.useRef(contentId);
	useLayoutEffect2(() => {
		contentIdRef.current = contentId;
	}, [contentId]);
	const { onOpen: onProviderOpen, onClose: onProviderClose } = providerContext;
	useLayoutEffect2(() => {
		if (!open || !isOpenRequestedRef.current) return;
		isOpenRequestedRef.current = false;
		onProviderOpen();
		document.dispatchEvent(new CustomEvent(TOOLTIP_OPEN, { detail: contentIdRef.current }));
		return () => onProviderClose();
	}, [
		open,
		onProviderOpen,
		onProviderClose
	]);
	const stateAttribute = import_react.useMemo(() => {
		return open ? wasOpenDelayedRef.current ? "delayed-open" : "instant-open" : "closed";
	}, [open]);
	const handleOpen = import_react.useCallback(() => {
		window.clearTimeout(openTimerRef.current);
		openTimerRef.current = 0;
		wasOpenDelayedRef.current = false;
		isOpenRequestedRef.current = true;
		setOpen(true);
	}, [setOpen]);
	const cancelOpen = import_react.useCallback(() => {
		window.clearTimeout(openTimerRef.current);
		openTimerRef.current = 0;
		if (isOpenRequestedRef.current) openTimerRef.current = window.setTimeout(() => {
			isOpenRequestedRef.current = false;
			openTimerRef.current = 0;
		}, 0);
	}, []);
	const handleClose = import_react.useCallback(() => {
		cancelOpen();
		setOpen(false);
	}, [cancelOpen, setOpen]);
	const handleDelayedOpen = import_react.useCallback(() => {
		window.clearTimeout(openTimerRef.current);
		openTimerRef.current = window.setTimeout(() => {
			wasOpenDelayedRef.current = true;
			isOpenRequestedRef.current = true;
			setOpen(true);
			openTimerRef.current = 0;
		}, delayDuration);
	}, [delayDuration, setOpen]);
	import_react.useEffect(() => {
		return () => {
			if (openTimerRef.current) {
				window.clearTimeout(openTimerRef.current);
				openTimerRef.current = 0;
			}
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Popper, {
		...popperScope,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContextProvider, {
			scope: __scopeTooltip,
			contentId,
			setContentId,
			open,
			stateAttribute,
			triggerRef,
			onTriggerChange,
			subscribeToTriggerChange,
			onTriggerEnter: import_react.useCallback(() => {
				if (providerContext.isOpenDelayedRef.current) handleDelayedOpen();
				else handleOpen();
			}, [
				providerContext.isOpenDelayedRef,
				handleDelayedOpen,
				handleOpen
			]),
			onTriggerLeave: import_react.useCallback(() => {
				if (disableHoverableContent) handleClose();
				else cancelOpen();
			}, [
				cancelOpen,
				handleClose,
				disableHoverableContent
			]),
			onOpen: handleOpen,
			onClose: handleClose,
			disableHoverableContent,
			children
		})
	});
}, "Tooltip");
var TRIGGER_NAME$1 = "TooltipTrigger";
var TooltipTrigger$1 = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name$1(function TooltipTrigger2(props, forwardedRef) {
	const { __scopeTooltip, "aria-describedby": ariaDescribedby, ...triggerProps } = props;
	const context = useTooltipContext(TRIGGER_NAME$1, __scopeTooltip);
	const providerContext = useTooltipProviderContext(TRIGGER_NAME$1, __scopeTooltip);
	const popperScope = usePopperScope$1(__scopeTooltip);
	const onTriggerChange = context.onTriggerChange;
	const triggerElementRef = import_react.useRef(null);
	const triggerRef = import_react.useCallback((node) => {
		triggerElementRef.current = node;
		if (node) onTriggerChange(node);
	}, [onTriggerChange]);
	const composedRefs = useComposedRefs(forwardedRef, triggerRef);
	const isPointerDownRef = import_react.useRef(false);
	const hasPointerMoveOpenedRef = import_react.useRef(false);
	const isWindowBlurredRef = import_react.useRef(false);
	const handlePointerUp = import_react.useCallback(() => isPointerDownRef.current = false, []);
	import_react.useEffect(() => {
		const ownerDocument = getOwnerDocument(triggerElementRef.current);
		return () => ownerDocument.removeEventListener("pointerup", handlePointerUp);
	}, [handlePointerUp]);
	import_react.useEffect(() => trackInteractions(getOwnerDocument(triggerElementRef.current)), []);
	const { open, onClose } = context;
	const handleBlur = import_react.useCallback(/* @__PURE__ */ __name$1(function handleBlur2() {
		getOwnerWindow(triggerElementRef.current).removeEventListener("blur", handleBlur2);
		hasPointerMoveOpenedRef.current = false;
		onClose();
	}, "handleBlur"), [onClose]);
	import_react.useEffect(() => {
		const ownerWindow = getOwnerWindow(triggerElementRef.current);
		if (open && hasPointerMoveOpenedRef.current) ownerWindow.addEventListener("blur", handleBlur);
		return () => ownerWindow.removeEventListener("blur", handleBlur);
	}, [open, handleBlur]);
	import_react.useEffect(() => {
		const ownerWindow = getOwnerWindow(triggerElementRef.current);
		let resetFrame;
		const cancelReset = /* @__PURE__ */ __name$1(() => {
			if (resetFrame !== void 0) {
				ownerWindow.cancelAnimationFrame(resetFrame);
				resetFrame = void 0;
			}
		}, "cancelReset");
		const handleWindowBlur = /* @__PURE__ */ __name$1(() => {
			cancelReset();
			const trigger = triggerElementRef.current;
			isWindowBlurredRef.current = trigger !== null && getRootActiveElement(trigger) === trigger;
		}, "handleWindowBlur");
		const handleWindowFocus = /* @__PURE__ */ __name$1(() => {
			cancelReset();
			if (isWindowBlurredRef.current) resetFrame = ownerWindow.requestAnimationFrame(() => {
				isWindowBlurredRef.current = false;
				resetFrame = void 0;
			});
		}, "handleWindowFocus");
		ownerWindow.addEventListener("blur", handleWindowBlur);
		ownerWindow.addEventListener("focus", handleWindowFocus);
		return () => {
			ownerWindow.removeEventListener("blur", handleWindowBlur);
			ownerWindow.removeEventListener("focus", handleWindowFocus);
			cancelReset();
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopperAnchor, {
		asChild: true,
		...popperScope,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.button, {
			"aria-describedby": context.open ? concatAriaDescribedby(ariaDescribedby, context.contentId) : ariaDescribedby,
			"data-state": context.stateAttribute,
			...triggerProps,
			ref: composedRefs,
			onPointerMove: composeEventHandlers(props.onPointerMove, (event) => {
				if (event.pointerType === "touch") return;
				if (!hasPointerMoveOpenedRef.current && !providerContext.isPointerInTransitRef.current) {
					context.onTriggerEnter();
					hasPointerMoveOpenedRef.current = true;
					getOwnerWindow(triggerElementRef.current).addEventListener("blur", handleBlur);
				}
			}),
			onPointerLeave: composeEventHandlers(props.onPointerLeave, () => {
				context.onTriggerLeave();
				hasPointerMoveOpenedRef.current = false;
				if (!open) getOwnerWindow(triggerElementRef.current).removeEventListener("blur", handleBlur);
			}),
			onPointerDown: composeEventHandlers(props.onPointerDown, () => {
				if (context.open) context.onClose();
				isPointerDownRef.current = true;
				getOwnerDocument(triggerElementRef.current).addEventListener("pointerup", handlePointerUp, { once: true });
			}),
			onFocus: composeEventHandlers(props.onFocus, () => {
				if (isWindowBlurredRef.current) {
					isWindowBlurredRef.current = false;
					return;
				}
				if (isPointerDownRef.current || isLastInteractionPointer(getOwnerDocument(triggerElementRef.current))) return;
				context.onOpen();
			}),
			onBlur: composeEventHandlers(props.onBlur, handleBlur),
			onClick: composeEventHandlers(props.onClick, context.onClose)
		})
	});
}, "TooltipTrigger"));
var PORTAL_NAME$1 = "TooltipPortal";
var [PortalProvider$1, usePortalContext$1] = createTooltipContext(PORTAL_NAME$1, { forceMount: void 0 });
var TooltipPortal = /* @__PURE__ */ __name$1((props) => {
	const { __scopeTooltip, forceMount, children, container } = props;
	const context = useTooltipContext(PORTAL_NAME$1, __scopeTooltip);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortalProvider$1, {
		scope: __scopeTooltip,
		forceMount,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presence, {
			present: forceMount || context.open,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal, {
				asChild: true,
				container,
				children
			})
		})
	});
}, "TooltipPortal");
var CONTENT_NAME$1 = "TooltipContent";
var TooltipContent$1 = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name$1(function TooltipContent2(props, forwardedRef) {
	const portalContext = usePortalContext$1(CONTENT_NAME$1, props.__scopeTooltip);
	const { forceMount = portalContext.forceMount, side = "top", ...contentProps } = props;
	const context = useTooltipContext(CONTENT_NAME$1, props.__scopeTooltip);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presence, {
		present: forceMount || context.open,
		children: context.disableHoverableContent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContentImpl, {
			side,
			...contentProps,
			ref: forwardedRef
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContentHoverable, {
			side,
			...contentProps,
			ref: forwardedRef
		})
	});
}, "TooltipContent"));
var TooltipContentHoverable = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name$1(function TooltipContentHoverable2(props, forwardedRef) {
	const context = useTooltipContext(CONTENT_NAME$1, props.__scopeTooltip);
	const providerContext = useTooltipProviderContext(CONTENT_NAME$1, props.__scopeTooltip);
	const ref = import_react.useRef(null);
	const composedRefs = useComposedRefs(forwardedRef, ref);
	const [pointerGraceArea, setPointerGraceArea] = import_react.useState(null);
	const { triggerRef, subscribeToTriggerChange, onClose } = context;
	const content = ref.current;
	const [trigger, setTrigger] = import_react.useState(null);
	useLayoutEffect2(() => {
		setTrigger(triggerRef.current);
		return subscribeToTriggerChange(setTrigger);
	}, [triggerRef, subscribeToTriggerChange]);
	const { onPointerInTransitChange } = providerContext;
	const handleRemoveGraceArea = import_react.useCallback(() => {
		setPointerGraceArea(null);
		onPointerInTransitChange(false);
	}, [onPointerInTransitChange]);
	const handleCreateGraceArea = import_react.useCallback((event, hoverTarget) => {
		const currentTarget = event.currentTarget;
		const isCrossDocument = getOwnerDocument(currentTarget) !== getOwnerDocument(hoverTarget);
		const currentOffset = isCrossDocument ? getFrameOffset(currentTarget) : {
			x: 0,
			y: 0
		};
		const targetOffset = isCrossDocument ? getFrameOffset(hoverTarget) : {
			x: 0,
			y: 0
		};
		const exitPoint = {
			x: event.clientX + currentOffset.x,
			y: event.clientY + currentOffset.y
		};
		const paddedExitPoints = getPaddedExitPoints(exitPoint, getExitSideFromRect(exitPoint, offsetRect(currentTarget.getBoundingClientRect(), currentOffset)));
		const hoverTargetPoints = getPointsFromRect(offsetRect(hoverTarget.getBoundingClientRect(), targetOffset));
		const graceArea = getHull([...paddedExitPoints, ...hoverTargetPoints]);
		setPointerGraceArea(graceArea);
		onPointerInTransitChange(true);
	}, [onPointerInTransitChange]);
	import_react.useEffect(() => {
		return () => handleRemoveGraceArea();
	}, [handleRemoveGraceArea]);
	import_react.useEffect(() => {
		if (trigger && content) {
			const handleTriggerLeave = /* @__PURE__ */ __name$1((event) => handleCreateGraceArea(event, content), "handleTriggerLeave");
			const handleContentLeave = /* @__PURE__ */ __name$1((event) => handleCreateGraceArea(event, trigger), "handleContentLeave");
			trigger.addEventListener("pointerleave", handleTriggerLeave);
			content.addEventListener("pointerleave", handleContentLeave);
			return () => {
				trigger.removeEventListener("pointerleave", handleTriggerLeave);
				content.removeEventListener("pointerleave", handleContentLeave);
			};
		}
	}, [
		trigger,
		content,
		handleCreateGraceArea,
		handleRemoveGraceArea
	]);
	import_react.useEffect(() => {
		if (pointerGraceArea) {
			const ownerDocuments = /* @__PURE__ */ new Set([getOwnerDocument(content), getOwnerDocument(triggerRef.current)]);
			const isCrossDocument = ownerDocuments.size > 1;
			const handleTrackPointerGrace = /* @__PURE__ */ __name$1((event) => {
				const target = event.target;
				const offset = isCrossDocument ? getFrameOffset(target) : {
					x: 0,
					y: 0
				};
				const pointerPosition = {
					x: event.clientX + offset.x,
					y: event.clientY + offset.y
				};
				const hasEnteredTarget = triggerRef.current?.contains(target) || content?.contains(target);
				const isPointerOutsideGraceArea = !isPointInPolygon(pointerPosition, pointerGraceArea);
				if (hasEnteredTarget) handleRemoveGraceArea();
				else if (isPointerOutsideGraceArea) {
					handleRemoveGraceArea();
					onClose();
				}
			}, "handleTrackPointerGrace");
			for (const ownerDocument of ownerDocuments) ownerDocument.addEventListener("pointermove", handleTrackPointerGrace);
			return () => {
				for (const ownerDocument of ownerDocuments) ownerDocument.removeEventListener("pointermove", handleTrackPointerGrace);
			};
		}
	}, [
		triggerRef,
		content,
		pointerGraceArea,
		onClose,
		handleRemoveGraceArea
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContentImpl, {
		...props,
		ref: composedRefs
	});
}, "TooltipContentHoverable"));
var Slottable = createSlottable("TooltipContent");
var TooltipContentImpl = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name$1(function TooltipContentImpl2(props, forwardedRef) {
	const { __scopeTooltip, children, "aria-label": ariaLabel, id: idProp, onEscapeKeyDown, onPointerDownOutside, ...contentProps } = props;
	const context = useTooltipContext(CONTENT_NAME$1, __scopeTooltip);
	const popperScope = usePopperScope$1(__scopeTooltip);
	const hasIntersectedOnceRef = import_react.useRef(false);
	const { onClose, triggerRef, subscribeToTriggerChange, open } = context;
	const [contentNode, setContentNode] = import_react.useState(null);
	const composedRefs = useComposedRefs(forwardedRef, setContentNode);
	useFocusScopeBranch(contentNode);
	import_react.useEffect(() => {
		hasIntersectedOnceRef.current = false;
		if (!open) return;
		if (typeof IntersectionObserver === "undefined") {
			hasIntersectedOnceRef.current = true;
			return;
		}
		let observer;
		const observeTrigger = /* @__PURE__ */ __name$1((trigger) => {
			observer?.disconnect();
			hasIntersectedOnceRef.current = false;
			if (!trigger) return;
			observer = new IntersectionObserver(([entry]) => {
				if (entry?.isIntersecting) {
					hasIntersectedOnceRef.current = true;
					observer?.disconnect();
				}
			}, {
				root: null,
				rootMargin: "0px",
				threshold: .1
			});
			observer.observe(trigger);
		}, "observeTrigger");
		observeTrigger(triggerRef.current);
		const unsubscribe = subscribeToTriggerChange(observeTrigger);
		return () => {
			unsubscribe();
			observer?.disconnect();
		};
	}, [
		open,
		triggerRef,
		subscribeToTriggerChange
	]);
	import_react.useEffect(() => {
		const handleTooltipOpen = /* @__PURE__ */ __name$1((event) => {
			if (event.detail === context.contentId) return;
			onClose();
		}, "handleTooltipOpen");
		document.addEventListener(TOOLTIP_OPEN, handleTooltipOpen);
		return () => document.removeEventListener(TOOLTIP_OPEN, handleTooltipOpen);
	}, [context.contentId, onClose]);
	import_react.useEffect(() => {
		if (!open) return;
		const handleScroll = /* @__PURE__ */ __name$1((event) => {
			const trigger = triggerRef.current;
			if (trigger && isNode(event.target) && event.target.contains(trigger) && hasIntersectedOnceRef.current) onClose();
		}, "handleScroll");
		const ownerWindow = getOwnerWindow(triggerRef.current);
		ownerWindow.addEventListener("scroll", handleScroll, { capture: true });
		return () => ownerWindow.removeEventListener("scroll", handleScroll, { capture: true });
	}, [
		open,
		triggerRef,
		onClose
	]);
	const { setContentId } = context;
	useLayoutEffect2(() => {
		setContentId(idProp);
		return () => {
			setContentId(void 0);
		};
	}, [idProp, setContentId]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DismissableLayer, {
		asChild: true,
		disableOutsidePointerEvents: false,
		onEscapeKeyDown,
		onPointerDownOutside,
		onFocusOutside: (event) => event.preventDefault(),
		onDismiss: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopperContent, {
			"data-state": context.stateAttribute,
			role: ariaLabel ? void 0 : "tooltip",
			id: ariaLabel ? void 0 : context.contentId,
			...popperScope,
			...contentProps,
			ref: composedRefs,
			style: {
				...contentProps.style,
				"--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
				"--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
				"--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
				"--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
				"--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slottable, { children }), ariaLabel ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisuallyHidden, {
				id: context.contentId,
				role: "tooltip",
				children: ariaLabel
			}) : null]
		})
	});
}, "TooltipContentImpl"));
function getFrameOffset(node) {
	let x = 0;
	let y = 0;
	let currentWindow = getOwnerWindow(node);
	while (currentWindow && currentWindow.frameElement) try {
		const frameRect = currentWindow.frameElement.getBoundingClientRect();
		x += frameRect.left;
		y += frameRect.top;
		currentWindow = currentWindow.parent;
	} catch {
		break;
	}
	return {
		x,
		y
	};
}
__name$1(getFrameOffset, "getFrameOffset");
function offsetRect(rect, offset) {
	return {
		top: rect.top + offset.y,
		right: rect.right + offset.x,
		bottom: rect.bottom + offset.y,
		left: rect.left + offset.x
	};
}
__name$1(offsetRect, "offsetRect");
function getExitSideFromRect(point, rect) {
	const top = Math.abs(rect.top - point.y);
	const bottom = Math.abs(rect.bottom - point.y);
	const right = Math.abs(rect.right - point.x);
	const left = Math.abs(rect.left - point.x);
	switch (Math.min(top, bottom, right, left)) {
		case left: return "left";
		case right: return "right";
		case top: return "top";
		case bottom: return "bottom";
		default: throw new Error("unreachable");
	}
}
__name$1(getExitSideFromRect, "getExitSideFromRect");
function getPaddedExitPoints(exitPoint, exitSide, padding = 5) {
	const paddedExitPoints = [];
	switch (exitSide) {
		case "top":
			paddedExitPoints.push({
				x: exitPoint.x - padding,
				y: exitPoint.y + padding
			}, {
				x: exitPoint.x + padding,
				y: exitPoint.y + padding
			});
			break;
		case "bottom":
			paddedExitPoints.push({
				x: exitPoint.x - padding,
				y: exitPoint.y - padding
			}, {
				x: exitPoint.x + padding,
				y: exitPoint.y - padding
			});
			break;
		case "left":
			paddedExitPoints.push({
				x: exitPoint.x + padding,
				y: exitPoint.y - padding
			}, {
				x: exitPoint.x + padding,
				y: exitPoint.y + padding
			});
			break;
		case "right": paddedExitPoints.push({
			x: exitPoint.x - padding,
			y: exitPoint.y - padding
		}, {
			x: exitPoint.x - padding,
			y: exitPoint.y + padding
		});
	}
	return paddedExitPoints;
}
__name$1(getPaddedExitPoints, "getPaddedExitPoints");
function getPointsFromRect(rect) {
	const { top, right, bottom, left } = rect;
	return [
		{
			x: left,
			y: top
		},
		{
			x: right,
			y: top
		},
		{
			x: right,
			y: bottom
		},
		{
			x: left,
			y: bottom
		}
	];
}
__name$1(getPointsFromRect, "getPointsFromRect");
function isPointInPolygon(point, polygon) {
	const { x, y } = point;
	let inside = false;
	for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
		const ii = polygon[i];
		const jj = polygon[j];
		const xi = ii.x;
		const yi = ii.y;
		const xj = jj.x;
		const yj = jj.y;
		if (yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
	}
	return inside;
}
__name$1(isPointInPolygon, "isPointInPolygon");
function getHull(points) {
	const newPoints = points.slice();
	newPoints.sort((a, b) => {
		if (a.x < b.x) return -1;
		else if (a.x > b.x) return 1;
		else if (a.y < b.y) return -1;
		else if (a.y > b.y) return 1;
		else return 0;
	});
	return getHullPresorted(newPoints);
}
__name$1(getHull, "getHull");
function getHullPresorted(points) {
	if (points.length <= 1) return points.slice();
	const upperHull = [];
	for (let i = 0; i < points.length; i++) {
		const p = points[i];
		while (upperHull.length >= 2) {
			const q = upperHull[upperHull.length - 1];
			const r = upperHull[upperHull.length - 2];
			if ((q.x - r.x) * (p.y - r.y) >= (q.y - r.y) * (p.x - r.x)) upperHull.pop();
			else break;
		}
		upperHull.push(p);
	}
	upperHull.pop();
	const lowerHull = [];
	for (let i = points.length - 1; i >= 0; i--) {
		const p = points[i];
		while (lowerHull.length >= 2) {
			const q = lowerHull[lowerHull.length - 1];
			const r = lowerHull[lowerHull.length - 2];
			if ((q.x - r.x) * (p.y - r.y) >= (q.y - r.y) * (p.x - r.x)) lowerHull.pop();
			else break;
		}
		lowerHull.push(p);
	}
	lowerHull.pop();
	if (upperHull.length === 1 && lowerHull.length === 1 && upperHull[0].x === lowerHull[0].x && upperHull[0].y === lowerHull[0].y) return upperHull;
	else return upperHull.concat(lowerHull);
}
__name$1(getHullPresorted, "getHullPresorted");
//#endregion
//#region src/components/ui/tooltip.tsx
var TooltipProvider = TooltipProvider$1;
var Tooltip = Tooltip$1;
var TooltipTrigger = TooltipTrigger$1;
var TooltipContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContent$1, {
	ref,
	sideOffset,
	className: cn("z-50 overflow-hidden rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-tooltip-content-transform-origin)", className),
	...props
}) }));
TooltipContent.displayName = TooltipContent$1.displayName;
//#endregion
//#region src/components/ui/sidebar.tsx
var SIDEBAR_COOKIE_NAME = "sidebar_state";
var SIDEBAR_COOKIE_MAX_AGE = 604800;
var SIDEBAR_WIDTH = "16rem";
var SIDEBAR_WIDTH_MOBILE = "18rem";
var SIDEBAR_WIDTH_ICON = "3rem";
var SIDEBAR_KEYBOARD_SHORTCUT = "b";
var SidebarContext = import_react.createContext(null);
function useSidebar() {
	const context = import_react.useContext(SidebarContext);
	if (!context) throw new Error("useSidebar must be used within a SidebarProvider.");
	return context;
}
var SidebarProvider = import_react.forwardRef(({ defaultOpen = true, open: openProp, onOpenChange: setOpenProp, className, style, children, ...props }, ref) => {
	const isMobile = useIsMobile();
	const [openMobile, setOpenMobile] = import_react.useState(false);
	const [_open, _setOpen] = import_react.useState(defaultOpen);
	const open = openProp ?? _open;
	const setOpen = import_react.useCallback((value) => {
		const openState = typeof value === "function" ? value(open) : value;
		if (setOpenProp) setOpenProp(openState);
		else _setOpen(openState);
		document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
	}, [setOpenProp, open]);
	const toggleSidebar = import_react.useCallback(() => {
		return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open);
	}, [
		isMobile,
		setOpen,
		setOpenMobile
	]);
	import_react.useEffect(() => {
		const handleKeyDown = (event) => {
			if (event.key === SIDEBAR_KEYBOARD_SHORTCUT && (event.metaKey || event.ctrlKey)) {
				event.preventDefault();
				toggleSidebar();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [toggleSidebar]);
	const state = open ? "expanded" : "collapsed";
	const contextValue = import_react.useMemo(() => ({
		state,
		open,
		setOpen,
		isMobile,
		openMobile,
		setOpenMobile,
		toggleSidebar
	}), [
		state,
		open,
		setOpen,
		isMobile,
		openMobile,
		setOpenMobile,
		toggleSidebar
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarContext.Provider, {
		value: contextValue,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipProvider, {
			delayDuration: 0,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: {
					"--sidebar-width": SIDEBAR_WIDTH,
					"--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
					...style
				},
				className: cn("group/sidebar-wrapper flex min-h-svh w-full has-[[data-variant=inset]]:bg-sidebar", className),
				ref,
				...props,
				children
			})
		})
	});
});
SidebarProvider.displayName = "SidebarProvider";
var Sidebar = import_react.forwardRef(({ side = "left", variant = "sidebar", collapsible = "offcanvas", className, children, ...props }, ref) => {
	const { isMobile, state, openMobile, setOpenMobile } = useSidebar();
	if (collapsible === "none") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground", className),
		ref,
		...props,
		children
	});
	if (isMobile) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open: openMobile,
		onOpenChange: setOpenMobile,
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			"data-sidebar": "sidebar",
			"data-mobile": "true",
			className: "w-(--sidebar-width) bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden",
			style: { "--sidebar-width": SIDEBAR_WIDTH_MOBILE },
			side,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, {
				className: "sr-only",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, { children: "Sidebar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, { children: "Displays the mobile sidebar." })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-full w-full flex-col",
				children
			})]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref,
		className: "group peer hidden text-sidebar-foreground md:block",
		"data-state": state,
		"data-collapsible": state === "collapsed" ? collapsible : "",
		"data-variant": variant,
		"data-side": side,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cn("relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear", "group-data-[collapsible=offcanvas]:w-0", "group-data-[side=right]:rotate-180", variant === "floating" || variant === "inset" ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4))]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear md:flex", side === "left" ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]" : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]", variant === "floating" || variant === "inset" ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4)_+2px)]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l", className),
			...props,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-sidebar": "sidebar",
				className: "flex h-full w-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-sidebar-border group-data-[variant=floating]:shadow",
				children
			})
		})]
	});
});
Sidebar.displayName = "Sidebar";
var SidebarTrigger = import_react.forwardRef(({ className, onClick, ...props }, ref) => {
	const { toggleSidebar } = useSidebar();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		ref,
		"data-sidebar": "trigger",
		variant: "ghost",
		size: "icon",
		className: cn("h-7 w-7", className),
		onClick: (event) => {
			onClick?.(event);
			toggleSidebar();
		},
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelLeft, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Toggle Sidebar"
		})]
	});
});
SidebarTrigger.displayName = "SidebarTrigger";
var SidebarRail = import_react.forwardRef(({ className, ...props }, ref) => {
	const { toggleSidebar } = useSidebar();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		ref,
		"data-sidebar": "rail",
		"aria-label": "Toggle Sidebar",
		tabIndex: -1,
		onClick: toggleSidebar,
		title: "Toggle Sidebar",
		className: cn("absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-sidebar-border group-data-[side=left]:-right-4 group-data-[side=right]:left-0 sm:flex", "[[data-side=left]_&]:cursor-w-resize [[data-side=right]_&]:cursor-e-resize", "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize", "group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full group-data-[collapsible=offcanvas]:hover:bg-sidebar", "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2", "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2", className),
		...props
	});
});
SidebarRail.displayName = "SidebarRail";
var SidebarInset = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		ref,
		className: cn("relative flex w-full flex-1 flex-col bg-background", "md:peer-data-[variant=inset]:m-2 md:peer-data-[state=collapsed]:peer-data-[variant=inset]:ml-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow", className),
		...props
	});
});
SidebarInset.displayName = "SidebarInset";
var SidebarInput = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
		ref,
		"data-sidebar": "input",
		className: cn("h-8 w-full bg-background shadow-none focus-visible:ring-2 focus-visible:ring-sidebar-ring", className),
		...props
	});
});
SidebarInput.displayName = "SidebarInput";
var SidebarHeader = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		"data-sidebar": "header",
		className: cn("flex flex-col gap-2 p-2", className),
		...props
	});
});
SidebarHeader.displayName = "SidebarHeader";
var SidebarFooter = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		"data-sidebar": "footer",
		className: cn("flex flex-col gap-2 p-2", className),
		...props
	});
});
SidebarFooter.displayName = "SidebarFooter";
var SidebarSeparator = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {
		ref,
		"data-sidebar": "separator",
		className: cn("mx-2 w-auto bg-sidebar-border", className),
		...props
	});
});
SidebarSeparator.displayName = "SidebarSeparator";
var SidebarContent = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		"data-sidebar": "content",
		className: cn("flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden", className),
		...props
	});
});
SidebarContent.displayName = "SidebarContent";
var SidebarGroup = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		"data-sidebar": "group",
		className: cn("relative flex w-full min-w-0 flex-col p-2", className),
		...props
	});
});
SidebarGroup.displayName = "SidebarGroup";
var SidebarGroupLabel = import_react.forwardRef(({ className, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot$1 : "div", {
		ref,
		"data-sidebar": "group-label",
		className: cn("flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-sidebar-foreground/70 focus-visible:outline-hidden ring-sidebar-ring transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0", className),
		...props
	});
});
SidebarGroupLabel.displayName = "SidebarGroupLabel";
var SidebarGroupAction = import_react.forwardRef(({ className, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot$1 : "button", {
		ref,
		"data-sidebar": "group-action",
		className: cn("absolute right-3 top-3.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground focus-visible:outline-hidden ring-sidebar-ring cursor-pointer transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", "after:absolute after:-inset-2 after:md:hidden", "group-data-[collapsible=icon]:hidden", className),
		...props
	});
});
SidebarGroupAction.displayName = "SidebarGroupAction";
var SidebarGroupContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	"data-sidebar": "group-content",
	className: cn("w-full text-sm", className),
	...props
}));
SidebarGroupContent.displayName = "SidebarGroupContent";
var SidebarMenu = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
	ref,
	"data-sidebar": "menu",
	className: cn("flex w-full min-w-0 flex-col gap-1", className),
	...props
}));
SidebarMenu.displayName = "SidebarMenu";
var SidebarMenuItem = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
	ref,
	"data-sidebar": "menu-item",
	className: cn("group/menu-item relative", className),
	...props
}));
SidebarMenuItem.displayName = "SidebarMenuItem";
var sidebarMenuButtonVariants = cva("peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm focus-visible:outline-hidden ring-sidebar-ring cursor-pointer transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed group-has-[[data-sidebar=menu-action]]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:!size-8 group-data-[collapsible=icon]:!p-2 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0", {
	variants: {
		variant: {
			default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
			outline: "bg-background shadow-[0_0_0_1px_var(--sidebar-border)] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_var(--sidebar-accent)]"
		},
		size: {
			default: "h-8 text-sm",
			sm: "h-7 text-xs",
			lg: "h-12 text-sm group-data-[collapsible=icon]:!p-0"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var SidebarMenuButton = import_react.forwardRef(({ asChild = false, isActive = false, variant = "default", size = "default", tooltip, className, ...props }, ref) => {
	const Comp = asChild ? Slot$1 : "button";
	const { isMobile, state } = useSidebar();
	const button = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Comp, {
		ref,
		"data-sidebar": "menu-button",
		"data-size": size,
		"data-active": isActive,
		className: cn(sidebarMenuButtonVariants({
			variant,
			size
		}), className),
		...props
	});
	if (!tooltip) return button;
	if (typeof tooltip === "string") tooltip = { children: tooltip };
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tooltip, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipTrigger, {
		asChild: true,
		children: button
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContent, {
		side: "right",
		align: "center",
		hidden: state !== "collapsed" || isMobile,
		...tooltip
	})] });
});
SidebarMenuButton.displayName = "SidebarMenuButton";
var SidebarMenuAction = import_react.forwardRef(({ className, asChild = false, showOnHover = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot$1 : "button", {
		ref,
		"data-sidebar": "menu-action",
		className: cn("absolute right-1 top-1.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground focus-visible:outline-hidden ring-sidebar-ring cursor-pointer transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 peer-hover/menu-button:text-sidebar-accent-foreground [&>svg]:size-4 [&>svg]:shrink-0", "after:absolute after:-inset-2 after:md:hidden", "peer-data-[size=sm]/menu-button:top-1", "peer-data-[size=default]/menu-button:top-1.5", "peer-data-[size=lg]/menu-button:top-2.5", "group-data-[collapsible=icon]:hidden", showOnHover && "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 peer-data-[active=true]/menu-button:text-sidebar-accent-foreground md:opacity-0", className),
		...props
	});
});
SidebarMenuAction.displayName = "SidebarMenuAction";
var SidebarMenuBadge = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	"data-sidebar": "menu-badge",
	className: cn("pointer-events-none absolute right-1 flex h-5 min-w-5 select-none items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums text-sidebar-foreground", "peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-accent-foreground", "peer-data-[size=sm]/menu-button:top-1", "peer-data-[size=default]/menu-button:top-1.5", "peer-data-[size=lg]/menu-button:top-2.5", "group-data-[collapsible=icon]:hidden", className),
	...props
}));
SidebarMenuBadge.displayName = "SidebarMenuBadge";
var SidebarMenuSkeleton = import_react.forwardRef(({ className, showIcon = false, ...props }, ref) => {
	const width = import_react.useMemo(() => {
		return `${Math.floor(Math.random() * 40) + 50}%`;
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref,
		"data-sidebar": "menu-skeleton",
		className: cn("flex h-8 items-center gap-2 rounded-md px-2", className),
		...props,
		children: [showIcon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {
			className: "size-4 rounded-md",
			"data-sidebar": "menu-skeleton-icon"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {
			className: "h-4 max-w-(--skeleton-width) flex-1",
			"data-sidebar": "menu-skeleton-text",
			style: { "--skeleton-width": width }
		})]
	});
});
SidebarMenuSkeleton.displayName = "SidebarMenuSkeleton";
var SidebarMenuSub = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
	ref,
	"data-sidebar": "menu-sub",
	className: cn("mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-sidebar-border px-2.5 py-0.5", "group-data-[collapsible=icon]:hidden", className),
	...props
}));
SidebarMenuSub.displayName = "SidebarMenuSub";
var SidebarMenuSubItem = import_react.forwardRef(({ ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
	ref,
	...props
}));
SidebarMenuSubItem.displayName = "SidebarMenuSubItem";
var SidebarMenuSubButton = import_react.forwardRef(({ asChild = false, size = "md", isActive, className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot$1 : "a", {
		ref,
		"data-sidebar": "menu-sub-button",
		"data-size": size,
		"data-active": isActive,
		className: cn("flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-sidebar-foreground focus-visible:outline-hidden ring-sidebar-ring cursor-pointer hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-sidebar-accent-foreground", "data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground", size === "sm" && "text-xs", size === "md" && "text-sm", "group-data-[collapsible=icon]:hidden", className),
		...props
	});
});
SidebarMenuSubButton.displayName = "SidebarMenuSubButton";
//#endregion
//#region node_modules/@radix-ui/react-popover/dist/index.mjs
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", {
	value,
	configurable: true
});
var POPOVER_NAME = "Popover";
var [createPopoverContext, createPopoverScope] = createContextScope(POPOVER_NAME, [createPopperScope]);
var usePopperScope = createPopperScope();
var [PopoverProvider, usePopoverContext] = createPopoverContext(POPOVER_NAME);
var Popover$1 = /* @__PURE__ */ __name((props) => {
	const { __scopePopover, children, open: openProp, defaultOpen, onOpenChange, modal = false } = props;
	const popperScope = usePopperScope(__scopePopover);
	const triggerRef = import_react.useRef(null);
	const contentRef = import_react.useRef(null);
	const focusProxyRef = import_react.useRef(null);
	const beforeGuardRef = import_react.useRef(null);
	const afterGuardRef = import_react.useRef(null);
	const restoreContentTabOrderRef = import_react.useRef(() => {});
	const [hasCustomAnchor, setHasCustomAnchor] = import_react.useState(false);
	const [hasFocusProxy, setHasFocusProxy] = import_react.useState(false);
	const [titleCount, setTitleCount] = import_react.useState(0);
	const [descriptionCount, setDescriptionCount] = import_react.useState(0);
	const [open, setOpen] = useControllableState({
		prop: openProp,
		defaultProp: defaultOpen ?? false,
		onChange: onOpenChange,
		caller: POPOVER_NAME
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Popper, {
		...popperScope,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverProvider, {
			scope: __scopePopover,
			contentId: useId(),
			titleId: useId(),
			descriptionId: useId(),
			titlePresent: titleCount > 0,
			descriptionPresent: descriptionCount > 0,
			setTitleCount,
			setDescriptionCount,
			triggerRef,
			contentRef,
			focusProxyRef,
			beforeGuardRef,
			afterGuardRef,
			open,
			onOpenChange: setOpen,
			onOpenToggle: import_react.useCallback(() => setOpen((prevOpen) => !prevOpen), [setOpen]),
			hasCustomAnchor,
			onCustomAnchorAdd: import_react.useCallback(() => setHasCustomAnchor(true), []),
			onCustomAnchorRemove: import_react.useCallback(() => setHasCustomAnchor(false), []),
			hasFocusProxy,
			onFocusProxyAdd: import_react.useCallback(() => setHasFocusProxy(true), []),
			onFocusProxyRemove: import_react.useCallback(() => setHasFocusProxy(false), []),
			onContentTabOrderRemove: import_react.useCallback(() => {
				const content = contentRef.current;
				if (content) {
					restoreContentTabOrderRef.current();
					const guards = [beforeGuardRef.current, afterGuardRef.current].filter((guard) => guard !== null);
					restoreContentTabOrderRef.current = removeFromTabOrder([...getTabbableCandidates(content, { includeUncheckedRadios: true }), ...guards]);
				}
			}, []),
			onContentTabOrderRestore: import_react.useCallback(() => {
				restoreContentTabOrderRef.current();
				restoreContentTabOrderRef.current = () => {};
			}, []),
			modal,
			children
		})
	});
}, "Popover");
var TRIGGER_NAME = "PopoverTrigger";
var PopoverTrigger$1 = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function PopoverTrigger2(props, forwardedRef) {
	const { __scopePopover, ...triggerProps } = props;
	const context = usePopoverContext(TRIGGER_NAME, __scopePopover);
	const popperScope = usePopperScope(__scopePopover);
	const composedTriggerRef = useComposedRefs(forwardedRef, context.triggerRef);
	const tabBoundary = useFocusScopeTabBoundary();
	const trigger = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.button, {
		type: "button",
		"aria-haspopup": "dialog",
		"aria-expanded": context.open,
		"aria-controls": context.open ? context.contentId : void 0,
		"data-state": getState(context.open),
		...triggerProps,
		ref: composedTriggerRef,
		onClick: composeEventHandlers(props.onClick, context.onOpenToggle),
		onKeyDown: composeEventHandlers(props.onKeyDown, (event) => {
			if (!(event.key === "Tab" && event.shiftKey && !event.altKey && !event.ctrlKey && !event.metaKey) || !context.open || !context.hasFocusProxy || !tabBoundary) return;
			const candidates = getTabbableCandidates(tabBoundary).filter((candidate) => !candidate.hasAttribute("data-radix-popover-focus-sentinel"));
			if (findVisible(candidates, tabBoundary) === event.currentTarget) {
				event.preventDefault();
				focusCandidates(candidates, "backward");
			}
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [context.hasCustomAnchor ? trigger : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopperAnchor, {
		asChild: true,
		...popperScope,
		children: trigger
	}), context.open && context.hasFocusProxy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DismissableLayerBranch, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisuallyHidden, {
			"aria-hidden": true,
			tabIndex: 0,
			"data-radix-popover-focus-sentinel": "trigger",
			ref: context.focusProxyRef,
			onFocus: (event) => {
				const content = context.contentRef.current;
				const previouslyFocusedElement = event.relatedTarget;
				if (!content || content.contains(previouslyFocusedElement)) return;
				const wasTriggerFocused = previouslyFocusedElement === context.triggerRef.current;
				context.onContentTabOrderRestore();
				if (!focusCandidates(getTabbableCandidates(content), wasTriggerFocused ? "forward" : "backward")) content.focus();
			}
		})
	})] });
}, "PopoverTrigger"));
var PORTAL_NAME = "PopoverPortal";
var [PortalProvider, usePortalContext] = createPopoverContext(PORTAL_NAME, { forceMount: void 0 });
var PopoverPortal = /* @__PURE__ */ __name((props) => {
	const { __scopePopover, forceMount, children, container } = props;
	const context = usePopoverContext(PORTAL_NAME, __scopePopover);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortalProvider, {
		scope: __scopePopover,
		forceMount,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presence, {
			present: forceMount || context.open,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal, {
				asChild: true,
				container,
				children
			})
		})
	});
}, "PopoverPortal");
var CONTENT_NAME = "PopoverContent";
var PopoverContent$1 = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function PopoverContent2(props, forwardedRef) {
	const portalContext = usePortalContext(CONTENT_NAME, props.__scopePopover);
	const { forceMount = portalContext.forceMount, ...contentProps } = props;
	const context = usePopoverContext(CONTENT_NAME, props.__scopePopover);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presence, {
		present: forceMount || context.open,
		children: context.modal ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContentModal, {
			...contentProps,
			ref: forwardedRef
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContentNonModal, {
			...contentProps,
			ref: forwardedRef
		})
	});
}, "PopoverContent"));
var Slot = createSlot("PopoverContent.RemoveScroll");
var PopoverContentModal = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function PopoverContentModal2(props, forwardedRef) {
	const context = usePopoverContext(CONTENT_NAME, props.__scopePopover);
	const contentRef = import_react.useRef(null);
	const [content, setContent] = import_react.useState(null);
	const composedRefs = useComposedRefs(forwardedRef, contentRef, setContent);
	const isRightClickOutsideRef = import_react.useRef(false);
	useFocusGuards(content ? getOwnerDocument(content) : null);
	const { nodes: branchNodes, registry: branchRegistry } = useFocusScopeBranchRegistry();
	const portalRegistry = usePortalRegistry();
	import_react.useEffect(() => {
		const content2 = contentRef.current;
		if (content2) {
			const ownerDocument = getOwnerDocument(content2);
			const portalledElements = [...portalRegistry.elements].filter((element) => getOwnerDocument(element) === ownerDocument);
			const hiddenOthers = hideOthers(/* @__PURE__ */ new Set([content2, ...portalledElements]), ownerDocument.body);
			const unsubscribe = portalRegistry.subscribe((element) => {
				if (getOwnerDocument(element) === ownerDocument) return hiddenOthers.keep(element);
			});
			return () => {
				unsubscribe();
				hiddenOthers();
			};
		}
	}, [portalRegistry]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortalRegistryProvider, {
		registry: portalRegistry,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReactRemoveScroll, {
			as: Slot,
			allowPinchZoom: true,
			shards: import_react.useMemo(() => [contentRef, ...branchNodes.map((node) => ({ current: node }))], [contentRef, branchNodes]),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContentImpl, {
				...props,
				ref: composedRefs,
				branchNodes,
				branchRegistry,
				trapFocus: context.open,
				disableOutsidePointerEvents: true,
				onCloseAutoFocus: composeEventHandlers(props.onCloseAutoFocus, (event) => {
					event.preventDefault();
					if (!isRightClickOutsideRef.current) context.triggerRef.current?.focus();
				}),
				onPointerDownOutside: composeEventHandlers(props.onPointerDownOutside, (event) => {
					const originalEvent = event.detail.originalEvent;
					const ctrlLeftClick = originalEvent.button === 0 && originalEvent.ctrlKey === true;
					const isRightClick = originalEvent.button === 2 || ctrlLeftClick;
					isRightClickOutsideRef.current = isRightClick;
				}, { checkForDefaultPrevented: false }),
				onFocusOutside: composeEventHandlers(props.onFocusOutside, (event) => event.preventDefault(), { checkForDefaultPrevented: false })
			})
		})
	});
}, "PopoverContentModal"));
var PopoverContentNonModal = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function PopoverContentNonModal2(props, forwardedRef) {
	const context = usePopoverContext(CONTENT_NAME, props.__scopePopover);
	const hasInteractedOutsideRef = import_react.useRef(false);
	const hasPointerDownOutsideRef = import_react.useRef(false);
	import_react.useEffect(() => {
		if (context.open) {
			hasInteractedOutsideRef.current = false;
			hasPointerDownOutsideRef.current = false;
		}
	}, [context.open]);
	const followsTriggerTabOrder = props.loopFocus === false && context.open;
	const tabBoundary = useFocusScopeTabBoundary();
	const blurTimerRef = import_react.useRef(0);
	const { onFocusProxyAdd, onFocusProxyRemove, onContentTabOrderRemove, onContentTabOrderRestore } = context;
	import_react.useEffect(() => {
		if (followsTriggerTabOrder) {
			onFocusProxyAdd();
			return () => onFocusProxyRemove();
		}
	}, [
		followsTriggerTabOrder,
		onFocusProxyAdd,
		onFocusProxyRemove
	]);
	import_react.useEffect(() => {
		if (followsTriggerTabOrder && context.open) return () => {
			window.clearTimeout(blurTimerRef.current);
			onContentTabOrderRestore();
		};
	}, [
		followsTriggerTabOrder,
		context.open,
		onContentTabOrderRestore
	]);
	function isTabOrderNode(node) {
		return node === context.focusProxyRef.current || node === context.beforeGuardRef.current || node === context.afterGuardRef.current || isNode(node) && !!context.contentRef.current?.contains(node);
	}
	__name(isTabOrderNode, "isTabOrderNode");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		followsTriggerTabOrder && context.open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DismissableLayerBranch, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisuallyHidden, {
				"aria-hidden": true,
				tabIndex: 0,
				"data-radix-popover-focus-sentinel": "before",
				ref: context.beforeGuardRef,
				onFocus: (event) => {
					if (isInTabOrder(event.currentTarget)) {
						context.triggerRef.current?.focus();
						onContentTabOrderRemove();
					}
				}
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContentImpl, {
			...props,
			ref: forwardedRef,
			trapFocus: false,
			disableOutsidePointerEvents: false,
			onOpenAutoFocus: composeEventHandlers(props.onOpenAutoFocus, (event) => {
				const content = event.currentTarget;
				const isFocusOutside = !content.contains(getRootActiveElement(content));
				if (followsTriggerTabOrder && event.defaultPrevented && isFocusOutside) onContentTabOrderRemove();
			}, { checkForDefaultPrevented: false }),
			onFocusCapture: composeEventHandlers(props.onFocusCapture, () => {
				if (followsTriggerTabOrder) {
					window.clearTimeout(blurTimerRef.current);
					onContentTabOrderRestore();
				}
			}),
			onBlurCapture: composeEventHandlers(props.onBlurCapture, (event) => {
				if (!followsTriggerTabOrder || isTabOrderNode(event.relatedTarget)) return;
				if (event.relatedTarget) {
					onContentTabOrderRemove();
					return;
				}
				const content = event.currentTarget;
				window.clearTimeout(blurTimerRef.current);
				blurTimerRef.current = window.setTimeout(() => {
					if (!content.contains(getRootActiveElement(content))) onContentTabOrderRemove();
				}, 0);
			}),
			onKeyDown: composeEventHandlers(props.onKeyDown, (event) => {
				const content = context.contentRef.current;
				const focusProxy = context.focusProxyRef.current;
				if (!(event.key === "Tab" && !event.shiftKey && !event.ctrlKey && !event.metaKey) || !followsTriggerTabOrder || !content || !focusProxy) return;
				const target = event.target;
				let isLast = getTabbableCandidates(content).reverse().find(isVisible) === target;
				if (!isLast && isRadioInputElement(target)) {
					const candidates = getTabbableCandidates(content, { position: target });
					isLast = candidates.includes(target) && !getNextTabbableCandidates(candidates, target).some(isVisible);
				}
				if (!isLast || isFrame(target)) return;
				const next = getCandidatesAfter(focusProxy, content, tabBoundary, { wrap: false }).find((candidate) => isVisible(candidate) && !candidate.closest("[inert]"));
				if (next && isFrame(next) && !next.contentDocument) {
					focusProxy.focus();
					onContentTabOrderRemove();
				}
			}),
			onCloseAutoFocus: (event) => {
				props.onCloseAutoFocus?.(event);
				if (!event.defaultPrevented) {
					if (!hasInteractedOutsideRef.current) context.triggerRef.current?.focus();
					event.preventDefault();
				}
				hasInteractedOutsideRef.current = false;
				hasPointerDownOutsideRef.current = false;
			},
			onInteractOutside: (event) => {
				props.onInteractOutside?.(event);
				const target = event.target;
				const targetIsTrigger = context.triggerRef.current?.contains(target);
				const isTabOrderFocusOnTrigger = followsTriggerTabOrder && targetIsTrigger && event.detail.originalEvent.type === "focusin";
				const isTriggerPress = targetIsTrigger && event.detail.originalEvent.type === "pointerdown";
				if (!event.defaultPrevented && !isTabOrderFocusOnTrigger && !isTriggerPress) {
					hasInteractedOutsideRef.current = true;
					if (event.detail.originalEvent.type === "pointerdown") hasPointerDownOutsideRef.current = true;
				}
				if (followsTriggerTabOrder && event.detail.originalEvent.type === "focusin") onContentTabOrderRemove();
				if (targetIsTrigger) event.preventDefault();
				if (event.detail.originalEvent.type === "focusin" && hasPointerDownOutsideRef.current) event.preventDefault();
			}
		}),
		followsTriggerTabOrder && context.open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DismissableLayerBranch, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisuallyHidden, {
				"aria-hidden": true,
				tabIndex: 0,
				"data-radix-popover-focus-sentinel": "after",
				ref: context.afterGuardRef,
				onFocus: (event) => {
					const content = context.contentRef.current;
					const element = context.focusProxyRef.current ?? context.triggerRef.current;
					if (!content || !element || !isInTabOrder(event.currentTarget)) return;
					if (!focusCandidates(getCandidatesAfter(element, content, tabBoundary), "forward")) event.currentTarget.blur();
					onContentTabOrderRemove();
				}
			})
		})
	] });
}, "PopoverContentNonModal"));
var PopoverContentImpl = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function PopoverContentImpl2(props, forwardedRef) {
	const { __scopePopover, trapFocus, loopFocus = true, onOpenAutoFocus, onCloseAutoFocus, disableOutsidePointerEvents, onEscapeKeyDown, onPointerDownOutside, onFocusOutside, onInteractOutside, "aria-describedby": ariaDescribedby, branchNodes, branchRegistry, ...contentProps } = props;
	const context = usePopoverContext(CONTENT_NAME, __scopePopover);
	const popperScope = usePopperScope(__scopePopover);
	const [contentNode, setContentNode] = import_react.useState(null);
	const composedRefs = useComposedRefs(forwardedRef, setContentNode, context.contentRef);
	useFocusScopeBranch(contentNode);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FocusScopeBranchProvider, {
		registry: branchRegistry,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FocusScope, {
			asChild: true,
			loop: trapFocus || loopFocus,
			trapped: trapFocus,
			branches: branchNodes,
			onMountAutoFocus: onOpenAutoFocus,
			onUnmountAutoFocus: onCloseAutoFocus,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DismissableLayer, {
				asChild: true,
				disableOutsidePointerEvents,
				onInteractOutside,
				onEscapeKeyDown,
				onPointerDownOutside,
				onFocusOutside,
				onDismiss: () => context.onOpenChange(false),
				deferPointerDownOutside: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopperContent, {
					"data-state": getState(context.open),
					role: "dialog",
					id: context.contentId,
					"aria-labelledby": context.titlePresent ? context.titleId : void 0,
					"aria-describedby": context.descriptionPresent ? concatAriaDescribedby(ariaDescribedby, context.descriptionId) : ariaDescribedby,
					...popperScope,
					...contentProps,
					ref: composedRefs,
					style: {
						...contentProps.style,
						"--radix-popover-content-transform-origin": "var(--radix-popper-transform-origin)",
						"--radix-popover-content-available-width": "var(--radix-popper-available-width)",
						"--radix-popover-content-available-height": "var(--radix-popper-available-height)",
						"--radix-popover-trigger-width": "var(--radix-popper-anchor-width)",
						"--radix-popover-trigger-height": "var(--radix-popper-anchor-height)"
					}
				})
			})
		})
	});
}, "PopoverContentImpl"));
function getState(open) {
	return open ? "open" : "closed";
}
__name(getState, "getState");
function removeFromTabOrder(elements) {
	const tabIndexAttributes = new Map(elements.map((element) => [element, element.getAttribute("tabindex")]));
	for (const element of elements) element.setAttribute("tabindex", "-1");
	return () => {
		for (const [element, tabIndex] of tabIndexAttributes) if (tabIndex === null) element.removeAttribute("tabindex");
		else element.setAttribute("tabindex", tabIndex);
	};
}
__name(removeFromTabOrder, "removeFromTabOrder");
function isInTabOrder(guard) {
	return guard.tabIndex >= 0;
}
__name(isInTabOrder, "isInTabOrder");
function getTabbableCandidates(container, { position, skippedElements = [], includeUncheckedRadios = false } = {}) {
	const candidates = [];
	const isUntabbableRadio = createUntabbableRadioCheck();
	function addCandidatesInside(parent) {
		for (const element of getRenderedChildren(parent)) {
			if (isTabbableCandidate(element) && (includeUncheckedRadios || !isUntabbableRadio(element)) || element === position) candidates.push(element);
			if ((!element.shadowRoot || Number(element.getAttribute("tabindex")) >= 0) && !skippedElements.includes(element)) addCandidatesInside(element);
		}
	}
	__name(addCandidatesInside, "addCandidatesInside");
	addCandidatesInside(container);
	return candidates;
}
__name(getTabbableCandidates, "getTabbableCandidates");
function getRenderedChildren(parent) {
	if ("assignedElements" in parent) {
		const assignedElements = parent.assignedElements();
		if (assignedElements.length > 0) return assignedElements;
	}
	return Array.from(("shadowRoot" in parent && parent.shadowRoot || parent).children);
}
__name(getRenderedChildren, "getRenderedChildren");
function getShadowHost(node) {
	const rootNode = node.getRootNode();
	return "host" in rootNode ? rootNode.host : null;
}
__name(getShadowHost, "getShadowHost");
function containsNode(parent, node) {
	let current = node;
	while (current && !parent.contains(current)) current = getShadowHost(current);
	return current !== null;
}
__name(containsNode, "containsNode");
function focusCandidates(candidates, direction) {
	return (direction === "forward" ? candidates : [...candidates].reverse()).some((candidate) => {
		if (!isVisible(candidate)) return false;
		const previouslyFocusedElement = getRootActiveElement(candidate);
		candidate.focus();
		if (getRootActiveElement(candidate) === previouslyFocusedElement) return false;
		const frameBody = isFrame(candidate) ? candidate.contentDocument?.body : null;
		if (frameBody) focusCandidates(getTabbableCandidates(frameBody), direction);
		return true;
	});
}
__name(focusCandidates, "focusCandidates");
function getCandidatesAfter(element, content, tabBoundary, { wrap = true } = {}) {
	const candidatesAfter = [];
	const skippedElements = [content];
	let position = element;
	while (true) {
		const host = getShadowHost(position);
		const boundary = tabBoundary?.contains(position) ? tabBoundary : null;
		const container = host ? position.getRootNode() : getOwnerDocument(element).body;
		const candidates = getTabbableCandidates(boundary ?? container, {
			position,
			skippedElements
		});
		candidatesAfter.push(...candidates.slice(candidates.indexOf(position) + 1));
		if (boundary) {
			if (wrap) candidatesAfter.push(...getTabbableCandidates(boundary, { skippedElements: [content] }));
			break;
		}
		if (!host) break;
		position = host;
		skippedElements.push(host);
	}
	return candidatesAfter.filter((candidate) => {
		const sentinel = candidate.getAttribute("data-radix-popover-focus-sentinel");
		if (sentinel === null) return candidate !== content;
		const guardedElement = candidate.previousElementSibling;
		return sentinel === "after" && !!guardedElement && containsNode(guardedElement, element);
	});
}
__name(getCandidatesAfter, "getCandidatesAfter");
//#endregion
//#region src/components/ui/popover.tsx
var Popover = Popover$1;
var PopoverTrigger = PopoverTrigger$1;
var PopoverContent = import_react.forwardRef(({ className, align = "center", sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent$1, {
	ref,
	align,
	sideOffset,
	className: cn("z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-popover-content-transform-origin)", className),
	...props
}) }));
PopoverContent.displayName = PopoverContent$1.displayName;
//#endregion
//#region src/components/erp/app-sidebar.tsx
var groups = [
	{
		label: "Overview",
		items: [{
			title: "Dashboard",
			url: "/dashboard",
			icon: LayoutDashboard,
			module: "dashboard"
		}]
	},
	{
		label: "Operations",
		items: [
			{
				title: "Commodities",
				url: "/commodities",
				icon: Fish,
				module: "commodities"
			},
			{
				title: "Procurement",
				url: "/procurement",
				icon: ShoppingCart,
				module: "procurement"
			},
			{
				title: "Inventory",
				url: "/inventory",
				icon: Boxes,
				module: "inventory"
			},
			{
				title: "Processing & QC",
				url: "/processing",
				icon: Factory,
				module: "processing"
			},
			{
				title: "Exports & Shipments",
				url: "/exports",
				icon: Ship,
				module: "exports"
			},
			{
				title: "Customers & CRM",
				url: "/crm",
				icon: Handshake,
				module: "crm"
			},
			{
				title: "Logistics",
				url: "/logistics",
				icon: Truck,
				module: "logistics"
			}
		]
	},
	{
		label: "Finance",
		items: [{
			title: "Accounting",
			url: "/accounting",
			icon: BookOpen,
			module: "accounting"
		}, {
			title: "Reports",
			url: "/reports",
			icon: FileChartColumnIncreasing,
			module: "reports"
		}]
	},
	{
		label: "People",
		items: [{
			title: "HR & Attendance",
			url: "/hr",
			icon: Users,
			module: "hr"
		}, {
			title: "Payroll",
			url: "/payroll",
			icon: Wallet,
			module: "payroll"
		}]
	},
	{
		label: "System",
		items: [
			{
				title: "Notifications",
				url: "/notifications",
				icon: Bell,
				module: "dashboard"
			},
			{
				title: "Settings",
				url: "/settings",
				icon: Settings,
				module: "settings"
			},
			{
				title: "Audit trail",
				url: "/audit",
				icon: History,
				module: "audit"
			}
		]
	}
];
function AppSidebar() {
	const { state, isMobile, setOpenMobile } = useSidebar();
	const collapsed = state === "collapsed" && !isMobile;
	const path = useRouterState({ select: (r) => r.location.pathname });
	const { can } = useAccess();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sidebar, {
		collapsible: "icon",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarHeader, {
				className: "border-b border-sidebar-border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 px-1 py-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoMark, { className: "size-8 shrink-0" }), !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-sm font-semibold text-sidebar-accent-foreground",
							children: "SeaTrade ERP"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-[11px] text-sidebar-foreground/70",
							children: "Seafood export management"
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarContent, { children: groups.map((g) => {
				const items = g.items.filter((i) => can(i.module));
				if (!items.length) return null;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SidebarGroup, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarGroupLabel, {
					className: "text-sidebar-foreground/50",
					children: g.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarGroupContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarMenu, { children: items.map((i) => {
					const active = path === i.url || path.startsWith(`${i.url}/`);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarMenuItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarMenuButton, {
						asChild: true,
						isActive: active,
						tooltip: i.title,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: i.url,
							onClick: () => setOpenMobile(false),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(i.icon, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: i.title })]
						})
					}) }, i.url);
				}) }) })] }, g.label);
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarFooter, {
				className: "border-t border-sidebar-border",
				children: !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-2 text-[11px] text-sidebar-foreground/60",
					children: "Base currency PKR · Karachi"
				})
			})
		]
	});
}
//#endregion
//#region src/routes/_authenticated/route.tsx?tsr-split=component
function Layout() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
		fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageLoading, {})
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccessProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-h-screen w-full",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppSidebar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SidebarInset, {
				className: "min-w-0 bg-background",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "min-w-0 flex-1 p-4 md:p-6 lg:p-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
						fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageLoading, {}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
					})
				})]
			})]
		}) }) })
	});
}
function TopBar() {
	const navigate = useNavigate();
	const qc = useQueryClient();
	const access = useAccess();
	const company = useData(["company"], () => unwrap(supabase.from("company_settings").select("name, demo_mode").maybeSingle()));
	async function signOut() {
		await qc.cancelQueries();
		qc.clear();
		await supabase.auth.signOut();
		navigate({
			to: "/dashboard",
			replace: true
		});
	}
	const name = access.full_name || access.email || "Account";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "no-print sticky top-0 z-20 flex h-14 items-center gap-3 border-b bg-card/90 px-3 backdrop-blur md:px-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarTrigger, { "aria-label": "Toggle sidebar" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-1 items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate text-sm font-medium text-foreground",
					children: company && "name" in company ? company.name : "SeaTrade ERP"
				}), company && "demo_mode" in company && company.demo_mode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoBadge, {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					"aria-label": "Notifications",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-4" })
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotificationBell, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					className: "gap-2 px-2",
					"aria-label": "Account menu",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-7 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground",
						children: name.slice(0, 1).toUpperCase()
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hidden max-w-36 truncate text-sm md:inline",
						children: name
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
				align: "end",
				className: "w-60",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuLabel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate",
						children: name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate text-xs font-normal text-muted-foreground",
						children: access.roles.map((r) => ROLE_LABELS[r] ?? r).join(", ") || "No role"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
						disabled: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-4" }),
							" ",
							access.email || "Auth disabled"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
						onClick: () => void signOut(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), " Reload session"]
					})
				]
			})] })
		]
	});
}
function NotificationBell() {
	const list = useNotifications();
	const router = useRouter();
	const unread = list.filter((n) => !n.is_read).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			variant: "ghost",
			size: "icon",
			className: "relative",
			"aria-label": `Notifications (${unread} unread)`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-4" }), unread > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute -right-0.5 -top-0.5 grid min-w-4 place-items-center rounded-full bg-destructive px-1 text-[10px] font-semibold text-destructive-foreground",
				children: unread
			})]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
		align: "end",
		className: "w-80 p-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-b px-3 py-2 text-sm font-semibold",
				children: "Alerts"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-h-80 overflow-y-auto",
				children: [list.slice(0, 8).map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => router.history.push(n.link),
					className: "block w-full border-b px-3 py-2 text-left last:border-0 hover:bg-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: cn("text-xs font-semibold", n.severity === "critical" ? "text-destructive" : n.severity === "warning" ? "text-warning-foreground" : "text-foreground"),
						children: n.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: n.message
					})]
				}, n.id)), list.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "p-4 text-center text-xs text-muted-foreground",
					children: "No alerts"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/notifications",
				className: "block border-t px-3 py-2 text-center text-xs font-medium text-teal hover:underline",
				children: "Open notification center"
			})
		]
	})] });
}
//#endregion
export { Layout as component };
