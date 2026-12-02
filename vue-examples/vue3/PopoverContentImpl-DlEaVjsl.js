import { m as e, n as t, r as n } from "./PopoverRoot-Sox2vekT.js";
import { J as r, Lt as i, a, d as o, dt as s, et as c, k as l, nn as u, nt as d, r as f, wt as p, xt as m } from "./PopperRoot-B1MCp0uD.js";
import { t as h } from "./useForwardProps-cf3ZP22z.js";
import { i as g, r as _ } from "./useTriggerId-CZG6cUsT.js";
// packages/ui-vue/node_modules/reka-ui/dist/Popover/PopoverContentImpl.js
var v = /* @__PURE__ */ d({
	__name: "PopoverContentImpl",
	props: {
		trapFocus: {
			type: Boolean,
			required: !1
		},
		present: {
			type: Boolean,
			required: !1,
			default: !0
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		fallbackAxisSideDirection: {
			type: String,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: [
				String,
				Object,
				Function
			],
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(d, { emit: v }) {
		let y = d, b = v, x = h(l(y, "trapFocus", "disableOutsidePointerEvents", "present")), { forwardRef: S, currentElement: C } = o(), w = t();
		return _(w, C), g(w, C), e(() => y.present), (e, t) => (m(), r(u(n), {
			"as-child": "",
			loop: "",
			trapped: d.trapFocus,
			present: d.present,
			onMountAutoFocus: t[5] ||= (e) => b("openAutoFocus", e),
			onUnmountAutoFocus: t[6] ||= (e) => b("closeAutoFocus", e)
		}, {
			default: i(() => [c(u(a), {
				"as-child": "",
				present: u(w).open.value && d.present,
				"disable-outside-pointer-events": d.disableOutsidePointerEvents,
				onPointerDownOutside: t[0] ||= (e) => b("pointerDownOutside", e),
				onInteractOutside: t[1] ||= (e) => b("interactOutside", e),
				onEscapeKeyDown: t[2] ||= (e) => b("escapeKeyDown", e),
				onFocusOutside: t[3] ||= (e) => b("focusOutside", e),
				onDismiss: t[4] ||= (e) => u(w).onOpenChange(!1)
			}, {
				default: i(() => [c(u(f), s(u(x), {
					id: u(w).contentId,
					ref: u(S),
					scope: "popover",
					present: d.present,
					"data-state": u(w).open.value ? "open" : "closed",
					"aria-labelledby": u(w).triggerId,
					style: {
						"--reka-popover-content-transform-origin": "var(--reka-popper-transform-origin)",
						"--reka-popover-content-available-width": "var(--reka-popper-available-width)",
						"--reka-popover-content-available-height": "var(--reka-popper-available-height)",
						"--reka-popover-trigger-width": "var(--reka-popper-anchor-width)",
						"--reka-popover-trigger-height": "var(--reka-popper-anchor-height)"
					},
					role: "dialog"
				}), {
					default: i(() => [p(e.$slots, "default")]),
					_: 3
				}, 16, [
					"id",
					"present",
					"data-state",
					"aria-labelledby"
				])]),
				_: 3
			}, 8, ["present", "disable-outside-pointer-events"])]),
			_: 3
		}, 8, ["trapped", "present"]));
	}
});
export { v as t };
