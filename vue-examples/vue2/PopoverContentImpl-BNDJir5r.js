import { a as e, n as t, r as n } from "./PopoverRoot-CjZP2YZs.js";
import { $ as r, Ct as i, Ft as a, J as o, M as s, bt as c, en as l, n as u, o as d, tt as f, ut as p, y as m } from "./PopperContent-DU5zgYLn.js";
import { t as h } from "./useForwardProps-BZfjlfom.js";
import { i as g, r as _ } from "./useTriggerId-C55vVW6n.js";
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/Popover/PopoverContentImpl.js
var v = /* @__PURE__ */ f({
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
	setup(f, { emit: v }) {
		let y = f, b = v, x = h(s(y, "trapFocus", "disableOutsidePointerEvents", "present")), { forwardRef: S, currentElement: C } = m(), w = t();
		return _(w, C), g(w, C), n(() => y.present), (t, n) => (c(), o(l(e), {
			"as-child": "",
			loop: "",
			trapped: f.trapFocus,
			present: f.present,
			onMountAutoFocus: n[5] ||= (e) => b("openAutoFocus", e),
			onUnmountAutoFocus: n[6] ||= (e) => b("closeAutoFocus", e)
		}, {
			default: a(() => [r(l(d), {
				"as-child": "",
				present: l(w).open.value && f.present,
				"disable-outside-pointer-events": f.disableOutsidePointerEvents,
				onPointerDownOutside: n[0] ||= (e) => b("pointerDownOutside", e),
				onInteractOutside: n[1] ||= (e) => b("interactOutside", e),
				onEscapeKeyDown: n[2] ||= (e) => b("escapeKeyDown", e),
				onFocusOutside: n[3] ||= (e) => b("focusOutside", e),
				onDismiss: n[4] ||= (e) => l(w).onOpenChange(!1)
			}, {
				default: a(() => [r(l(u), p(l(x), {
					id: l(w).contentId,
					ref: l(S),
					scope: "popover",
					present: f.present,
					"data-state": l(w).open.value ? "open" : "closed",
					"aria-labelledby": l(w).triggerId,
					style: {
						"--reka-popover-content-transform-origin": "var(--reka-popper-transform-origin)",
						"--reka-popover-content-available-width": "var(--reka-popper-available-width)",
						"--reka-popover-content-available-height": "var(--reka-popper-available-height)",
						"--reka-popover-trigger-width": "var(--reka-popper-anchor-width)",
						"--reka-popover-trigger-height": "var(--reka-popper-anchor-height)"
					},
					role: "dialog"
				}), {
					default: a(() => [i(t.$slots, "default")]),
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
