const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/browser-BvNHYWII.js","assets/browser-mBwH8jN0.js","assets/jspdf.es.min-CXrzoZsi.js","assets/rolldown-runtime-DC62tzP2.js","assets/preload-helper-DxWiKyOd.js","assets/typeof-KEtdrNHU.js"])))=>i.map(i=>d[i]);
import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { d as require_react, l as require_jsx_runtime, t as cn, u as require_react_dom } from "./utils-BXy3gMoN.js";
import { t as __vitePreload } from "./preload-helper-DxWiKyOd.js";
import { D as isFormElement, E as isFieldsetDisabled, F as canUseDOM, I as createContextScope, L as createLucideIcon, M as isShadowRoot, S as getRootActiveElement, a as createCollection, b as getOwnerDocument, c as useId, f as useCallbackRef, h as composeEventHandlers, i as useDirection, m as addFormResetListener, p as useLayoutEffect2$1, s as wrapArray, u as useControllableState, v as getFieldsets, x as getOwnerWindow } from "./dist-CyeHULZt.js";
import { A as Check, _ as PortalRegistryProvider, d as PopperContent, f as createPopperScope, g as Portal, h as useFocusGuards, l as Popper, m as ReactRemoveScroll, n as DropdownMenuContent, o as DropdownMenuTrigger, p as hideOthers, r as DropdownMenuItem, s as VISUALLY_HIDDEN_STYLES, t as DropdownMenu, u as PopperAnchor, v as usePortalRegistry, w as DismissableLayer, y as FocusScope } from "./dropdown-menu-ClQ8cT-R.js";
import { n as Primitive, o as createSlot, t as Input, u as useComposedRefs } from "./input-DexfqyDE.js";
import { t as Button } from "./button-8IxZYsIb.js";
import { t as Presence } from "./dist-DjQp78JP.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronDown = createLucideIcon("chevron-down", [["path", {
	d: "m6 9 6 6 6-6",
	key: "qrunsl"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronUp = createLucideIcon("chevron-up", [["path", {
	d: "m18 15-6-6-6 6",
	key: "153udz"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Download = createLucideIcon("download", [
	["path", {
		d: "M12 15V3",
		key: "m9g1x1"
	}],
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}],
	["path", {
		d: "m7 10 5 5 5-5",
		key: "brsn70"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileSpreadsheet = createLucideIcon("file-spreadsheet", [
	["path", {
		d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
		key: "1oefj6"
	}],
	["path", {
		d: "M14 2v5a1 1 0 0 0 1 1h5",
		key: "wfsgrz"
	}],
	["path", {
		d: "M8 13h2",
		key: "yr2amv"
	}],
	["path", {
		d: "M14 13h2",
		key: "un5t4a"
	}],
	["path", {
		d: "M8 17h2",
		key: "2yhykz"
	}],
	["path", {
		d: "M14 17h2",
		key: "10kma7"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileText = createLucideIcon("file-text", [
	["path", {
		d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
		key: "1oefj6"
	}],
	["path", {
		d: "M14 2v5a1 1 0 0 0 1 1h5",
		key: "wfsgrz"
	}],
	["path", {
		d: "M10 9H8",
		key: "b1mrlr"
	}],
	["path", {
		d: "M16 13H8",
		key: "t4e002"
	}],
	["path", {
		d: "M16 17H8",
		key: "z1uh3a"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Search = createLucideIcon("search", [["path", {
	d: "m21 21-4.34-4.34",
	key: "14j7rj"
}], ["circle", {
	cx: "11",
	cy: "11",
	r: "8",
	key: "4ej97u"
}]]);
//#endregion
//#region node_modules/@radix-ui/utils/dist/react/use-fieldset-disabled/use-fieldset-disabled-legacy.mjs
var import_react_dom = /* @__PURE__ */ __toESM(require_react_dom(), 1);
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var __defProp$4 = Object.defineProperty;
var __name$4 = (target, value) => __defProp$4(target, "name", {
	value,
	configurable: true
});
var useLayoutEffect2 = canUseDOM ? import_react.useLayoutEffect : () => {};
function useFieldsetDisabled$2(element) {
	const [isDisabled, setIsDisabled] = import_react.useState(false);
	const isCurrentlyDisabled = isFieldsetDisabled(element);
	if (isCurrentlyDisabled !== isDisabled) setIsDisabled(isCurrentlyDisabled);
	useLayoutEffect2(() => {
		const isDisabledAfterCommit = isFieldsetDisabled(element);
		if (isDisabledAfterCommit !== isDisabled) setIsDisabled(isDisabledAfterCommit);
	});
	useLayoutEffect2(() => {
		const fieldsets = getFieldsets(element);
		if (fieldsets.length === 0) return;
		const observer = new MutationObserver(() => {
			const isDisabledAfterChange = isFieldsetDisabled(element);
			if (isDisabledAfterChange !== isDisabled) setIsDisabled(isDisabledAfterChange);
		});
		for (const fieldset of fieldsets) observer.observe(fieldset, {
			attributes: true,
			attributeFilter: ["disabled"]
		});
		return () => observer.disconnect();
	}, [element, isDisabled]);
	return isDisabled;
}
__name$4(useFieldsetDisabled$2, "useFieldsetDisabled");
//#endregion
//#region node_modules/@radix-ui/utils/dist/react/use-fieldset-disabled/use-fieldset-disabled-modern.mjs
var __defProp$3 = Object.defineProperty;
var __name$3 = (target, value) => __defProp$3(target, "name", {
	value,
	configurable: true
});
var useSyncExternalStore = import_react[" useSyncExternalStore ".trim().toString()];
function useFieldsetDisabled$1(element) {
	return useSyncExternalStore(import_react.useCallback((onChange) => {
		const observer = new MutationObserver(onChange);
		for (const fieldset of getFieldsets(element)) observer.observe(fieldset, {
			attributes: true,
			attributeFilter: ["disabled"]
		});
		return () => observer.disconnect();
	}, [element]), () => isFieldsetDisabled(element), () => false);
}
__name$3(useFieldsetDisabled$1, "useFieldsetDisabled");
//#endregion
//#region node_modules/@radix-ui/utils/dist/react/use-fieldset-disabled.mjs
var useFieldsetDisabled = typeof import_react[" useSyncExternalStore ".trim().toString()] === "function" ? useFieldsetDisabled$1 : useFieldsetDisabled$2;
//#endregion
//#region node_modules/@radix-ui/utils/dist/react/use-sync-after-form-reset.mjs
var __defProp$2 = Object.defineProperty;
var __name$2 = (target, value) => __defProp$2(target, "name", {
	value,
	configurable: true
});
function useSyncAfterFormReset(control, form, syncControl) {
	const [resetCount, setResetCount] = import_react.useState(0);
	const lastResetCountRef = import_react.useRef(0);
	const renderedResetCountRef = import_react.useRef(0);
	import_react.useEffect(() => {
		renderedResetCountRef.current = resetCount;
	}, [resetCount]);
	import_react.useEffect(() => {
		const associatedForm = (control && "current" in control ? control.current : control)?.form;
		if (!associatedForm) return;
		let timerId;
		const handleReset = /* @__PURE__ */ __name$2(() => {
			lastResetCountRef.current += 1;
			setResetCount(lastResetCountRef.current);
			queueMicrotask(syncControl);
			window.clearTimeout(timerId);
			timerId = window.setTimeout(() => {
				timerId = void 0;
				syncControl();
			});
		}, "handleReset");
		const handleSubmit = /* @__PURE__ */ __name$2(() => {
			if (!(timerId !== void 0)) return;
			(0, import_react_dom.flushSync)(() => void 0);
			if (renderedResetCountRef.current === lastResetCountRef.current) syncControl();
		}, "handleSubmit");
		const removeResetListener = addFormResetListener(associatedForm, handleReset);
		associatedForm.addEventListener("submit", handleSubmit, { capture: true });
		return () => {
			removeResetListener();
			associatedForm.removeEventListener("submit", handleSubmit, { capture: true });
			window.clearTimeout(timerId);
		};
	}, [
		control,
		form,
		syncControl
	]);
}
__name$2(useSyncAfterFormReset, "useSyncAfterFormReset");
//#endregion
//#region node_modules/@radix-ui/utils/dist/math.mjs
var __defProp$1 = Object.defineProperty;
var __name$1 = (target, value) => __defProp$1(target, "name", {
	value,
	configurable: true
});
function rectEquals(rect1, rect2) {
	return rect1.width === rect2.width && rect1.height === rect2.height && rect1.top === rect2.top && rect1.right === rect2.right && rect1.bottom === rect2.bottom && rect1.left === rect2.left;
}
__name$1(rectEquals, "rectEquals");
function clamp(value, [min, max]) {
	return Math.min(max, Math.max(min, value));
}
__name$1(clamp, "clamp");
//#endregion
//#region node_modules/@radix-ui/react-select/dist/index.mjs
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", {
	value,
	configurable: true
});
var Position = {
	ItemAligned: "item-aligned",
	Popper: "popper"
};
var Direction = {
	LTR: "ltr",
	RTL: "rtl"
};
var OPEN_KEYS = [
	" ",
	"Enter",
	"ArrowUp",
	"ArrowDown"
];
var SELECTION_KEYS = [" ", "Enter"];
var SELECT_NAME = "Select";
var [Collection, useCollection, createCollectionScope] = createCollection(SELECT_NAME);
var [createSelectContext, createSelectScope] = createContextScope(SELECT_NAME, [createCollectionScope, createPopperScope]);
var usePopperScope = createPopperScope();
var [SelectProviderImpl, useSelectContext] = createSelectContext(SELECT_NAME);
var [SelectNativeOptionsProvider, useSelectNativeOptionsContext] = createSelectContext(SELECT_NAME);
function SelectProvider(props) {
	const { __scopeSelect, children, open: openProp, defaultOpen, onOpenChange, value: valueProp, defaultValue, onValueChange, dir, name, autoComplete, disabled: disabledProp, required, form, internal_do_not_use_render } = props;
	const popperScope = usePopperScope(__scopeSelect);
	const [trigger, setTrigger] = import_react.useState(null);
	const isFieldsetDisabled = useFieldsetDisabled(trigger);
	const disabled = disabledProp || isFieldsetDisabled;
	const [valueNode, setValueNode] = import_react.useState(null);
	const [valueNodeHasChildren, setValueNodeHasChildren] = import_react.useState(false);
	const direction = useDirection(dir);
	const [open, setOpen] = useControllableState({
		prop: openProp,
		defaultProp: defaultOpen ?? false,
		onChange: onOpenChange,
		caller: SELECT_NAME
	});
	const [value, setValue] = useControllableState({
		prop: valueProp,
		defaultProp: defaultValue,
		onChange: onValueChange,
		caller: SELECT_NAME
	});
	const triggerPointerDownPosRef = import_react.useRef(null);
	const hasConsumerStoppedPropagationRef = import_react.useRef(false);
	const [userSelection, setUserSelection] = import_react.useState(null);
	const handleUserSelect = import_react.useCallback((nextValue) => {
		setUserSelection({
			value: nextValue,
			hasConsumerStoppedPropagation: hasConsumerStoppedPropagationRef.current
		});
		setValue(nextValue);
	}, [setValue]);
	const [initialValue] = import_react.useState(value);
	const resetValue = valueProp === void 0 ? defaultValue : initialValue;
	const handleReset = useCallbackRef(() => setValue(resetValue));
	import_react.useEffect(() => {
		const associatedForm = form && trigger ? getOwnerDocument(trigger).getElementById(form) : trigger?.form;
		if (isFormElement(associatedForm)) return addFormResetListener(associatedForm, handleReset);
	}, [
		form,
		trigger,
		handleReset
	]);
	const isFormControl = trigger ? !!form || !!trigger.closest("form") : true;
	const [nativeOptionsSet, setNativeOptionsSet] = import_react.useState(/* @__PURE__ */ new Set());
	const contentId = useId();
	const nativeSelectKey = Array.from(nativeOptionsSet).map((option) => option.props.value).join(";");
	const handleNativeOptionAdd = import_react.useCallback((option) => {
		setNativeOptionsSet((prev) => new Set(prev).add(option));
	}, []);
	const handleNativeOptionRemove = import_react.useCallback((option) => {
		setNativeOptionsSet((prev) => {
			const optionsSet = new Set(prev);
			optionsSet.delete(option);
			return optionsSet;
		});
	}, []);
	const context = {
		required,
		trigger,
		onTriggerChange: setTrigger,
		valueNode,
		onValueNodeChange: setValueNode,
		valueNodeHasChildren,
		onValueNodeHasChildrenChange: setValueNodeHasChildren,
		contentId,
		value,
		resetValue,
		onValueChange: setValue,
		hasConsumerStoppedPropagationRef,
		userSelection,
		onUserSelect: handleUserSelect,
		open,
		onOpenChange: setOpen,
		dir: direction,
		triggerPointerDownPosRef,
		disabled,
		name,
		autoComplete,
		form,
		nativeOptions: nativeOptionsSet,
		nativeSelectKey,
		isFormControl
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Popper, {
		...popperScope,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectProviderImpl, {
			scope: __scopeSelect,
			...context,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collection.Provider, {
				scope: __scopeSelect,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectNativeOptionsProvider, {
					scope: __scopeSelect,
					onNativeOptionAdd: handleNativeOptionAdd,
					onNativeOptionRemove: handleNativeOptionRemove,
					children: isFunction(internal_do_not_use_render) ? internal_do_not_use_render(context) : children
				})
			})
		})
	});
}
__name(SelectProvider, "SelectProvider");
var Select$1 = /* @__PURE__ */ __name((props) => {
	const { __scopeSelect, children, ...providerProps } = props;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectProvider, {
		__scopeSelect,
		...providerProps,
		internal_do_not_use_render: ({ isFormControl }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [children, isFormControl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectBubbleInput, { __scopeSelect }) : null] })
	});
}, "Select");
var TRIGGER_NAME = "SelectTrigger";
var SelectTrigger$1 = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function SelectTrigger2(props, forwardedRef) {
	const { __scopeSelect, disabled = false, ...triggerProps } = props;
	const popperScope = usePopperScope(__scopeSelect);
	const context = useSelectContext(TRIGGER_NAME, __scopeSelect);
	const isDisabled = context.disabled || disabled;
	const composedRefs = useComposedRefs(forwardedRef, context.onTriggerChange);
	const getItems = useCollection(__scopeSelect);
	const pointerTypeRef = import_react.useRef("touch");
	const [searchRef, handleTypeaheadSearch, resetTypeahead] = useTypeaheadSearch((search) => {
		const enabledItems = getItems().filter((item) => !item.disabled);
		const nextItem = findNextItem(enabledItems, search, enabledItems.find((item) => item.value === context.value));
		if (nextItem !== void 0) context.onUserSelect(nextItem.value);
	});
	const handleOpen = /* @__PURE__ */ __name((pointerEvent) => {
		if (!isDisabled) {
			context.onOpenChange(true);
			resetTypeahead();
		}
		if (pointerEvent) context.triggerPointerDownPosRef.current = {
			x: Math.round(pointerEvent.pageX),
			y: Math.round(pointerEvent.pageY)
		};
	}, "handleOpen");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopperAnchor, {
		asChild: true,
		...popperScope,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.button, {
			type: "button",
			role: "combobox",
			"aria-controls": context.open ? context.contentId : void 0,
			"aria-expanded": context.open,
			"aria-required": context.required,
			"aria-autocomplete": "none",
			dir: context.dir,
			"data-state": context.open ? "open" : "closed",
			disabled: isDisabled,
			"data-disabled": isDisabled ? "" : void 0,
			"data-placeholder": shouldShowPlaceholder(context.value) ? "" : void 0,
			...triggerProps,
			ref: composedRefs,
			onClick: composeEventHandlers(triggerProps.onClick, (event) => {
				event.currentTarget.focus();
				if (pointerTypeRef.current !== "mouse" && !context.open) handleOpen();
			}),
			onPointerDown: composeEventHandlers(triggerProps.onPointerDown, (event) => {
				pointerTypeRef.current = event.pointerType;
				const target = event.target;
				if (target.hasPointerCapture(event.pointerId)) target.releasePointerCapture(event.pointerId);
				if (event.button === 0 && event.ctrlKey === false && event.pointerType === "mouse") {
					handleOpen(event);
					event.preventDefault();
				}
			}),
			onKeyDown: composeEventHandlers(triggerProps.onKeyDown, (event) => {
				const isTypingAhead = searchRef.current !== "";
				if (!(event.ctrlKey || event.altKey || event.metaKey) && event.key.length === 1) {
					context.hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
					handleTypeaheadSearch(event.key);
				}
				if (isTypingAhead && event.key === " ") return;
				if (OPEN_KEYS.includes(event.key)) {
					handleOpen();
					event.preventDefault();
				}
			})
		})
	});
}, "SelectTrigger"));
var VALUE_NAME = "SelectValue";
var SelectValue$1 = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function SelectValue2(props, forwardedRef) {
	const { __scopeSelect, className, style, children, placeholder = "", ...valueProps } = props;
	const context = useSelectContext(VALUE_NAME, __scopeSelect);
	const { onValueNodeHasChildrenChange } = context;
	const hasChildren = children !== void 0;
	const composedRefs = useComposedRefs(forwardedRef, context.onValueNodeChange);
	useLayoutEffect2$1(() => {
		onValueNodeHasChildrenChange(hasChildren);
	}, [onValueNodeHasChildrenChange, hasChildren]);
	const showPlaceholder = shouldShowPlaceholder(context.value);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.span, {
		...valueProps,
		asChild: showPlaceholder ? false : valueProps.asChild,
		ref: composedRefs,
		style: { pointerEvents: "none" },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: showPlaceholder ? placeholder : children }, showPlaceholder ? "placeholder" : "value")
	});
}, "SelectValue"));
var SelectIcon = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function SelectIcon2(props, forwardedRef) {
	const { __scopeSelect, children, ...iconProps } = props;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.span, {
		"aria-hidden": true,
		...iconProps,
		ref: forwardedRef,
		children: children || "▼"
	});
}, "SelectIcon"));
var [PortalProvider, usePortalContext] = createSelectContext("SelectPortal", { forceMount: void 0 });
var SelectPortal = /* @__PURE__ */ __name((props) => {
	const { __scopeSelect, forceMount, ...portalProps } = props;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortalProvider, {
		scope: props.__scopeSelect,
		forceMount,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal, {
			asChild: true,
			...portalProps
		})
	});
}, "SelectPortal");
var CONTENT_NAME = "SelectContent";
var SelectContent$1 = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function SelectContent2(props, forwardedRef) {
	const portalContext = usePortalContext(CONTENT_NAME, props.__scopeSelect);
	const { forceMount = portalContext.forceMount, ...contentProps } = props;
	const context = useSelectContext(CONTENT_NAME, props.__scopeSelect);
	const [fragment, setFragment] = import_react.useState();
	useLayoutEffect2$1(() => {
		setFragment(new DocumentFragment());
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presence, {
		present: forceMount || context.open,
		children: ({ present }) => present ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContentImpl, {
			...contentProps,
			ref: forwardedRef
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContentFragment, {
			...contentProps,
			fragment
		})
	});
}, "SelectContent"));
var SelectContentFragment = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function SelectContentFragment2(props, forwardedRef) {
	const { __scopeSelect, children, fragment } = props;
	if (!fragment) return null;
	return import_react_dom.createPortal(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContentProvider, {
		scope: __scopeSelect,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collection.Slot, {
			scope: __scopeSelect,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: forwardedRef,
				children
			})
		})
	}), fragment);
}, "SelectContentFragment"));
var CONTENT_MARGIN = 10;
var [SelectContentProvider, useSelectContentContext] = createSelectContext(CONTENT_NAME);
var Slot = createSlot("SelectContent.RemoveScroll");
var SelectContentImpl = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function SelectContentImpl2(props, forwardedRef) {
	const { __scopeSelect } = props;
	const { position = Position.ItemAligned, onCloseAutoFocus, onEscapeKeyDown, onPointerDownOutside, side, sideOffset, align, alignOffset, arrowPadding, collisionBoundary, collisionPadding, collisionStrategy, sticky, hideWhenDetached, avoidCollisions, ...contentProps } = props;
	const context = useSelectContext(CONTENT_NAME, __scopeSelect);
	const [content, setContent] = import_react.useState(null);
	const [viewport, setViewport] = import_react.useState(null);
	const composedRefs = useComposedRefs(forwardedRef, setContent);
	const [selectedItem, setSelectedItem] = import_react.useState(null);
	const [selectedItemText, setSelectedItemText] = import_react.useState(null);
	const getItems = useCollection(__scopeSelect);
	const [placementCount, setPlacementCount] = import_react.useState(0);
	const isPositioned = placementCount > 0;
	const handlePlaced = import_react.useCallback(() => {
		setPlacementCount((count) => count + 1);
	}, []);
	const firstValidItemFoundRef = import_react.useRef(false);
	const firstItemFoundRef = import_react.useRef(false);
	const firstItemTextFoundRef = import_react.useRef(false);
	const portalRegistry = usePortalRegistry();
	useFocusGuards(content ? getOwnerDocument(content) : null);
	const focusFirst = import_react.useCallback((candidates) => {
		const [firstItem, ...restItems] = getItems().map((item) => item.ref.current);
		const [lastItem] = restItems.slice(-1);
		for (const candidate of candidates) {
			if (!candidate) continue;
			const PREVIOUSLY_FOCUSED_ELEMENT = getRootActiveElement(candidate);
			if (candidate === PREVIOUSLY_FOCUSED_ELEMENT) return;
			candidate.scrollIntoView({ block: "nearest" });
			if (candidate === firstItem && viewport) viewport.scrollTop = 0;
			if (candidate === lastItem && viewport) viewport.scrollTop = viewport.scrollHeight;
			candidate.focus();
			if (getRootActiveElement(candidate) !== PREVIOUSLY_FOCUSED_ELEMENT) return;
		}
	}, [getItems, viewport]);
	const focusSelectedItem = import_react.useCallback(() => focusFirst([selectedItem, content]), [
		focusFirst,
		selectedItem,
		content
	]);
	import_react.useEffect(() => {
		if (isPositioned) focusSelectedItem();
	}, [isPositioned, focusSelectedItem]);
	import_react.useEffect(() => {
		if (content && isPositioned) {
			const ownerDocument = getOwnerDocument(content);
			const portalledElements = [...portalRegistry.elements].filter((element) => getOwnerDocument(element) === ownerDocument);
			const hiddenOthers = hideOthers(/* @__PURE__ */ new Set([content, ...portalledElements]), ownerDocument.body);
			const unsubscribe = portalRegistry.subscribe((element) => {
				if (getOwnerDocument(element) === ownerDocument) return hiddenOthers.keep(element);
			});
			return () => {
				unsubscribe();
				hiddenOthers();
			};
		}
	}, [
		content,
		isPositioned,
		portalRegistry
	]);
	const { onOpenChange, trigger, triggerPointerDownPosRef } = context;
	import_react.useEffect(() => {
		if (content) {
			const ownerDocuments = /* @__PURE__ */ new Set([getOwnerDocument(content), getOwnerDocument(trigger)]);
			let pointerMoveDelta = {
				x: 0,
				y: 0
			};
			const handlePointerMove = /* @__PURE__ */ __name((event) => {
				pointerMoveDelta = {
					x: Math.abs(Math.round(event.pageX) - (triggerPointerDownPosRef.current?.x ?? 0)),
					y: Math.abs(Math.round(event.pageY) - (triggerPointerDownPosRef.current?.y ?? 0))
				};
			}, "handlePointerMove");
			const handlePointerUp = /* @__PURE__ */ __name((event) => {
				if (pointerMoveDelta.x <= 10 && pointerMoveDelta.y <= 10) event.preventDefault();
				else if (!event.composedPath().includes(content)) onOpenChange(false);
				for (const ownerDocument of ownerDocuments) {
					ownerDocument.removeEventListener("pointermove", handlePointerMove);
					ownerDocument.removeEventListener("pointerup", handlePointerUp, { capture: true });
				}
				triggerPointerDownPosRef.current = null;
			}, "handlePointerUp");
			if (triggerPointerDownPosRef.current !== null) for (const ownerDocument of ownerDocuments) {
				ownerDocument.addEventListener("pointermove", handlePointerMove);
				ownerDocument.addEventListener("pointerup", handlePointerUp, {
					capture: true,
					once: true
				});
			}
			return () => {
				for (const ownerDocument of ownerDocuments) {
					ownerDocument.removeEventListener("pointermove", handlePointerMove);
					ownerDocument.removeEventListener("pointerup", handlePointerUp, { capture: true });
				}
			};
		}
	}, [
		content,
		trigger,
		onOpenChange,
		triggerPointerDownPosRef
	]);
	import_react.useEffect(() => {
		const ownerWindow = getOwnerWindow(content);
		const close = /* @__PURE__ */ __name(() => onOpenChange(false), "close");
		ownerWindow.addEventListener("blur", close);
		ownerWindow.addEventListener("resize", close);
		return () => {
			ownerWindow.removeEventListener("blur", close);
			ownerWindow.removeEventListener("resize", close);
		};
	}, [content, onOpenChange]);
	const cancelPendingOutsidePressRef = import_react.useRef(null);
	import_react.useEffect(() => {
		return () => cancelPendingOutsidePressRef.current?.();
	}, []);
	const releasedInsidePointerIdRef = import_react.useRef(null);
	import_react.useEffect(() => {
		if (content) {
			const ownerDocument = getOwnerDocument(content);
			const handlePointerUp = /* @__PURE__ */ __name((event) => {
				releasedInsidePointerIdRef.current = isReleaseInsideContent(event, content) ? event.pointerId : null;
			}, "handlePointerUp");
			ownerDocument.addEventListener("pointerup", handlePointerUp, { capture: true });
			return () => {
				ownerDocument.removeEventListener("pointerup", handlePointerUp, { capture: true });
			};
		}
	}, [content]);
	const handlePointerDownOutside = /* @__PURE__ */ __name((event) => {
		onPointerDownOutside?.(event);
		if (event.defaultPrevented || !content) return;
		const pointerDownEvent = event.detail.originalEvent;
		if (pointerDownEvent.button !== 0) return;
		if (pointerDownEvent.pointerType === "touch" || pointerDownEvent.pointerType === "pen") {
			if (releasedInsidePointerIdRef.current === pointerDownEvent.pointerId) event.preventDefault();
			return;
		}
		event.preventDefault();
		cancelPendingOutsidePressRef.current?.();
		const ownerDocument = getOwnerDocument(content);
		const handlePointerUp = /* @__PURE__ */ __name((pointerUpEvent) => {
			if (pointerUpEvent.pointerId !== pointerDownEvent.pointerId) return;
			cancelPendingOutsidePress();
			if (isReleaseInsideContent(pointerUpEvent, content)) pointerUpEvent.preventDefault();
			else onOpenChange(false);
		}, "handlePointerUp");
		const handlePointerCancel = /* @__PURE__ */ __name((pointerCancelEvent) => {
			if (pointerCancelEvent.pointerId === pointerDownEvent.pointerId) cancelPendingOutsidePress();
		}, "handlePointerCancel");
		function cancelPendingOutsidePress() {
			ownerDocument.removeEventListener("pointerup", handlePointerUp, { capture: true });
			ownerDocument.removeEventListener("pointercancel", handlePointerCancel, { capture: true });
			cancelPendingOutsidePressRef.current = null;
		}
		__name(cancelPendingOutsidePress, "cancelPendingOutsidePress");
		ownerDocument.addEventListener("pointerup", handlePointerUp, { capture: true });
		ownerDocument.addEventListener("pointercancel", handlePointerCancel, { capture: true });
		cancelPendingOutsidePressRef.current = cancelPendingOutsidePress;
	}, "handlePointerDownOutside");
	const [searchRef, handleTypeaheadSearch] = useTypeaheadSearch((search) => {
		const enabledItems = getItems().filter((item) => !item.disabled);
		const activeElement = content ? getRootActiveElement(content) : null;
		const nextItem = findNextItem(enabledItems, search, enabledItems.find((item) => item.ref.current === activeElement));
		if (nextItem) setTimeout(() => nextItem.ref.current?.focus());
	});
	const itemRefCallback = import_react.useCallback((node, value, disabled) => {
		const isFirstItem = !firstItemFoundRef.current;
		if (isFirstItem) firstItemFoundRef.current = true;
		const isFirstValidItem = !firstValidItemFoundRef.current && !disabled;
		if (context.value !== void 0 && context.value === value || isFirstValidItem) {
			setSelectedItem(node);
			if (isFirstValidItem) firstValidItemFoundRef.current = true;
		} else if (isFirstItem) setSelectedItem(node);
	}, [context.value]);
	const handleItemLeave = import_react.useCallback(() => content?.focus(), [content]);
	const itemTextRefCallback = import_react.useCallback((node, value, disabled) => {
		if (!node) return;
		const isFirstItem = !firstItemTextFoundRef.current;
		if (isFirstItem) firstItemTextFoundRef.current = true;
		const isFirstValidItem = !firstValidItemFoundRef.current && !disabled;
		if (context.value !== void 0 && context.value === value || isFirstValidItem) setSelectedItemText(node);
		else if (isFirstItem) setSelectedItemText(node);
	}, [context.value]);
	const SelectPosition = position === Position.Popper ? SelectPopperPosition : SelectItemAlignedPosition;
	const popperContentProps = SelectPosition === SelectPopperPosition ? {
		side,
		sideOffset,
		align,
		alignOffset,
		arrowPadding,
		collisionBoundary,
		collisionPadding,
		collisionStrategy,
		sticky,
		hideWhenDetached,
		avoidCollisions
	} : {};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContentProvider, {
		scope: __scopeSelect,
		content,
		viewport,
		onViewportChange: setViewport,
		itemRefCallback,
		selectedItem,
		onItemLeave: handleItemLeave,
		itemTextRefCallback,
		focusSelectedItem,
		selectedItemText,
		position,
		isPositioned,
		placementCount,
		searchRef,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortalRegistryProvider, {
			registry: portalRegistry,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReactRemoveScroll, {
				as: Slot,
				allowPinchZoom: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FocusScope, {
					asChild: true,
					trapped: context.open,
					onMountAutoFocus: (event) => {
						event.preventDefault();
					},
					onUnmountAutoFocus: composeEventHandlers(onCloseAutoFocus, (event) => {
						context.trigger?.focus({ preventScroll: true });
						event.preventDefault();
					}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DismissableLayer, {
						asChild: true,
						disableOutsidePointerEvents: true,
						onEscapeKeyDown,
						onPointerDownOutside: handlePointerDownOutside,
						onFocusOutside: (event) => event.preventDefault(),
						onDismiss: () => context.onOpenChange(false),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPosition, {
							role: "listbox",
							id: context.contentId,
							"data-state": context.open ? "open" : "closed",
							dir: context.dir,
							onContextMenu: (event) => event.preventDefault(),
							...contentProps,
							...popperContentProps,
							onPlaced: handlePlaced,
							ref: composedRefs,
							style: {
								display: "flex",
								flexDirection: "column",
								outline: "none",
								...contentProps.style
							},
							onKeyDown: composeEventHandlers(contentProps.onKeyDown, (event) => {
								const isModifierKey = event.ctrlKey || event.altKey || event.metaKey;
								if (event.key === "Tab") event.preventDefault();
								if (!isModifierKey && event.key.length === 1) handleTypeaheadSearch(event.key);
								if ([
									"ArrowUp",
									"ArrowDown",
									"Home",
									"End"
								].includes(event.key)) {
									let candidateNodes = getItems().filter((item) => !item.disabled).map((item) => item.ref.current);
									if (["ArrowUp", "End"].includes(event.key)) candidateNodes = candidateNodes.slice().reverse();
									if (["ArrowUp", "ArrowDown"].includes(event.key)) {
										const currentElement = event.target;
										const currentIndex = candidateNodes.indexOf(currentElement);
										candidateNodes = candidateNodes.slice(currentIndex + 1);
									}
									setTimeout(() => focusFirst(candidateNodes));
									event.preventDefault();
								}
							})
						})
					})
				})
			})
		})
	});
}, "SelectContentImpl"));
var SelectItemAlignedPosition = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function SelectItemAlignedPosition2(props, forwardedRef) {
	const { __scopeSelect, onPlaced, ...popperProps } = props;
	const context = useSelectContext(CONTENT_NAME, __scopeSelect);
	const contentContext = useSelectContentContext(CONTENT_NAME, __scopeSelect);
	const [contentWrapper, setContentWrapper] = import_react.useState(null);
	const [content, setContent] = import_react.useState(null);
	const composedRefs = useComposedRefs(forwardedRef, setContent);
	const getItems = useCollection(__scopeSelect);
	const shouldExpandOnScrollRef = import_react.useRef(false);
	const shouldRepositionRef = import_react.useRef(true);
	const { viewport, selectedItem, selectedItemText, focusSelectedItem } = contentContext;
	const position = import_react.useCallback(() => {
		if (context.trigger && context.valueNode && contentWrapper && content && viewport) {
			const ownerWindow = getOwnerWindow(content);
			const zoom = getCSSZoom(contentWrapper);
			const viewportWidth = ownerWindow.innerWidth / zoom;
			const triggerRect = context.trigger.getBoundingClientRect();
			const contentRect = content.getBoundingClientRect();
			const applyHorizontalPosition = /* @__PURE__ */ __name((leftOrRight, minContentWidth) => {
				const contentWidth = Math.max(minContentWidth, contentRect.width / zoom);
				const maxEdge = viewportWidth - CONTENT_MARGIN;
				const clamped = clamp(leftOrRight, [CONTENT_MARGIN, Math.max(CONTENT_MARGIN, maxEdge - contentWidth)]);
				contentWrapper.style.minWidth = minContentWidth + "px";
				if (context.dir !== Direction.RTL) contentWrapper.style.left = clamped + "px";
				else contentWrapper.style.right = clamped + "px";
			}, "applyHorizontalPosition");
			if (!selectedItem || !selectedItemText) {
				if (getItems().length === 0) {
					const minContentWidth = triggerRect.width / zoom;
					applyHorizontalPosition(context.dir !== Direction.RTL ? triggerRect.left / zoom : viewportWidth - triggerRect.right / zoom, minContentWidth);
					const availableHeight2 = ownerWindow.innerHeight / zoom - CONTENT_MARGIN * 2;
					const top = clamp(triggerRect.top / zoom - CONTENT_MARGIN, [0, Math.max(0, availableHeight2 - contentRect.height / zoom)]);
					contentWrapper.style.bottom = "";
					contentWrapper.style.top = top + "px";
					contentWrapper.style.height = "";
					contentWrapper.style.minHeight = "";
					contentWrapper.style.margin = `${CONTENT_MARGIN}px 0`;
					contentWrapper.style.maxHeight = availableHeight2 + "px";
					onPlaced?.();
				}
				return;
			}
			const valueNodeRect = context.valueNode.getBoundingClientRect();
			const itemTextRect = selectedItemText.getBoundingClientRect();
			if (context.dir !== Direction.RTL) {
				const itemTextOffset = itemTextRect.left - contentRect.left;
				const left = (valueNodeRect.left - itemTextOffset) / zoom;
				const leftDelta = triggerRect.left / zoom - left;
				applyHorizontalPosition(left, triggerRect.width / zoom + leftDelta);
			} else {
				const itemTextOffset = contentRect.right - itemTextRect.right;
				const right = viewportWidth - (valueNodeRect.right + itemTextOffset) / zoom;
				const rightDelta = viewportWidth - triggerRect.right / zoom - right;
				applyHorizontalPosition(right, triggerRect.width / zoom + rightDelta);
			}
			const items = getItems();
			const availableHeight = ownerWindow.innerHeight / zoom - CONTENT_MARGIN * 2;
			const itemsHeight = viewport.scrollHeight;
			const contentStyles = ownerWindow.getComputedStyle(content);
			const contentBorderTopWidth = parseFloat(contentStyles.borderTopWidth) || 0;
			const contentPaddingTop = parseFloat(contentStyles.paddingTop) || 0;
			const contentBorderBottomWidth = parseFloat(contentStyles.borderBottomWidth) || 0;
			const contentPaddingBottom = parseFloat(contentStyles.paddingBottom) || 0;
			const fullContentHeight = contentBorderTopWidth + contentPaddingTop + itemsHeight + contentPaddingBottom + contentBorderBottomWidth;
			const minContentHeight = Math.min(selectedItem.offsetHeight * 5, fullContentHeight);
			const viewportStyles = ownerWindow.getComputedStyle(viewport);
			const viewportPaddingTop = parseFloat(viewportStyles.paddingTop) || 0;
			const viewportPaddingBottom = parseFloat(viewportStyles.paddingBottom) || 0;
			const topEdgeToTriggerMiddle = (triggerRect.top + triggerRect.height / 2) / zoom - CONTENT_MARGIN;
			const triggerMiddleToBottomEdge = availableHeight - topEdgeToTriggerMiddle;
			const selectedItemHalfHeight = selectedItem.offsetHeight / 2;
			const itemOffsetMiddle = selectedItem.offsetTop + selectedItemHalfHeight;
			const contentTopToItemMiddle = contentBorderTopWidth + contentPaddingTop + itemOffsetMiddle;
			const itemMiddleToContentBottom = fullContentHeight - contentTopToItemMiddle;
			if (contentTopToItemMiddle <= topEdgeToTriggerMiddle) {
				const isLastItem = items.length > 0 && selectedItem === items[items.length - 1].ref.current;
				contentWrapper.style.top = "";
				contentWrapper.style.bottom = "0px";
				const viewportOffsetBottom = content.clientHeight - viewport.offsetTop - viewport.offsetHeight;
				const height = contentTopToItemMiddle + Math.max(triggerMiddleToBottomEdge, selectedItemHalfHeight + (isLastItem ? viewportPaddingBottom : 0) + viewportOffsetBottom + contentBorderBottomWidth);
				contentWrapper.style.height = height + "px";
			} else {
				const isFirstItem = items.length > 0 && selectedItem === items[0].ref.current;
				contentWrapper.style.bottom = "";
				contentWrapper.style.top = "0px";
				const height = Math.max(topEdgeToTriggerMiddle, contentBorderTopWidth + viewport.offsetTop + (isFirstItem ? viewportPaddingTop : 0) + selectedItemHalfHeight) + itemMiddleToContentBottom;
				contentWrapper.style.height = height + "px";
				viewport.scrollTop = contentTopToItemMiddle - topEdgeToTriggerMiddle + viewport.offsetTop;
			}
			contentWrapper.style.margin = `${CONTENT_MARGIN}px 0`;
			contentWrapper.style.minHeight = minContentHeight + "px";
			contentWrapper.style.maxHeight = availableHeight + "px";
			onPlaced?.();
			requestAnimationFrame(() => shouldExpandOnScrollRef.current = true);
		}
	}, [
		getItems,
		context.trigger,
		context.valueNode,
		contentWrapper,
		content,
		viewport,
		selectedItem,
		selectedItemText,
		context.dir,
		onPlaced
	]);
	useLayoutEffect2$1(() => position(), [position]);
	const [contentZIndex, setContentZIndex] = import_react.useState();
	useLayoutEffect2$1(() => {
		if (content) setContentZIndex(getOwnerWindow(content).getComputedStyle(content).zIndex);
	}, [content]);
	const handleScrollButtonChange = import_react.useCallback((node) => {
		if (node && shouldRepositionRef.current === true) {
			position();
			focusSelectedItem?.();
			shouldRepositionRef.current = false;
		}
	}, [position, focusSelectedItem]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectViewportProvider, {
		scope: __scopeSelect,
		contentWrapper,
		shouldExpandOnScrollRef,
		onScrollButtonChange: handleScrollButtonChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: setContentWrapper,
			style: {
				display: "flex",
				flexDirection: "column",
				position: "fixed",
				zIndex: contentZIndex
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
				...popperProps,
				ref: composedRefs,
				style: {
					boxSizing: "border-box",
					maxHeight: "100%",
					...popperProps.style
				}
			})
		})
	});
}, "SelectItemAlignedPosition"));
var SelectPopperPosition = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function SelectPopperPosition2(props, forwardedRef) {
	const { __scopeSelect, align = "start", collisionPadding = CONTENT_MARGIN, ...popperProps } = props;
	const popperScope = usePopperScope(__scopeSelect);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopperContent, {
		...popperScope,
		...popperProps,
		ref: forwardedRef,
		align,
		collisionPadding,
		style: {
			boxSizing: "border-box",
			...popperProps.style,
			"--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
			"--radix-select-content-available-width": "var(--radix-popper-available-width)",
			"--radix-select-content-available-height": "var(--radix-popper-available-height)",
			"--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
			"--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
		}
	});
}, "SelectPopperPosition"));
var [SelectViewportProvider, useSelectViewportContext] = createSelectContext(CONTENT_NAME, {});
var VIEWPORT_NAME = "SelectViewport";
var SelectViewport = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function SelectViewport2(props, forwardedRef) {
	const { __scopeSelect, nonce, ...viewportProps } = props;
	const contentContext = useSelectContentContext(VIEWPORT_NAME, __scopeSelect);
	const viewportContext = useSelectViewportContext(VIEWPORT_NAME, __scopeSelect);
	const composedRefs = useComposedRefs(forwardedRef, contentContext.onViewportChange);
	const prevScrollTopRef = import_react.useRef(0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", {
		dangerouslySetInnerHTML: { __html: `[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}` },
		nonce
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collection.Slot, {
		scope: __scopeSelect,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
			"data-radix-select-viewport": "",
			role: "presentation",
			...viewportProps,
			ref: composedRefs,
			style: {
				position: "relative",
				flex: 1,
				overflowX: "hidden",
				overflowY: "auto",
				...viewportProps.style
			},
			onScroll: composeEventHandlers(viewportProps.onScroll, (event) => {
				const viewport = event.currentTarget;
				const { contentWrapper, shouldExpandOnScrollRef } = viewportContext;
				if (shouldExpandOnScrollRef?.current && contentWrapper) {
					const scrolledBy = Math.abs(prevScrollTopRef.current - viewport.scrollTop);
					if (scrolledBy > 0) {
						const zoom = getCSSZoom(contentWrapper);
						const availableHeight = getOwnerWindow(contentWrapper).innerHeight / zoom - CONTENT_MARGIN * 2;
						const cssMinHeight = parseFloat(contentWrapper.style.minHeight);
						const cssHeight = parseFloat(contentWrapper.style.height);
						const prevHeight = Math.max(cssMinHeight, cssHeight);
						if (prevHeight < availableHeight) {
							const nextHeight = prevHeight + scrolledBy;
							const clampedNextHeight = Math.min(availableHeight, nextHeight);
							const heightDiff = nextHeight - clampedNextHeight;
							contentWrapper.style.height = clampedNextHeight + "px";
							if (contentWrapper.style.bottom === "0px") {
								viewport.scrollTop = heightDiff > 0 ? heightDiff : 0;
								contentWrapper.style.justifyContent = "flex-end";
							}
						}
					}
				}
				prevScrollTopRef.current = viewport.scrollTop;
			})
		})
	})] });
}, "SelectViewport"));
var [SelectGroupContextProvider, useSelectGroupContext] = createSelectContext("SelectGroup");
var LABEL_NAME = "SelectLabel";
var SelectLabel$1 = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function SelectLabel2(props, forwardedRef) {
	const { __scopeSelect, ...labelProps } = props;
	const groupContext = useSelectGroupContext(LABEL_NAME, __scopeSelect);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
		id: groupContext.id,
		...labelProps,
		ref: forwardedRef
	});
}, "SelectLabel"));
var ITEM_NAME = "SelectItem";
var [SelectItemContextProvider, useSelectItemContext] = createSelectContext(ITEM_NAME);
var SelectItem$1 = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function SelectItem2(props, forwardedRef) {
	const { __scopeSelect, value, disabled: disabledProp = false, textValue: textValueProp, ...itemProps } = props;
	const context = useSelectContext(ITEM_NAME, __scopeSelect);
	const disabled = disabledProp || context.disabled === true;
	const contentContext = useSelectContentContext(ITEM_NAME, __scopeSelect);
	const isSelected = context.value === value;
	const [textValue, setTextValue] = import_react.useState(textValueProp ?? "");
	const [isFocused, setIsFocused] = import_react.useState(false);
	const handleItemRefCallback = useCallbackRef((node) => contentContext.itemRefCallback?.(node, value, disabled));
	const composedRefs = useComposedRefs(forwardedRef, handleItemRefCallback);
	const textId = useId();
	const pointerTypeRef = import_react.useRef("touch");
	function handleSelect(event) {
		context.hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
		context.onUserSelect(value);
		context.onOpenChange(false);
	}
	__name(handleSelect, "handleSelect");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemContextProvider, {
		scope: __scopeSelect,
		value,
		disabled,
		textId,
		isSelected,
		onItemTextChange: import_react.useCallback((node) => {
			setTextValue((prevTextValue) => prevTextValue || (node?.textContent ?? "").trim());
		}, []),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collection.ItemSlot, {
			scope: __scopeSelect,
			value,
			disabled,
			textValue,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
				role: "option",
				"aria-labelledby": textId,
				"data-highlighted": isFocused ? "" : void 0,
				"aria-selected": isSelected && isFocused,
				"data-state": isSelected ? "checked" : "unchecked",
				"aria-disabled": disabled || void 0,
				"data-disabled": disabled ? "" : void 0,
				tabIndex: disabled ? void 0 : -1,
				...itemProps,
				ref: composedRefs,
				onFocus: composeEventHandlers(itemProps.onFocus, () => setIsFocused(true)),
				onBlur: composeEventHandlers(itemProps.onBlur, () => setIsFocused(false)),
				onClick: composeEventHandlers(itemProps.onClick, (event) => {
					if (disabled) return;
					if (pointerTypeRef.current !== "mouse") handleSelect(event);
				}),
				onPointerUp: composeEventHandlers(itemProps.onPointerUp, (event) => {
					if (disabled) return;
					if (pointerTypeRef.current === "mouse") handleSelect(event);
				}),
				onPointerDown: composeEventHandlers(itemProps.onPointerDown, (event) => {
					pointerTypeRef.current = event.pointerType;
				}),
				onPointerMove: composeEventHandlers(itemProps.onPointerMove, (event) => {
					pointerTypeRef.current = event.pointerType;
					if (disabled) contentContext.onItemLeave?.();
					else if (pointerTypeRef.current === "mouse") event.currentTarget.focus({ preventScroll: true });
				}),
				onPointerLeave: composeEventHandlers(itemProps.onPointerLeave, (event) => {
					if (event.currentTarget === getRootActiveElement(event.currentTarget)) contentContext.onItemLeave?.();
				}),
				onKeyDown: composeEventHandlers(itemProps.onKeyDown, (event) => {
					if (disabled || event.target !== event.currentTarget) return;
					if (contentContext.searchRef?.current !== "" && event.key === " ") return;
					if (SELECTION_KEYS.includes(event.key)) handleSelect(event);
					if (event.key === " ") event.preventDefault();
				})
			})
		})
	});
}, "SelectItem"));
var ITEM_TEXT_NAME = "SelectItemText";
var SelectItemText = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function SelectItemText2(props, forwardedRef) {
	const { __scopeSelect, className, style, ...itemTextProps } = props;
	const context = useSelectContext(ITEM_TEXT_NAME, __scopeSelect);
	const contentContext = useSelectContentContext(ITEM_TEXT_NAME, __scopeSelect);
	const itemContext = useSelectItemContext(ITEM_TEXT_NAME, __scopeSelect);
	const nativeOptionsContext = useSelectNativeOptionsContext(ITEM_TEXT_NAME, __scopeSelect);
	const [itemTextNode, setItemTextNode] = import_react.useState(null);
	const handleItemTextRefCallback = useCallbackRef((node) => contentContext.itemTextRefCallback?.(node, itemContext.value, itemContext.disabled));
	const composedRefs = useComposedRefs(forwardedRef, setItemTextNode, itemContext.onItemTextChange, handleItemTextRefCallback);
	const textContent = itemTextNode?.textContent;
	const nativeOption = import_react.useMemo(() => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
		value: itemContext.value,
		disabled: itemContext.disabled,
		children: textContent
	}, itemContext.value), [
		itemContext.disabled,
		itemContext.value,
		textContent
	]);
	const { onNativeOptionAdd, onNativeOptionRemove } = nativeOptionsContext;
	useLayoutEffect2$1(() => {
		onNativeOptionAdd(nativeOption);
		return () => onNativeOptionRemove(nativeOption);
	}, [
		onNativeOptionAdd,
		onNativeOptionRemove,
		nativeOption
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.span, {
		id: itemContext.textId,
		...itemTextProps,
		ref: composedRefs
	}), itemContext.isSelected && context.valueNode && !context.valueNodeHasChildren && !shouldShowPlaceholder(context.value) ? import_react_dom.createPortal(itemTextProps.children, context.valueNode) : null] });
}, "SelectItemText"));
var ITEM_INDICATOR_NAME = "SelectItemIndicator";
var SelectItemIndicator = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function SelectItemIndicator2(props, forwardedRef) {
	const { __scopeSelect, ...itemIndicatorProps } = props;
	return useSelectItemContext(ITEM_INDICATOR_NAME, __scopeSelect).isSelected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.span, {
		"aria-hidden": true,
		...itemIndicatorProps,
		ref: forwardedRef
	}) : null;
}, "SelectItemIndicator"));
var SCROLL_UP_BUTTON_NAME = "SelectScrollUpButton";
var SelectScrollUpButton$1 = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function SelectScrollUpButton2(props, forwardedRef) {
	const contentContext = useSelectContentContext(SCROLL_UP_BUTTON_NAME, props.__scopeSelect);
	const viewportContext = useSelectViewportContext(SCROLL_UP_BUTTON_NAME, props.__scopeSelect);
	const canScrollUp = useScrollButton(contentContext, props.__scopeSelect, "up");
	const composedRefs = useComposedRefs(forwardedRef, viewportContext.onScrollButtonChange);
	return canScrollUp ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollButtonImpl, {
		...props,
		ref: composedRefs,
		onAutoScroll: () => {
			const { viewport, selectedItem } = contentContext;
			if (viewport && selectedItem) viewport.scrollTop = viewport.scrollTop - selectedItem.offsetHeight;
		}
	}) : null;
}, "SelectScrollUpButton"));
var SCROLL_DOWN_BUTTON_NAME = "SelectScrollDownButton";
var SelectScrollDownButton$1 = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function SelectScrollDownButton2(props, forwardedRef) {
	const contentContext = useSelectContentContext(SCROLL_DOWN_BUTTON_NAME, props.__scopeSelect);
	const viewportContext = useSelectViewportContext(SCROLL_DOWN_BUTTON_NAME, props.__scopeSelect);
	const canScrollDown = useScrollButton(contentContext, props.__scopeSelect, "down");
	const composedRefs = useComposedRefs(forwardedRef, viewportContext.onScrollButtonChange);
	return canScrollDown ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollButtonImpl, {
		...props,
		ref: composedRefs,
		onAutoScroll: () => {
			const { viewport, selectedItem } = contentContext;
			if (viewport && selectedItem) viewport.scrollTop = viewport.scrollTop + selectedItem.offsetHeight;
		}
	}) : null;
}, "SelectScrollDownButton"));
function useScrollButton({ viewport, isPositioned, placementCount }, scope, direction) {
	const [canScroll, setCanScroll] = import_react.useState(false);
	const previousHeightRef = import_react.useRef(0);
	const getItems = useCollection(scope);
	useLayoutEffect2$1(() => {
		if (viewport && isPositioned) {
			let wasScrollable = false;
			const handleScroll = /* @__PURE__ */ __name(() => {
				const scrollable = direction === "up" ? viewport.scrollTop > 0 : Math.ceil(viewport.scrollTop) < viewport.scrollHeight - viewport.clientHeight;
				if (scrollable && !wasScrollable) previousHeightRef.current = viewport.getBoundingClientRect().height;
				wasScrollable = scrollable;
				setCanScroll(scrollable);
			}, "handleScroll");
			handleScroll();
			viewport.addEventListener("scroll", handleScroll);
			return () => viewport.removeEventListener("scroll", handleScroll);
		}
	}, [
		viewport,
		isPositioned,
		placementCount,
		direction
	]);
	useLayoutEffect2$1(() => {
		if (canScroll && viewport) {
			const activeElement = getRootActiveElement(viewport);
			const item = getItems().find((item2) => item2.ref.current === activeElement)?.ref.current;
			if (item) {
				const itemBottom = item.getBoundingClientRect().bottom;
				const viewportRect = viewport.getBoundingClientRect();
				const previousBottom = viewportRect.top + previousHeightRef.current;
				if (itemBottom > viewportRect.bottom && itemBottom < previousBottom + 1) item.scrollIntoView({ block: "nearest" });
			}
		}
	}, [
		canScroll,
		viewport,
		getItems
	]);
	return canScroll;
}
__name(useScrollButton, "useScrollButton");
var SelectScrollButtonImpl = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function SelectScrollButtonImpl2(props, forwardedRef) {
	const { __scopeSelect, onAutoScroll, ...scrollIndicatorProps } = props;
	const contentContext = useSelectContentContext("SelectScrollButton", __scopeSelect);
	const autoScrollTimerRef = import_react.useRef(null);
	const clearAutoScrollTimer = import_react.useCallback(() => {
		if (autoScrollTimerRef.current !== null) {
			window.clearInterval(autoScrollTimerRef.current);
			autoScrollTimerRef.current = null;
		}
	}, []);
	import_react.useEffect(() => {
		return () => clearAutoScrollTimer();
	}, [clearAutoScrollTimer]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
		"aria-hidden": true,
		...scrollIndicatorProps,
		ref: forwardedRef,
		style: {
			flexShrink: 0,
			...scrollIndicatorProps.style
		},
		onPointerDown: composeEventHandlers(scrollIndicatorProps.onPointerDown, () => {
			if (autoScrollTimerRef.current === null) autoScrollTimerRef.current = window.setInterval(onAutoScroll, 50);
		}),
		onPointerMove: composeEventHandlers(scrollIndicatorProps.onPointerMove, () => {
			contentContext.onItemLeave?.();
			if (autoScrollTimerRef.current === null) autoScrollTimerRef.current = window.setInterval(onAutoScroll, 50);
		}),
		onPointerLeave: composeEventHandlers(scrollIndicatorProps.onPointerLeave, () => {
			clearAutoScrollTimer();
		})
	});
}, "SelectScrollButtonImpl"));
var SelectSeparator$1 = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function SelectSeparator2(props, forwardedRef) {
	const { __scopeSelect, ...separatorProps } = props;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
		"aria-hidden": true,
		...separatorProps,
		ref: forwardedRef
	});
}, "SelectSeparator"));
var BUBBLE_INPUT_NAME = "SelectBubbleInput";
var SelectBubbleInput = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function SelectBubbleInput2({ __scopeSelect, ...props }, forwardedRef) {
	const context = useSelectContext(BUBBLE_INPUT_NAME, __scopeSelect);
	const { value, onValueChange, required, disabled, name, autoComplete, form, userSelection } = context;
	const { resetValue, nativeOptions, nativeSelectKey } = context;
	const ref = import_react.useRef(null);
	const composedRefs = useComposedRefs(forwardedRef, ref);
	const selectValue = value ?? "";
	const prevValueRef = import_react.useRef(selectValue);
	const handleReset = useCallbackRef(() => {
		const select = ref.current;
		if (!select) return;
		const resetSelectValue = resetValue ?? "";
		for (const option of Array.from(select.options)) option.defaultSelected = option.value === resetSelectValue;
	});
	import_react.useEffect(() => {
		const associatedForm = ref.current?.form;
		if (!associatedForm) return;
		return addFormResetListener(associatedForm, handleReset);
	}, [form, handleReset]);
	useSyncAfterFormReset(ref, form, useCallbackRef(() => {
		const select = ref.current;
		if (select) select.value = selectValue;
	}));
	const handledUserSelectionRef = import_react.useRef(userSelection);
	const isDispatchingUserSelectionRef = import_react.useRef(false);
	const hasEmptyValueOption = Array.from(nativeOptions).some((option) => (option.props.value ?? "") === "");
	import_react.useEffect(() => {
		const select = ref.current;
		if (!select) return;
		const selectProto = getOwnerWindow(select).HTMLSelectElement.prototype;
		const setValue = Object.getOwnPropertyDescriptor(selectProto, "value").set;
		const isNewUserSelection = userSelection !== null && userSelection !== handledUserSelectionRef.current;
		handledUserSelectionRef.current = userSelection;
		const valueChanged = prevValueRef.current !== selectValue;
		prevValueRef.current = selectValue;
		const isUserInteraction = isNewUserSelection && valueChanged;
		if (isNewUserSelection && !valueChanged && userSelection.value !== selectValue && !userSelection.hasConsumerStoppedPropagation && setValue) {
			isDispatchingUserSelectionRef.current = true;
			try {
				setValue.call(select, userSelection.value);
				select.dispatchEvent(new Event("change", { bubbles: true }));
			} finally {
				isDispatchingUserSelectionRef.current = false;
				setValue.call(select, selectValue);
			}
			return;
		}
		const bubbles = isUserInteraction && !userSelection.hasConsumerStoppedPropagation;
		if (valueChanged && setValue) {
			const event = new Event("change", { bubbles });
			setValue.call(select, selectValue);
			select.dispatchEvent(event);
		}
	}, [selectValue, userSelection]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Primitive.select, {
		"aria-hidden": true,
		required,
		tabIndex: -1,
		name,
		autoComplete,
		disabled,
		form,
		onChange: (event) => {
			if (!isDispatchingUserSelectionRef.current) onValueChange(event.target.value);
		},
		...props,
		style: {
			...VISUALLY_HIDDEN_STYLES,
			...props.style
		},
		ref: composedRefs,
		defaultValue: selectValue,
		children: [shouldShowPlaceholder(value) && !hasEmptyValueOption ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "" }) : null, Array.from(nativeOptions)]
	}, nativeSelectKey);
}, "SelectBubbleInput"));
function isFunction(value) {
	return typeof value === "function";
}
__name(isFunction, "isFunction");
function shouldShowPlaceholder(value) {
	return value === "" || value === void 0;
}
__name(shouldShowPlaceholder, "shouldShowPlaceholder");
function isReleaseInsideContent(event, content) {
	if (event.composedPath().includes(content)) return true;
	let root = getOwnerDocument(content);
	let previousHit = null;
	while (root && typeof root.elementFromPoint === "function") {
		const hit = root.elementFromPoint(event.clientX, event.clientY);
		if (!hit || hit === previousHit) break;
		if (content.contains(hit)) return true;
		previousHit = hit;
		root = hit.shadowRoot;
	}
	return false;
}
__name(isReleaseInsideContent, "isReleaseInsideContent");
function useTypeaheadSearch(onSearchChange) {
	const handleSearchChange = useCallbackRef(onSearchChange);
	const searchRef = import_react.useRef("");
	const timerRef = import_react.useRef(0);
	const handleTypeaheadSearch = import_react.useCallback((key) => {
		const search = searchRef.current + key;
		handleSearchChange(search);
		function updateSearch(value) {
			searchRef.current = value;
			window.clearTimeout(timerRef.current);
			if (value !== "") timerRef.current = window.setTimeout(() => updateSearch(""), 1e3);
		}
		__name(updateSearch, "updateSearch");
		updateSearch(search);
	}, [handleSearchChange]);
	const resetTypeahead = import_react.useCallback(() => {
		searchRef.current = "";
		window.clearTimeout(timerRef.current);
	}, []);
	import_react.useEffect(() => {
		return () => window.clearTimeout(timerRef.current);
	}, []);
	return [
		searchRef,
		handleTypeaheadSearch,
		resetTypeahead
	];
}
__name(useTypeaheadSearch, "useTypeaheadSearch");
function findNextItem(items, search, currentItem) {
	const normalizedSearch = search.length > 1 && Array.from(search).every((char) => char === search[0]) ? search[0] : search;
	const currentItemIndex = currentItem ? items.indexOf(currentItem) : -1;
	let wrappedItems = wrapArray(items, Math.max(currentItemIndex, 0));
	if (normalizedSearch.length === 1) wrappedItems = wrappedItems.filter((v) => v !== currentItem);
	const nextItem = wrappedItems.find((item) => item.textValue.toLowerCase().startsWith(normalizedSearch.toLowerCase()));
	return nextItem !== currentItem ? nextItem : void 0;
}
__name(findNextItem, "findNextItem");
function getCSSZoom(element) {
	if (typeof element.currentCSSZoom === "number" && element.currentCSSZoom > 0) return element.currentCSSZoom;
	let zoom = 1;
	let current = element;
	while (current) {
		const rawZoom = getOwnerWindow(current).getComputedStyle(current).zoom;
		if (rawZoom && rawZoom !== "normal") {
			const parsed = parseFloat(rawZoom);
			if (Number.isFinite(parsed) && parsed > 0) zoom *= rawZoom.trim().endsWith("%") ? parsed / 100 : parsed;
		}
		if (current.parentElement) current = current.parentElement;
		else {
			const root = current.getRootNode();
			current = isShadowRoot(root) ? root.host : null;
		}
	}
	return zoom;
}
__name(getCSSZoom, "getCSSZoom");
//#endregion
//#region src/components/ui/select.tsx
var Select = Select$1;
var SelectValue = SelectValue$1;
var SelectTrigger = import_react.forwardRef(({ className, size = "default", children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectTrigger$1, {
	ref,
	"data-size": size,
	className: cn("flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background cursor-pointer data-[size=sm]:h-8 data-[placeholder]:text-muted-foreground focus:outline-hidden focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectIcon, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 opacity-50" })
	})]
}));
SelectTrigger.displayName = SelectTrigger$1.displayName;
var SelectScrollUpButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4" })
}));
SelectScrollUpButton.displayName = SelectScrollUpButton$1.displayName;
var SelectScrollDownButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4" })
}));
SelectScrollDownButton.displayName = SelectScrollDownButton$1.displayName;
var SelectContent = import_react.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent$1, {
	ref,
	className: cn("relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)", position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", className),
	position,
	...props,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectViewport, {
			className: cn("p-1", position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"),
			children
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton, {})
	]
}) }));
SelectContent.displayName = SelectContent$1.displayName;
var SelectLabel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", className),
	...props
}));
SelectLabel.displayName = SelectLabel$1.displayName;
var SelectItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem$1, {
	ref,
	className: cn("relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm focus:outline-hidden focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemText, { children })]
}));
SelectItem.displayName = SelectItem$1.displayName;
var SelectSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
SelectSeparator.displayName = SelectSeparator$1.displayName;
//#endregion
//#region src/components/ui/table.tsx
var Table = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: "relative w-full overflow-auto",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
		ref,
		className: cn("w-full caption-bottom text-sm", className),
		...props
	})
}));
Table.displayName = "Table";
var TableHeader = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
	ref,
	className: cn("[&_tr]:border-b", className),
	...props
}));
TableHeader.displayName = "TableHeader";
var TableBody = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
	ref,
	className: cn("[&_tr:last-child]:border-0", className),
	...props
}));
TableBody.displayName = "TableBody";
var TableFooter = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", {
	ref,
	className: cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className),
	...props
}));
TableFooter.displayName = "TableFooter";
var TableRow = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
	ref,
	className: cn("border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted", className),
	...props
}));
TableRow.displayName = "TableRow";
var TableHead = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
	ref,
	className: cn("h-10 px-2 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
	...props
}));
TableHead.displayName = "TableHead";
var TableCell = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
	ref,
	className: cn("p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
	...props
}));
TableCell.displayName = "TableCell";
var TableCaption = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", {
	ref,
	className: cn("mt-4 text-sm text-muted-foreground", className),
	...props
}));
TableCaption.displayName = "TableCaption";
//#endregion
//#region src/lib/export.ts
function downloadBlob(blob, filename) {
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = filename;
	document.body.appendChild(a);
	a.click();
	a.remove();
	setTimeout(() => URL.revokeObjectURL(url), 3e4);
}
function matrix(cols, rows) {
	return rows.map((r) => cols.map((c) => c.value(r) ?? ""));
}
function exportCsv(name, cols, rows) {
	const esc = (v) => {
		const s = String(v);
		return /[",\n]/.test(s) ? `"${s.replace(/"/g, "\"\"")}"` : s;
	};
	const lines = [cols.map((c) => esc(c.header)).join(","), ...matrix(cols, rows).map((r) => r.map(esc).join(","))];
	downloadBlob(new Blob(["﻿" + lines.join("\n")], { type: "text/csv;charset=utf-8" }), `${name}.csv`);
}
async function exportXlsx(name, cols, rows) {
	const { default: writeXlsxFile } = await __vitePreload(async () => {
		const { default: writeXlsxFile } = await import("./browser-BvNHYWII.js");
		return { default: writeXlsxFile };
	}, __vite__mapDeps([0,1]));
	downloadBlob(await writeXlsxFile([cols.map((c) => ({
		value: c.header,
		fontWeight: "bold"
	})), ...matrix(cols, rows).map((r) => r.map((v) => ({ value: v })))], { columns: cols.map(() => ({ width: 18 })) }).toBlob(), `${name}.xlsx`);
}
async function exportPdf(title, cols, rows, subtitle) {
	const { jsPDF } = await __vitePreload(async () => {
		const { jsPDF } = await import("./jspdf.es.min-CXrzoZsi.js");
		return { jsPDF };
	}, __vite__mapDeps([2,3,4,5,1]));
	const { default: autoTable } = await __vitePreload(async () => {
		const { default: autoTable } = await import("./jspdf.plugin.autotable-CzTs7md7.js");
		return { default: autoTable };
	}, []);
	const doc = new jsPDF({ orientation: cols.length > 6 ? "landscape" : "portrait" });
	doc.setFontSize(14);
	doc.text(title, 14, 16);
	doc.setFontSize(9);
	doc.setTextColor(110);
	doc.text(`SeaTrade ERP · ${subtitle ?? ""} · Generated ${(/* @__PURE__ */ new Date()).toLocaleString("en-GB")}`, 14, 22);
	autoTable(doc, {
		startY: 27,
		head: [cols.map((c) => c.header)],
		body: matrix(cols, rows).map((r) => r.map(String)),
		styles: { fontSize: 8 },
		headStyles: { fillColor: [
			24,
			38,
			74
		] }
	});
	doc.save(`${title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.pdf`);
}
/** A simple branded document (invoice, payslip, statement). */
async function exportDocumentPdf(opts) {
	const { jsPDF } = await __vitePreload(async () => {
		const { jsPDF } = await import("./jspdf.es.min-CXrzoZsi.js");
		return { jsPDF };
	}, __vite__mapDeps([2,3,4,5,1]));
	const { default: autoTable } = await __vitePreload(async () => {
		const { default: autoTable } = await import("./jspdf.plugin.autotable-CzTs7md7.js");
		return { default: autoTable };
	}, []);
	const doc = new jsPDF();
	doc.setFillColor(24, 38, 74);
	doc.rect(0, 0, 210, 30, "F");
	doc.setTextColor(255);
	doc.setFontSize(15);
	doc.text(opts.company.name, 14, 13);
	doc.setFontSize(8);
	doc.text(`${opts.company.address}  ·  ${opts.company.phone}  ·  ${opts.company.email}`, 14, 21);
	doc.setFontSize(13);
	doc.text(opts.title.toUpperCase(), 196, 13, { align: "right" });
	doc.setFontSize(9);
	doc.text(opts.number, 196, 21, { align: "right" });
	doc.setTextColor(30);
	doc.setFontSize(9);
	doc.text(opts.partyTitle, 14, 42);
	opts.partyLines.forEach((l, i) => doc.text(l, 14, 48 + i * 5));
	opts.meta.forEach(([k, v], i) => {
		doc.setTextColor(110);
		doc.text(k, 130, 42 + i * 5);
		doc.setTextColor(30);
		doc.text(v, 196, 42 + i * 5, { align: "right" });
	});
	const y = Math.max(48 + opts.partyLines.length * 5, 42 + opts.meta.length * 5) + 6;
	autoTable(doc, {
		startY: y,
		head: [opts.table.head],
		body: opts.table.body,
		styles: { fontSize: 8.5 },
		headStyles: { fillColor: [
			24,
			38,
			74
		] }
	});
	let ty = (doc.lastAutoTable?.finalY ?? y + 20) + 8;
	opts.totals.forEach(([k, v]) => {
		doc.text(k, 130, ty);
		doc.text(v, 196, ty, { align: "right" });
		ty += 6;
	});
	if (opts.footer) {
		doc.setTextColor(120);
		doc.setFontSize(8);
		doc.text(opts.footer, 14, 285);
	}
	doc.save(`${opts.number}.pdf`);
}
//#endregion
//#region src/components/erp/data-table.tsx
var PAGE = 25;
function DataTable({ rows, columns, exportName, filters = [], toolbar, onRowClick, emptyText = "No records found.", rowKey, searchable = true }) {
	const [q, setQ] = (0, import_react.useState)("");
	const [fv, setFv] = (0, import_react.useState)({});
	const [page, setPage] = (0, import_react.useState)(0);
	const filtered = (0, import_react.useMemo)(() => {
		const s = q.trim().toLowerCase();
		return rows.filter((r) => {
			for (const [i, v] of Object.entries(fv)) {
				const f = filters[Number(i)];
				if (f && v !== "__all" && f.value(r) !== v) return false;
			}
			if (!s) return true;
			return columns.some((c) => String(c.value(r) ?? "").toLowerCase().includes(s));
		});
	}, [
		rows,
		q,
		fv,
		filters,
		columns
	]);
	const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
	const cur = Math.min(page, pages - 1);
	const shown = filtered.slice(cur * PAGE, cur * PAGE + PAGE);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-1 flex-wrap items-center gap-2",
					children: [searchable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative w-full sm:w-64",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-2.5 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: q,
							onChange: (e) => {
								setQ(e.target.value);
								setPage(0);
							},
							placeholder: "Search…",
							className: "pl-8",
							"aria-label": "Search records"
						})]
					}), filters.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: fv[i] ?? "__all",
						onValueChange: (v) => {
							setFv((p) => ({
								...p,
								[i]: v
							}));
							setPage(0);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "w-full sm:w-44",
							"aria-label": f.label,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: f.label })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
							value: "__all",
							children: ["All ", f.label.toLowerCase()]
						}), f.options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: o,
							children: o
						}, o))] })]
					}, f.label))]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [toolbar, exportName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), " Export"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
						align: "end",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
								onClick: () => void exportXlsx(exportName, columns, filtered),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "size-4" }), " Excel (.xlsx)"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
								onClick: () => exportCsv(exportName, columns, filtered),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4" }), " CSV"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
								onClick: () => void exportPdf(exportName, columns, filtered, `${filtered.length} records`),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4" }), " PDF"]
							})
						]
					})] })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto rounded-md border bg-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, {
					className: "bg-muted/60 hover:bg-muted/60",
					children: columns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: cn("whitespace-nowrap text-xs font-semibold uppercase tracking-wide", c.align === "right" && "text-right"),
						children: c.header
					}, c.header))
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					colSpan: columns.length,
					className: "py-10 text-center text-muted-foreground",
					children: emptyText
				}) }) : shown.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, {
					className: cn(onRowClick && "cursor-pointer"),
					onClick: onRowClick ? () => onRowClick(r) : void 0,
					children: columns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: cn("whitespace-nowrap", c.align === "right" && "text-right tabular", c.className),
						children: c.cell ? c.cell(r) : c.value(r) ?? "—"
					}, c.header))
				}, rowKey(r))) })] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					filtered.length,
					" record",
					filtered.length === 1 ? "" : "s"
				] }), pages > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							disabled: cur === 0,
							onClick: () => setPage(cur - 1),
							children: "Previous"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Page ",
							cur + 1,
							" of ",
							pages
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							disabled: cur >= pages - 1,
							onClick: () => setPage(cur + 1),
							children: "Next"
						})
					]
				})]
			})
		]
	});
}
//#endregion
export { exportXlsx as a, SelectItem as c, useSyncAfterFormReset as d, useFieldsetDisabled as f, ChevronDown as h, exportPdf as i, SelectTrigger as l, Download as m, exportCsv as n, Select as o, FileText as p, exportDocumentPdf as r, SelectContent as s, DataTable as t, SelectValue as u };
