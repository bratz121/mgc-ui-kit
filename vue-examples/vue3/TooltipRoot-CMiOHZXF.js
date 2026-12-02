import { $t as e, C as t, Ct as n, F as r, It as i, J as a, K as o, Mt as s, bt as c, c as l, d as u, gt as d, qt as f, t as p, tn as m, tt as h, z as g } from "./PopperRoot-C2lkHtXO.js";
import { t as _ } from "./useTriggerId-SwQt30M7.js";
// packages/ui-vue/node_modules/reka-ui/dist/VisuallyHidden/VisuallyHidden.js
var v = /* @__PURE__ */ h({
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
		return (t, o) => (c(), a(m(l), {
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
			default: i(() => [n(t.$slots, "default")]),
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
}), [y, b] = /*#__PURE__*/ g("TooltipProvider"), x = /* @__PURE__ */ h({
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
	setup(t) {
		let { delayDuration: i, skipDelayDuration: a, disableHoverableContent: o, disableClosingTrigger: s, ignoreNonKeyboardFocus: c, disabled: l, content: d } = e(t);
		u();
		let p = f(!0), m = f(!1), { start: h, stop: g } = r(() => {
			p.value = !0;
		}, a, { immediate: !1 });
		return b({
			isOpenDelayed: p,
			delayDuration: i,
			onOpen() {
				g(), p.value = !1;
			},
			onClose() {
				h();
			},
			isPointerInTransitRef: m,
			disableHoverableContent: o,
			disableClosingTrigger: s,
			disabled: l,
			ignoreNonKeyboardFocus: c,
			content: d
		}), (e, t) => n(e.$slots, "default");
	}
}), S = "tooltip.open", [C, w] = /*#__PURE__*/ g("TooltipRoot"), T = /* @__PURE__ */ h({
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
	setup(e, { emit: l }) {
		let h = e, g = l;
		u();
		let v = y(), b = o(() => h.disableHoverableContent ?? v.disableHoverableContent.value), x = o(() => h.disableClosingTrigger ?? v.disableClosingTrigger.value), C = o(() => h.disabled ?? v.disabled.value), T = o(() => h.delayDuration ?? v.delayDuration.value), E = o(() => h.ignoreNonKeyboardFocus ?? v.ignoreNonKeyboardFocus.value), D = t(h, "open", g, {
			defaultValue: h.defaultOpen,
			passive: h.open === void 0
		});
		s(D, (e) => {
			v.onClose && (e ? (v.onOpen(), document.dispatchEvent(new CustomEvent(S))) : v.onClose());
		});
		let O = f(!1), k = f(), A = o(() => D.value ? O.value ? "delayed-open" : "instant-open" : "closed"), { start: j, stop: M } = r(() => {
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
		return d(M), w(_({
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
		}, ["contentId"])), (e, t) => (c(), a(m(p), { scope: "tooltip" }, {
			default: i(() => [n(e.$slots, "default", { open: m(D) })]),
			_: 3
		}));
	}
});
export { y as a, x as i, C as n, v as o, S as r, T as t };
