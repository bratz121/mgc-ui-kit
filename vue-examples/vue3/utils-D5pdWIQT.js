import { C as e, Ct as t, Ft as n, J as r, Kt as i, Qt as a, bt as o, d as s, en as c, gt as l, mt as u, t as d, tt as f, z as p } from "./PopperRoot-DIwaw-Cj.js";
// packages/ui-vue/node_modules/reka-ui/dist/HoverCard/HoverCardRoot.js
var [m, h] = /*#__PURE__*/ p("HoverCardRoot"), g = /* @__PURE__ */ f({
	__name: "HoverCardRoot",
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
		openDelay: {
			type: Number,
			required: !1,
			default: 700
		},
		closeDelay: {
			type: Number,
			required: !1,
			default: 300
		},
		enableTouch: {
			type: Boolean,
			required: !1,
			default: !1
		}
	},
	emits: ["update:open"],
	setup(f, { emit: p }) {
		let m = f, g = p, { openDelay: _, closeDelay: v, enableTouch: y } = a(m);
		s();
		let b = e(m, "open", g, {
			defaultValue: m.defaultOpen,
			passive: m.open === void 0
		}), x = i(0), S = i(0), C = i(!1), w = i(!1), T = i(!1), E = i(), D = /* @__PURE__ */ new Set(), O = {};
		function k() {
			clearTimeout(x.value), x.value = 0, D.clear();
		}
		function A(e = O) {
			clearTimeout(S.value), D.add(e), x.value ||= window.setTimeout(() => {
				x.value = 0, D.clear(), b.value = !0;
			}, _.value);
		}
		function j(e) {
			D.delete(e), D.size || k();
		}
		function M() {
			k(), !C.value && !w.value && (clearTimeout(S.value), S.value = window.setTimeout(() => b.value = !1, v.value));
		}
		u(() => {
			k(), clearTimeout(S.value);
		});
		function N() {
			k(), b.value &&= !1;
		}
		return l(k), h({
			open: b,
			onOpenChange(e) {
				b.value = e;
			},
			onOpen: A,
			onCancelOpen: j,
			onClose: M,
			onDismiss: N,
			hasSelectionRef: C,
			isPointerDownOnContentRef: w,
			isPointerInTransitRef: T,
			triggerElement: E,
			enableTouch: y
		}), (e, i) => (o(), r(c(d), { scope: "hover-card" }, {
			default: n(() => [t(e.$slots, "default", { open: c(b) })]),
			_: 3
		}));
	}
});
// packages/ui-vue/node_modules/reka-ui/dist/HoverCard/utils.js
function _(e) {
	return (t) => t.pointerType === "touch" ? void 0 : e();
}
function v(e) {
	let t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (e) => e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP });
	for (; n.nextNode();) t.push(n.currentNode);
	return t;
}
export { m as i, v as n, g as r, _ as t };
