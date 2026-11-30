import { Ct as e, E as t, Ft as n, J as r, Kt as i, Qt as a, bt as o, en as s, gt as c, i as l, mt as u, tt as d, v as f, y as p } from "./PopperContent-DU5zgYLn.js";
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/HoverCard/HoverCardRoot.js
var [m, h] = /*#__PURE__*/ f("HoverCardRoot"), g = /* @__PURE__ */ d({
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
	setup(d, { emit: f }) {
		let m = d, g = f, { openDelay: _, closeDelay: v, enableTouch: y } = a(m);
		p();
		let b = t(m, "open", g, {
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
		return c(k), h({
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
		}), (t, i) => (o(), r(s(l), { scope: "hover-card" }, {
			default: n(() => [e(t.$slots, "default", { open: s(b) })]),
			_: 3
		}));
	}
});
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/HoverCard/utils.js
function _(e) {
	return (t) => t.pointerType === "touch" ? void 0 : e();
}
function v(e) {
	let t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (e) => e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP });
	for (; n.nextNode();) t.push(n.currentNode);
	return t;
}
export { m as i, v as n, g as r, _ as t };
