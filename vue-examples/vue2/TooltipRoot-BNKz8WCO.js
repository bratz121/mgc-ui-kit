import { Ct as e, E as t, Ft as n, J as r, K as i, Kt as a, Qt as o, R as s, bt as c, en as l, gt as u, i as d, jt as f, p, tt as m, v as h, y as g } from "./PopperContent-DU5zgYLn.js";
import { t as _ } from "./useTriggerId-C55vVW6n.js";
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
	setup(t) {
		let i = t;
		function a(e) {
			let { name: t } = e;
			return (i.feature === "fully-hidden" || String(e["aria-hidden"]) === "true") && typeof t == "string" && t ? t : void 0;
		}
		return (i, o) => (c(), r(l(p), {
			as: t.as,
			"as-child": t.asChild,
			"aria-label": a(i.$attrs),
			"aria-hidden": t.feature === "fully-hidden" ? "true" : void 0,
			"data-hidden": t.feature === "fully-hidden" ? "" : void 0,
			tabindex: t.feature === "fully-hidden" ? "-1" : void 0,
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
			default: n(() => [e(i.$slots, "default")]),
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
	setup(t) {
		let { delayDuration: n, skipDelayDuration: r, disableHoverableContent: i, disableClosingTrigger: c, ignoreNonKeyboardFocus: l, disabled: u, content: d } = o(t);
		g();
		let f = a(!0), p = a(!1), { start: m, stop: h } = s(() => {
			f.value = !0;
		}, r, { immediate: !1 });
		return b({
			isOpenDelayed: f,
			delayDuration: n,
			onOpen() {
				h(), f.value = !1;
			},
			onClose() {
				m();
			},
			isPointerInTransitRef: p,
			disableHoverableContent: i,
			disableClosingTrigger: c,
			disabled: u,
			ignoreNonKeyboardFocus: l,
			content: d
		}), (t, n) => e(t.$slots, "default");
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
	setup(o, { emit: p }) {
		let m = o, h = p;
		g();
		let v = y(), b = i(() => m.disableHoverableContent ?? v.disableHoverableContent.value), x = i(() => m.disableClosingTrigger ?? v.disableClosingTrigger.value), C = i(() => m.disabled ?? v.disabled.value), T = i(() => m.delayDuration ?? v.delayDuration.value), E = i(() => m.ignoreNonKeyboardFocus ?? v.ignoreNonKeyboardFocus.value), D = t(m, "open", h, {
			defaultValue: m.defaultOpen,
			passive: m.open === void 0
		});
		f(D, (e) => {
			v.onClose && (e ? (v.onOpen(), document.dispatchEvent(new CustomEvent(S))) : v.onClose());
		});
		let O = a(!1), k = a(), A = i(() => D.value ? O.value ? "delayed-open" : "instant-open" : "closed"), { start: j, stop: M } = s(() => {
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
		return u(M), w(_({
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
		}, ["contentId"])), (t, i) => (c(), r(l(d), { scope: "tooltip" }, {
			default: n(() => [e(t.$slots, "default", { open: l(D) })]),
			_: 3
		}));
	}
});
export { y as a, x as i, C as n, v as o, S as r, T as t };
