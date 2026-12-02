import { C as e, F as t, J as n, Jt as r, K as i, Lt as a, Nt as o, _t as s, c, d as l, en as u, nn as d, nt as f, t as p, wt as m, xt as h, z as g } from "./PopperRoot-B1MCp0uD.js";
import { t as _ } from "./useTriggerId-CZG6cUsT.js";
// packages/ui-vue/node_modules/reka-ui/dist/VisuallyHidden/VisuallyHidden.js
var v = /* @__PURE__ */ f({
	__name: "VisuallyHidden",
	props: {
		feature: {
			type: String,
			required: !1,
			default: "focusable"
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
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let t = e;
		function r(e) {
			let { name: n } = e;
			return (t.feature === "fully-hidden" || String(e["aria-hidden"]) === "true") && typeof n == "string" && n ? n : void 0;
		}
		return (t, i) => (h(), n(d(c), {
			as: e.as,
			"as-child": e.asChild,
			"aria-label": r(t.$attrs),
			"aria-hidden": e.feature === "fully-hidden" ? "true" : void 0,
			"data-hidden": e.feature === "fully-hidden" ? "" : void 0,
			tabindex: e.feature === "fully-hidden" ? "-1" : void 0,
			style: {
				position: "absolute",
				border: 0,
				width: "1px",
				height: "1px",
				padding: 0,
				margin: "-1px",
				overflow: "hidden",
				clip: "rect(0, 0, 0, 0)",
				clipPath: "inset(50%)",
				whiteSpace: "nowrap",
				wordWrap: "normal",
				top: "-1px",
				left: "-1px"
			}
		}, {
			default: a(() => [m(t.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"aria-label",
			"aria-hidden",
			"data-hidden",
			"tabindex"
		]));
	}
}), [y, b] = /*#__PURE__*/ g("TooltipProvider"), x = /* @__PURE__ */ f({
	inheritAttrs: !1,
	__name: "TooltipProvider",
	props: {
		delayDuration: {
			type: Number,
			required: !1,
			default: 700
		},
		skipDelayDuration: {
			type: Number,
			required: !1,
			default: 300
		},
		disableHoverableContent: {
			type: Boolean,
			required: !1,
			default: !1
		},
		disableClosingTrigger: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		ignoreNonKeyboardFocus: {
			type: Boolean,
			required: !1,
			default: !1
		},
		content: {
			type: Object,
			required: !1
		}
	},
	setup(e) {
		let { delayDuration: n, skipDelayDuration: i, disableHoverableContent: a, disableClosingTrigger: o, ignoreNonKeyboardFocus: s, disabled: c, content: d } = u(e);
		l();
		let f = r(!0), p = r(!1), { start: h, stop: g } = t(() => {
			f.value = !0;
		}, i, { immediate: !1 });
		return b({
			isOpenDelayed: f,
			delayDuration: n,
			onOpen() {
				g(), f.value = !1;
			},
			onClose() {
				h();
			},
			isPointerInTransitRef: p,
			disableHoverableContent: a,
			disableClosingTrigger: o,
			disabled: c,
			ignoreNonKeyboardFocus: s,
			content: d
		}), (e, t) => m(e.$slots, "default");
	}
}), S = "tooltip.open", [C, w] = /*#__PURE__*/ g("TooltipRoot"), T = /* @__PURE__ */ f({
	__name: "TooltipRoot",
	props: {
		defaultOpen: {
			type: Boolean,
			required: !1,
			default: !1
		},
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		delayDuration: {
			type: Number,
			required: !1,
			default: void 0
		},
		disableHoverableContent: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		disableClosingTrigger: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		ignoreNonKeyboardFocus: {
			type: Boolean,
			required: !1,
			default: void 0
		}
	},
	emits: ["update:open"],
	setup(c, { emit: u }) {
		let f = c, g = u;
		l();
		let v = y(), b = i(() => f.disableHoverableContent ?? v.disableHoverableContent.value), x = i(() => f.disableClosingTrigger ?? v.disableClosingTrigger.value), C = i(() => f.disabled ?? v.disabled.value), T = i(() => f.delayDuration ?? v.delayDuration.value), E = i(() => f.ignoreNonKeyboardFocus ?? v.ignoreNonKeyboardFocus.value), D = e(f, "open", g, {
			defaultValue: f.defaultOpen,
			passive: f.open === void 0
		});
		o(D, (e) => {
			v.onClose && (e ? (v.onOpen(), document.dispatchEvent(new CustomEvent(S))) : v.onClose());
		});
		let O = r(!1), k = r(), A = i(() => D.value ? O.value ? "delayed-open" : "instant-open" : "closed"), { start: j, stop: M } = t(() => {
			O.value = !0, D.value = !0;
		}, T, { immediate: !1 });
		function N() {
			M(), O.value = !1, D.value = !0;
		}
		function P() {
			M(), D.value = !1;
		}
		function F() {
			j();
		}
		return s(M), w(_({
			contentId: "",
			open: D,
			stateAttribute: A,
			trigger: k,
			onTriggerChange(e) {
				k.value = e;
			},
			onTriggerEnter() {
				v.isOpenDelayed.value ? F() : N();
			},
			onTriggerLeave() {
				b.value ? P() : M();
			},
			onOpen: N,
			onClose: P,
			disableHoverableContent: b,
			disableClosingTrigger: x,
			disabled: C,
			ignoreNonKeyboardFocus: E
		}, ["contentId"])), (e, t) => (h(), n(d(p), { scope: "tooltip" }, {
			default: a(() => [m(e.$slots, "default", { open: d(D) })]),
			_: 3
		}));
	}
});
export { y as a, x as i, C as n, v as o, S as r, T as t };
