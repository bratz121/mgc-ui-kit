import { $ as e, Cn as t, J as n, Jt as r, K as i, Lt as a, a as o, b as s, d as c, dt as l, et as u, f as d, nn as f, nt as p, r as m, vt as h, wt as g, xt as _ } from "./PopperRoot-B1MCp0uD.js";
import { i as v, n as y } from "./useTriggerId-CZG6cUsT.js";
import { a as b, n as x, o as S, r as C } from "./TooltipRoot-DuQg25Mj.js";
import { s as w } from "./runtime-dom.esm-bundler-Dfm4xEXO.js";
// packages/ui-vue/node_modules/defu/dist/defu.mjs
function T(e) {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && t !== Object.prototype && Object.getPrototypeOf(t) !== null || Symbol.iterator in e ? !1 : Symbol.toStringTag in e ? Object.prototype.toString.call(e) === "[object Module]" : !0;
}
function E(e, t, n = ".", r) {
	if (!T(t)) return E(e, {}, n, r);
	let i = { ...t };
	for (let t of Object.keys(e)) {
		if (t === "__proto__" || t === "constructor") continue;
		let a = e[t];
		a != null && (r && r(i, t, a, n) || (i[t] = Array.isArray(a) && Array.isArray(i[t]) ? [...a, ...i[t]] : T(a) && T(i[t]) ? E(a, i[t], (n ? `${n}.` : "") + t.toString(), r) : a));
	}
	return i;
}
function D(e) {
	return (...t) => t.reduce((t, n) => E(t, n, "", e), {});
}
var O = D(), k = /* @__PURE__ */ p({
	__name: "TooltipContentImpl",
	props: {
		ariaLabel: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		as: {
			type: [
				String,
				Object,
				Function
			],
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
		avoidCollisions: {
			type: Boolean,
			required: !1,
			default: void 0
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
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		}
	},
	emits: ["escapeKeyDown", "pointerDownOutside"],
	setup(p, { emit: T }) {
		let E = p, D = T, k = x(), A = b(), { forwardRef: j, currentElement: M } = c(), N = i(() => E.ariaLabel || M.value?.textContent), P = r(), F = i(() => d(P.value));
		y(k, F), v(k, F);
		let I = i(() => {
			let { ariaLabel: e, ...t } = E;
			return O(t, A.content.value ?? {}, {
				side: "top",
				sideOffset: 0,
				align: "center",
				avoidCollisions: !0,
				collisionBoundary: [],
				collisionPadding: 0,
				arrowPadding: 0,
				sticky: "partial",
				hideWhenDetached: !1
			});
		});
		return h(() => {
			s(window, "scroll", (e) => {
				e.target?.contains(k.trigger.value) && k.onClose();
			}, { capture: !0 }), s(document, C, k.onClose);
		}), (r, i) => (_(), n(f(o), {
			"as-child": "",
			"disable-outside-pointer-events": !1,
			onEscapeKeyDown: i[0] ||= (e) => D("escapeKeyDown", e),
			onPointerDownOutside: i[1] ||= (e) => {
				f(k).disableClosingTrigger.value && f(k).trigger.value?.contains(e.target) && e.preventDefault(), D("pointerDownOutside", e);
			},
			onFocusOutside: i[2] ||= w(() => {}, ["prevent"]),
			onDismiss: i[3] ||= (e) => f(k).onClose()
		}, {
			default: a(() => [u(f(m), l({
				ref: f(j),
				scope: "tooltip",
				"data-state": f(k).stateAttribute.value
			}, {
				...r.$attrs,
				...I.value
			}, { style: {
				"--reka-tooltip-content-transform-origin": "var(--reka-popper-transform-origin)",
				"--reka-tooltip-content-available-width": "var(--reka-popper-available-width)",
				"--reka-tooltip-content-available-height": "var(--reka-popper-available-height)",
				"--reka-tooltip-trigger-width": "var(--reka-popper-anchor-width)",
				"--reka-tooltip-trigger-height": "var(--reka-popper-anchor-height)"
			} }), {
				default: a(() => [g(r.$slots, "default"), u(f(S), {
					id: f(k).contentId,
					ref_key: "description",
					ref: P,
					role: "tooltip"
				}, {
					default: a(() => [e(t(N.value), 1)]),
					_: 1
				}, 8, ["id"])]),
				_: 3
			}, 16, ["data-state"])]),
			_: 3
		}));
	}
});
export { k as t };
