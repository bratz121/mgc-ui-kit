import { $ as e, Ct as t, Ft as n, J as r, Kt as i, Mt as a, _t as o, a as s, b as c, bt as l, d as u, dt as d, en as f, j as p, r as m, tt as h, ut as g, vt as _ } from "./PopperRoot-DIwaw-Cj.js";
import { t as v } from "./useForwardProps-CO7OjR_w.js";
import { t as y } from "./useGraceArea-B82q4hnr.js";
import { i as b, n as x } from "./utils-D5pdWIQT.js";
import { o as S } from "./runtime-dom.esm-bundler-Dhdt28Gn.js";
// packages/ui-vue/node_modules/reka-ui/dist/HoverCard/HoverCardContentImpl.js
var C = /* @__PURE__ */ h({
	__name: "HoverCardContentImpl",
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
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside"
	],
	setup(h, { emit: C }) {
		let w = h, T = C, E = v(w), { forwardRef: D, currentElement: O } = u(), k = b(), { isPointerInTransit: A, onPointerExit: j } = y(k.triggerElement, O);
		p(k.isPointerInTransitRef, A, { direction: "rtl" }), j(() => {
			k.onClose();
		});
		let M = i(!1), N;
		a((e) => {
			if (M.value) {
				let t = document.body;
				N = t.style.userSelect || t.style.webkitUserSelect, t.style.userSelect = "none", t.style.webkitUserSelect = "none", e(() => {
					t.style.userSelect = N, t.style.webkitUserSelect = N;
				});
			}
		});
		function P() {
			M.value = !1, k.isPointerDownOnContentRef.value = !1, d(() => {
				document.getSelection()?.toString() !== "" && (k.hasSelectionRef.value = !0);
			});
		}
		return o(() => {
			O.value && (document.addEventListener("pointerup", P), x(O.value).forEach((e) => e.setAttribute("tabindex", "-1"))), c(window, "scroll", (e) => {
				e.target?.contains(k.triggerElement.value) && k.onDismiss();
			}, { capture: !0 });
		}), _(() => {
			document.removeEventListener("pointerup", P), k.hasSelectionRef.value = !1, k.isPointerDownOnContentRef.value = !1;
		}), (i, a) => (l(), r(f(s), {
			"as-child": "",
			"disable-outside-pointer-events": !1,
			onEscapeKeyDown: a[1] ||= (e) => T("escapeKeyDown", e),
			onPointerDownOutside: a[2] ||= (e) => T("pointerDownOutside", e),
			onFocusOutside: a[3] ||= S((e) => T("focusOutside", e), ["prevent"]),
			onInteractOutside: a[4] ||= (e) => T("interactOutside", e),
			onDismiss: f(k).onDismiss
		}, {
			default: n(() => [e(f(m), g({
				...f(E),
				...i.$attrs
			}, {
				ref: f(D),
				scope: "hover-card",
				"data-state": f(k).open.value ? "open" : "closed",
				style: {
					userSelect: M.value ? "text" : void 0,
					WebkitUserSelect: M.value ? "text" : void 0,
					"--reka-hover-card-content-transform-origin": "var(--reka-popper-transform-origin)",
					"--reka-hover-card-content-available-width": "var(--reka-popper-available-width)",
					"--reka-hover-card-content-available-height": "var(--reka-popper-available-height)",
					"--reka-hover-card-trigger-width": "var(--reka-popper-anchor-width)",
					"--reka-hover-card-trigger-height": "var(--reka-popper-anchor-height)"
				},
				onPointerdown: a[0] ||= (e) => {
					e.currentTarget.contains(e.target) && (M.value = !0), f(k).hasSelectionRef.value = !1, f(k).isPointerDownOnContentRef.value = !0;
				}
			}), {
				default: n(() => [t(i.$slots, "default")]),
				_: 3
			}, 16, ["data-state", "style"])]),
			_: 3
		}, 8, ["onDismiss"]));
	}
});
export { C as default };
