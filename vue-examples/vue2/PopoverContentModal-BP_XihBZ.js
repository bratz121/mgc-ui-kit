import { n as e, t } from "./useHideOthers-_FrKPWRe.js";
import { Ct as n, Ft as r, J as i, K as a, Kt as o, bt as s, en as c, jt as l, tt as u, ut as d, y as f } from "./PopperContent-DU5zgYLn.js";
import { i as p, l as m, n as h } from "./PopoverRoot-CjZP2YZs.js";
import { t as g } from "./PopoverContentImpl-BNDJir5r.js";
import { s as _ } from "./runtime-dom.esm-bundler-XxDUShY9.js";
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/Popover/PopoverContentModal.js
var v = /* @__PURE__ */ u({
	__name: "PopoverContentModal",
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
	setup(u, { emit: v }) {
		let y = u, b = v, x = h(), S = o(!1), C = e(y.present);
		l(() => y.present, (e) => {
			C.value = e;
		});
		let w = p(y, b), { forwardRef: T, currentElement: E } = f();
		return t(a(() => x.open.value && y.present ? E.value : void 0)), l(() => y.present, (e, t) => {
			!e && t && (!S.value && !m(E.value ?? null) && x.triggerElement.value?.focus(), S.value = !1);
		}), (e, t) => (s(), i(g, d(c(w), {
			ref: c(T),
			"trap-focus": c(x).open.value,
			"disable-outside-pointer-events": "",
			onCloseAutoFocus: t[0] ||= (e) => {
				e.defaultPrevented || (e.preventDefault(), !S.value && !c(m)(e.target) && c(x).triggerElement.value?.focus());
			},
			onPointerDownOutside: t[1] ||= (e) => {
				let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0, r = t.button === 2 || n;
				S.value = r;
			},
			onFocusOutside: t[2] ||= _(() => {}, ["prevent"])
		}), {
			default: r(() => [n(e.$slots, "default")]),
			_: 3
		}, 16, ["trap-focus"]));
	}
});
export { v as default };
