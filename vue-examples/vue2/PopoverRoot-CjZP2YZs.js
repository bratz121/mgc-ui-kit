import { $t as e, A as t, Ct as n, E as r, Ft as i, Gt as a, J as o, K as s, Kt as c, Mt as l, O as u, Qt as d, Sn as f, bt as p, dt as m, en as h, i as g, jt as _, nt as v, ot as ee, p as te, tn as y, tt as b, v as x, xt as ne, y as S } from "./PopperContent-DU5zgYLn.js";
import { t as C } from "./useTriggerId-C55vVW6n.js";
import { t as w } from "./useForwardProps-BZfjlfom.js";
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/useAgentRegistration.js
var T, E = Symbol.for("reka-ui:agent"), D = (T = globalThis)[E] || (T[E] = {});
function O(e, t, n, r, i) {
	D.root?.(e, t, n, r, i);
}
function k(e, t, n, r) {
	D.item?.(e, t, n, r);
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/useEmitAsProps.js
function A(e) {
	let t = v(), n = t?.type.emits, r = {};
	return n?.length || console.warn(`No emitted event found. Please check component: ${t?.type.__name}`), n?.forEach((t) => {
		r[f(y(t))] = (...n) => e(t, ...n);
	}), r;
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/getActiveElement.js
function j() {
	let e = document.activeElement;
	if (e == null) return null;
	for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null;) e = e.shadowRoot.activeElement;
	return e;
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/FocusScope/utils.js
var M = "focusScope.autoFocusOnMount", N = "focusScope.autoFocusOnUnmount", P = {
	bubbles: !1,
	cancelable: !0
}, F = /* @__PURE__ */ new WeakMap();
function I(e) {
	let t = e?.ownerDocument;
	if (!t) return !1;
	let n = F.get(e);
	for (let e = n?.parent; e; e = e.parent) if (e.focusLeftAtUnmount !== void 0) return e.focusLeftAtUnmount;
	let r = t.activeElement;
	for (; r?.shadowRoot?.activeElement;) r = r.shadowRoot.activeElement;
	if (!r || r === t.body || r === t.documentElement) return !1;
	for (let t = r; t; t = t.parentElement ?? t.getRootNode().host ?? null) {
		if (t === e) return !1;
		for (let e = F.get(t); e; e = e.parent) if (e === n) return !1;
	}
	return !0;
}
function L(e, t) {
	let n = t;
	for (; n;) {
		if (e.contains(n)) return !0;
		n = n.getRootNode().host ?? null;
	}
	return !1;
}
function R(e, { select: t = !1 } = {}) {
	let n = j();
	for (let r of e) if (Y(r, { select: t }), j() !== n) return !0;
}
function z(e, t = B(e)) {
	return [K(t, e), K([...t].reverse(), e)];
}
function B(e) {
	let t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (e) => {
		let t = e.tagName === "INPUT" && e.type === "hidden";
		return V(e) || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
	} });
	for (; n.nextNode();) t.push(n.currentNode);
	return W(t, e).sort((e, t) => e.tabIndex === t.tabIndex ? 0 : e.tabIndex === 0 ? 1 : t.tabIndex === 0 ? -1 : e.tabIndex - t.tabIndex);
}
function V(e) {
	return !!e.disabled || e.matches(":disabled");
}
function H(e) {
	return e?.tagName === "INPUT" && e.type === "radio";
}
function U(e, t) {
	return H(e) && H(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function W(e, t) {
	let n = e.filter((e) => H(e) && e.checked && e.name !== "" && !q(e, { upTo: t }));
	if (!n.length) return e;
	let r = j();
	return e.filter((e) => !H(e) || e === r || n.includes(e) || !n.some((t) => U(t, e)));
}
function G(e, t) {
	let n = e.indexOf(t);
	n === -1 && (n = e.findIndex((e) => U(e, t)));
	let r = H(t) ? [t] : [];
	return e.filter((e, t) => !H(e) || e.name === "" ? t > n : q(e, {}) || !e.checked && r.some((t) => U(t, e)) ? !1 : (r.push(e), t > n));
}
function K(e, t) {
	for (let n of e) if (!q(n, { upTo: t })) return n;
}
function q(e, { upTo: t }) {
	if (getComputedStyle(e).visibility === "hidden") return !0;
	for (; e;) {
		if (t !== void 0 && e === t) return !1;
		if (getComputedStyle(e).display === "none") return !0;
		e = e.parentElement;
	}
	return !1;
}
function J(e) {
	return e instanceof HTMLInputElement && "select" in e;
}
function Y(e, { select: t = !1 } = {}) {
	if (e && e.focus) {
		let n = j();
		e.focus({ preventScroll: !0 }), e !== n && J(e) && t && e.select();
	}
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/FocusScope/stack.js
var re = u(() => c([]));
function ie() {
	let e = re();
	return {
		add(t) {
			let n = e.value[0];
			t !== n && n?.pause(), e.value = X(e.value, t), e.value.unshift(t), t.resume();
		},
		remove(t) {
			e.value = X(e.value, t), e.value[0]?.resume();
		}
	};
}
function X(e, t) {
	let n = [...e], r = n.indexOf(t);
	return r !== -1 && n.splice(r, 1), n;
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/FocusScope/FocusScope.js
var Z = Symbol("FocusScopeNode"), ae = /* @__PURE__ */ b({
	__name: "FocusScope",
	props: {
		loop: {
			type: Boolean,
			required: !1,
			default: !1
		},
		trapped: {
			type: Boolean,
			required: !1,
			default: !1
		},
		present: {
			type: Boolean,
			required: !1,
			default: !0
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
	emits: ["mountAutoFocus", "unmountAutoFocus"],
	setup(e, { emit: r }) {
		let s = e, u = r, { currentRef: d, currentElement: f } = S(), g = c(null), v = ie(), y = { parent: ee(Z, void 0) };
		ne(Z, y), _(f, (e) => {
			e && F.set(e, y);
		}, { immediate: !0 });
		let b = /*#__PURE__*/ a({
			paused: !1,
			pause() {
				this.paused = !0;
			},
			resume() {
				this.paused = !1, x();
			}
		});
		function x() {
			let e = f.value, t = g.value;
			if (!s.trapped || b.paused || !e || t === null) return;
			let n = j();
			n && L(e, n) ? g.value = n : e.contains(t) || Y(e);
		}
		l((e) => {
			if (!t) return;
			let n = f.value;
			if (!s.trapped) return;
			let r = n?.ownerDocument ?? document, i = n ? n.getRootNode() : r;
			function a(e) {
				if (b.paused || !n) return;
				let t = e.target;
				n.contains(t) ? g.value = t : Y(g.value, { select: !0 });
			}
			function o(e) {
				if (b.paused || !n) return;
				let t = e.relatedTarget;
				t !== null && (n.contains(t) || Y(g.value, { select: !0 }));
			}
			function c(e) {
				e.some((e) => e.removedNodes.length > 0) && x();
			}
			function l(e) {
				if (b.paused || !n) return;
				let t = e.composedPath()[0];
				L(n, t) || Y(g.value, { select: !0 });
			}
			i.addEventListener("focusin", a), i.addEventListener("focusout", o), i !== r && r.addEventListener("focusin", l);
			let u = new MutationObserver(c);
			n && u.observe(n, {
				childList: !0,
				subtree: !0
			}), e(() => {
				i.removeEventListener("focusin", a), i.removeEventListener("focusout", o), i !== r && r.removeEventListener("focusin", l), u.disconnect();
			});
		});
		function C(e, t) {
			let n = new CustomEvent(M, P), r = (e) => u("mountAutoFocus", e);
			e.addEventListener(M, r), e.dispatchEvent(n), e.removeEventListener(M, r), n.defaultPrevented || (R(B(e), { select: !0 }), j() === t && Y(e));
		}
		l(async (e) => {
			let t = f.value, n = !1;
			if (e(() => {
				n = !0;
			}), await m(), !t || n) return;
			s.present !== !1 && v.add(b);
			let r = j();
			!t.contains(r) && s.present !== !1 && C(t, r), e(() => {
				let e = new CustomEvent(N, P), n = (e) => {
					u("unmountAutoFocus", e);
				};
				t.addEventListener(N, n), y.focusLeftAtUnmount = I(t), t.dispatchEvent(e), t.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
					!e.defaultPrevented && !I(t) && Y(r ?? document.body, { select: !0 }), t.removeEventListener(N, n), v.remove(b), t.removeAttribute("data-focus-scope-unmounting"), y.focusLeftAtUnmount = void 0;
				}, 0);
			});
		}), _(() => s.present, async (e, n) => {
			if (!t) return;
			if (e === !1 && n === !0) {
				v.remove(b);
				return;
			}
			if (e !== !0 || n !== !1) return;
			v.add(b), await m();
			let r = f.value;
			if (!r) return;
			let i = j();
			r.contains(i) || C(r, i);
		});
		function w(e) {
			if (!s.loop && !s.trapped || b.paused) return;
			let t = e.key === "Tab" && !e.altKey && !e.ctrlKey && !e.metaKey, n = j();
			if (t && n) {
				let t = e.currentTarget, r = B(t), [i, a] = z(t, r);
				i && a ? K(G(e.shiftKey ? [...r].reverse() : r, n), t) || (e.preventDefault(), s.loop && Y(e.shiftKey ? a : i, { select: !0 })) : n === t && e.preventDefault();
			}
		}
		return (t, r) => (p(), o(h(te), {
			ref_key: "currentRef",
			ref: d,
			tabindex: "-1",
			"as-child": e.asChild,
			as: e.as,
			onKeydown: w
		}, {
			default: i(() => [n(t.$slots, "default")]),
			_: 3
		}, 8, ["as-child", "as"]));
	}
});
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/useForwardPropsEmits.js
function oe(e, t) {
	let n = w(e), r = t ? A(t) : {};
	return s(() => ({
		...n.value,
		...r
	}));
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/useFocusGuards.js
var Q = 0;
function se(n = !0) {
	l((r) => {
		if (!t || !e(n)) return;
		let i = document.querySelectorAll("[data-reka-focus-guard]");
		document.body.insertAdjacentElement("afterbegin", i[0] ?? $()), document.body.insertAdjacentElement("beforeend", i[1] ?? $()), Q++, r(() => {
			Q === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((e) => e.remove()), Q--;
		});
	});
}
function $() {
	let e = document.createElement("span");
	return e.setAttribute("data-reka-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/Popover/PopoverRoot.js
var [ce, le] = /*#__PURE__*/ x("PopoverRoot"), ue = /* @__PURE__ */ b({
	__name: "PopoverRoot",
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
		modal: {
			type: Boolean,
			required: !1,
			default: !1
		},
		unmountOnHide: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let a = e, s = t, { modal: l, unmountOnHide: u } = d(a), f = r(a, "open", s, {
			defaultValue: a.defaultOpen,
			passive: a.open === void 0
		}), m = c(), _ = c(!1);
		return O("popover", le(C({
			contentId: "",
			triggerId: "",
			modal: l,
			open: f,
			unmountOnHide: u,
			onOpenChange: (e) => {
				f.value = e;
			},
			onOpenToggle: () => {
				f.value = !f.value;
			},
			triggerElement: m,
			hasCustomAnchor: _
		}, ["triggerId", "contentId"])), a), (e, t) => (p(), o(h(g), { scope: "popover" }, {
			default: i(() => [n(e.$slots, "default", {
				open: h(f),
				close: () => f.value = !1
			})]),
			_: 3
		}));
	}
});
export { ae as a, G as c, W as d, j as f, O as g, k as h, oe as i, I as l, D as m, ce as n, L as o, A as p, se as r, Y as s, ue as t, V as u };
