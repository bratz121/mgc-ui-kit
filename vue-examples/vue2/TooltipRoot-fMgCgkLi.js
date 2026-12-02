import { $t as e, Ct as t, E as n, It as r, J as i, K as a, Mt as o, R as s, bt as c, gt as l, i as u, p as d, qt as f, tn as p, tt as m, v as h, y as g } from "./PopperContent-C2PoOZ0T.js";
import { t as _ } from "./useTriggerId-DcXxVvk6.js";
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/VisuallyHidden/VisuallyHidden.js
var v = /* @__PURE__ */ m({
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
		return (n, o) => (c(), i(p(d), {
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
}), [y, b] = /*#__PURE__*/ h("TooltipProvider"), x = /* @__PURE__ */ m({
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
	setup(n) {
		let { delayDuration: r, skipDelayDuration: i, disableHoverableContent: a, disableClosingTrigger: o, ignoreNonKeyboardFocus: c, disabled: l, content: u } = e(n);
		g();
		let d = f(!0), p = f(!1), { start: m, stop: h } = s(() => {
			d.value = !0;
		}, i, { immediate: !1 });
		return b({
			isOpenDelayed: d,
			delayDuration: r,
			onOpen() {
				h(), d.value = !1;
			},
			onClose() {
				m();
			},
			isPointerInTransitRef: p,
			disableHoverableContent: a,
			disableClosingTrigger: o,
			disabled: l,
			ignoreNonKeyboardFocus: c,
			content: u
		}), (e, n) => t(e.$slots, "default");
	}
}), S = "tooltip.open", [C, w] = /*#__PURE__*/ h("TooltipRoot"), T = /* @__PURE__ */ m({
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
	setup(e, { emit: d }) {
		let m = e, h = d;
		g();
		let v = y(), b = a(() => m.disableHoverableContent ?? v.disableHoverableContent.value), x = a(() => m.disableClosingTrigger ?? v.disableClosingTrigger.value), C = a(() => m.disabled ?? v.disabled.value), T = a(() => m.delayDuration ?? v.delayDuration.value), E = a(() => m.ignoreNonKeyboardFocus ?? v.ignoreNonKeyboardFocus.value), D = n(m, "open", h, {
			defaultValue: m.defaultOpen,
			passive: m.open === void 0
		});
		o(D, (e) => {
			v.onClose && (e ? (v.onOpen(), document.dispatchEvent(new CustomEvent(S))) : v.onClose());
		});
		let O = f(!1), k = f(), A = a(() => D.value ? O.value ? "delayed-open" : "instant-open" : "closed"), { start: j, stop: M } = s(() => {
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
		return l(M), w(_({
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
		}, ["contentId"])), (e, n) => (c(), i(p(u), { scope: "tooltip" }, {
			default: r(() => [t(e.$slots, "default", { open: p(D) })]),
			_: 3
		}));
	}
});
export { y as a, x as i, C as n, v as o, S as r, T as t };
