import { J as e, Jt as t, Lt as n, Pt as r, a as i, b as a, d as o, dt as s, et as c, ft as l, j as u, nn as d, nt as f, r as p, vt as m, wt as h, xt as g, yt as _ } from "./PopperRoot-B1MCp0uD.js";
import { t as v } from "./useForwardProps-cf3ZP22z.js";
import { t as y } from "./useGraceArea-1KtVmSc5.js";
import { i as b, n as x } from "./utils-mfXsJ46-.js";
import { s as S } from "./runtime-dom.esm-bundler-Dfm4xEXO.js";
// packages/ui-vue/node_modules/reka-ui/dist/HoverCard/HoverCardContentImpl.js
var C = /* @__PURE__ */ f({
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
	setup(f, { emit: C }) {
		let w = f, T = C, E = v(w), { forwardRef: D, currentElement: O } = o(), k = b(), { isPointerInTransit: A, onPointerExit: j } = y(k.triggerElement, O);
		u(k.isPointerInTransitRef, A, { direction: "rtl" }), j(() => {
			k.onClose();
		});
		let M = t(!1), N;
		r((e) => {
			if (M.value) {
				let t = document.body;
				N = t.style.userSelect || t.style.webkitUserSelect, t.style.userSelect = "none", t.style.webkitUserSelect = "none", e(() => {
					t.style.userSelect = N, t.style.webkitUserSelect = N;
				});
			}
		});
		function P() {
			M.value = !1, k.isPointerDownOnContentRef.value = !1, l(() => {
				document.getSelection()?.toString() !== "" && (k.hasSelectionRef.value = !0);
			});
		}
		return m(() => {
			O.value && (document.addEventListener("pointerup", P), x(O.value).forEach((e) => e.setAttribute("tabindex", "-1"))), a(window, "scroll", (e) => {
				e.target?.contains(k.triggerElement.value) && k.onDismiss();
			}, { capture: !0 });
		}), _(() => {
			document.removeEventListener("pointerup", P), k.hasSelectionRef.value = !1, k.isPointerDownOnContentRef.value = !1;
		}), (t, r) => (g(), e(d(i), {
			"as-child": "",
			"disable-outside-pointer-events": !1,
			onEscapeKeyDown: r[1] ||= (e) => T("escapeKeyDown", e),
			onPointerDownOutside: r[2] ||= (e) => T("pointerDownOutside", e),
			onFocusOutside: r[3] ||= S((e) => T("focusOutside", e), ["prevent"]),
			onInteractOutside: r[4] ||= (e) => T("interactOutside", e),
			onDismiss: d(k).onDismiss
		}, {
			default: n(() => [c(d(p), s({
				...d(E),
				...t.$attrs
			}, {
				ref: d(D),
				scope: "hover-card",
				"data-state": d(k).open.value ? "open" : "closed",
				style: {
					userSelect: M.value ? "text" : void 0,
					WebkitUserSelect: M.value ? "text" : void 0,
					"--reka-hover-card-content-transform-origin": "var(--reka-popper-transform-origin)",
					"--reka-hover-card-content-available-width": "var(--reka-popper-available-width)",
					"--reka-hover-card-content-available-height": "var(--reka-popper-available-height)",
					"--reka-hover-card-trigger-width": "var(--reka-popper-anchor-width)",
					"--reka-hover-card-trigger-height": "var(--reka-popper-anchor-height)"
				},
				onPointerdown: r[0] ||= (e) => {
					e.currentTarget.contains(e.target) && (M.value = !0), d(k).hasSelectionRef.value = !1, d(k).isPointerDownOnContentRef.value = !0;
				}
			}), {
				default: n(() => [h(t.$slots, "default")]),
				_: 3
			}, 16, ["data-state", "style"])]),
			_: 3
		}, 8, ["onDismiss"]));
	}
});
export { C as default };
