import { C as e, J as t, Jt as n, Lt as r, _t as i, d as a, en as o, ht as s, nn as c, nt as l, t as u, wt as d, xt as f, z as p } from "./PopperRoot-B1MCp0uD.js";
// packages/ui-vue/node_modules/reka-ui/dist/HoverCard/HoverCardRoot.js
var [m, h] = /*#__PURE__*/ p("HoverCardRoot"), g = /* @__PURE__ */ l({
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
	setup(l, { emit: p }) {
		let m = l, g = p, { openDelay: _, closeDelay: v, enableTouch: y } = o(m);
		a();
		let b = e(m, "open", g, {
			defaultValue: m.defaultOpen,
			passive: m.open === void 0
		}), x = n(0), S = n(0), C = n(!1), w = n(!1), T = n(!1), E = n(), D = /* @__PURE__ */ new Set(), O = {};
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
		s(() => {
			k(), clearTimeout(S.value);
		});
		function N() {
			k(), b.value &&= !1;
		}
		return i(k), h({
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
		}), (e, n) => (f(), t(c(u), { scope: "hover-card" }, {
			default: r(() => [d(e.$slots, "default", { open: c(b) })]),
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
