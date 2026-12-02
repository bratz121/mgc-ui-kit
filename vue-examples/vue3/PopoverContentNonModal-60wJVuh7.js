import { Ct as e, It as t, J as n, Mt as r, bt as i, d as a, qt as o, tn as s, tt as c, ut as l } from "./PopperRoot-C2lkHtXO.js";
import { n as u, p as d, s as f } from "./PopoverRoot-BLn5Jdp0.js";
import { t as p } from "./PopoverContentImpl-C5OTL6DF.js";
// packages/ui-vue/node_modules/reka-ui/dist/Popover/PopoverContentNonModal.js
var m = /* @__PURE__ */ c({
	__name: "PopoverContentNonModal",
	props: {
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
		},
		present: {
			type: Boolean,
			required: !1,
			default: !0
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
	setup(c, { emit: m }) {
		let h = c, g = m, _ = u(), v = o(!1), y = o(!1), b = d(h, g), { forwardRef: x, currentElement: S } = a();
		return r(() => h.present, (e, t) => {
			!e && t && (!v.value && !f(S.value ?? null) && _.triggerElement.value?.focus(), v.value = !1, y.value = !1);
		}), (r, a) => (i(), n(p, l(s(b), {
			ref: s(x),
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			onCloseAutoFocus: a[0] ||= (e) => {
				e.defaultPrevented || (!v.value && !s(f)(e.target) && s(_).triggerElement.value?.focus(), e.preventDefault()), v.value = !1, y.value = !1;
			},
			onInteractOutside: a[1] ||= async (e) => {
				e.defaultPrevented || (v.value = !0, e.detail.originalEvent.type === "pointerdown" && (y.value = !0));
				let t = e.target;
				s(_).triggerElement.value?.contains(t) && e.preventDefault(), e.detail.originalEvent.type === "focusin" && y.value && e.preventDefault();
			}
		}), {
			default: t(() => [e(r.$slots, "default")]),
			_: 3
		}, 16));
	}
});
export { m as default };
