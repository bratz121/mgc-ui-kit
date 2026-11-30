import { C as e, Ct as t, F as n, Ft as r, J as i, K as a, Kt as o, Qt as s, bt as c, c as l, d as u, en as d, gt as f, jt as p, t as m, tt as h, z as g } from "./PopperRoot-DIwaw-Cj.js";
import { t as _ } from "./useTriggerId-6iNpLHMz.js";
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
		let n = e;
		function a(e) {
			let { name: t } = e;
			return (n.feature === "fully-hidden" || String(e["aria-hidden"]) === "true") && typeof t == "string" && t ? t : void 0;
		}
		return (n, o) => (c(), i(d(l), {
			as: e.as,
			"as-child": e.asChild,
			"aria-label": a(n.$attrs),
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
			default: r(() => [t(n.$slots, "default")]),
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
	setup(e) {
		let { delayDuration: r, skipDelayDuration: i, disableHoverableContent: a, disableClosingTrigger: c, ignoreNonKeyboardFocus: l, disabled: d, content: f } = s(e);
		u();
		let p = o(!0), m = o(!1), { start: h, stop: g } = n(() => {
			p.value = !0;
		}, i, { immediate: !1 });
		return b({
			isOpenDelayed: p,
			delayDuration: r,
			onOpen() {
				g(), p.value = !1;
			},
			onClose() {
				h();
			},
			isPointerInTransitRef: m,
			disableHoverableContent: a,
			disableClosingTrigger: c,
			disabled: d,
			ignoreNonKeyboardFocus: l,
			content: f
		}), (e, n) => t(e.$slots, "default");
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
	setup(s, { emit: l }) {
		let h = s, g = l;
		u();
		let v = y(), b = a(() => h.disableHoverableContent ?? v.disableHoverableContent.value), x = a(() => h.disableClosingTrigger ?? v.disableClosingTrigger.value), C = a(() => h.disabled ?? v.disabled.value), T = a(() => h.delayDuration ?? v.delayDuration.value), E = a(() => h.ignoreNonKeyboardFocus ?? v.ignoreNonKeyboardFocus.value), D = e(h, "open", g, {
			defaultValue: h.defaultOpen,
			passive: h.open === void 0
		});
		p(D, (e) => {
			v.onClose && (e ? (v.onOpen(), document.dispatchEvent(new CustomEvent(S))) : v.onClose());
		});
		let O = o(!1), k = o(), A = a(() => D.value ? O.value ? "delayed-open" : "instant-open" : "closed"), { start: j, stop: M } = n(() => {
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
		return f(M), w(_({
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
		}, ["contentId"])), (e, n) => (c(), i(d(m), { scope: "tooltip" }, {
			default: r(() => [t(e.$slots, "default", { open: d(D) })]),
			_: 3
		}));
	}
});
export { y as a, x as i, C as n, v as o, S as r, T as t };
