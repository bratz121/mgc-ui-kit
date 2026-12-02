import { $t as e, A as t, Cn as n, Ct as r, E as i, It as a, J as o, K as s, Kt as c, Mt as l, Nt as u, O as d, bt as f, dt as p, en as m, i as h, nn as g, nt as _, ot as ee, p as v, qt as y, tn as b, tt as x, v as S, xt as te, y as C } from "./PopperContent-C2PoOZ0T.js";
import { t as w } from "./useTriggerId-DcXxVvk6.js";
import { t as T } from "./useForwardProps-BqqoGlwz.js";
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/useAgentRegistration.js
var E, D = Symbol.for("reka-ui:agent"), O = (E = globalThis)[D] || (E[D] = {});
function k(e, t, n, r, i) {
	O.root?.(e, t, n, r, i);
}
function A(e, t, n, r) {
	O.item?.(e, t, n, r);
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/useEmitAsProps.js
function j(e) {
	let t = _(), r = t?.type.emits, i = {};
	return r?.length || console.warn(`No emitted event found. Please check component: ${t?.type.__name}`), r?.forEach((t) => {
		i[n(g(t))] = (...n) => e(t, ...n);
	}), i;
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/getActiveElement.js
function M() {
	let e = document.activeElement;
	if (e == null) return null;
	for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null;) e = e.shadowRoot.activeElement;
	return e;
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/FocusScope/utils.js
var N = "focusScope.autoFocusOnMount", P = "focusScope.autoFocusOnUnmount", F = {
	bubbles: !1,
	cancelable: !0
}, I = /* @__PURE__ */ new WeakMap();
function L(e) {
	let t = e?.ownerDocument;
	if (!t) return !1;
	let n = I.get(e);
	for (let e = n?.parent; e; e = e.parent) if (e.focusLeftAtUnmount !== void 0) return e.focusLeftAtUnmount;
	let r = t.activeElement;
	for (; r?.shadowRoot?.activeElement;) r = r.shadowRoot.activeElement;
	if (!r || r === t.body || r === t.documentElement) return !1;
	for (let t = r; t; t = t.parentElement ?? t.getRootNode().host ?? null) {
		if (t === e) return !1;
		for (let e = I.get(t); e; e = e.parent) if (e === n) return !1;
	}
	return !0;
}
function R(e, t) {
	let n = t;
	for (; n;) {
		if (e.contains(n)) return !0;
		n = n.getRootNode().host ?? null;
	}
	return !1;
}
function z(e, { select: t = !1 } = {}) {
	let n = M();
	for (let r of e) if (Y(r, { select: t }), M() !== n) return !0;
}
function B(e, t = V(e)) {
	return [q(t, e), q([...t].reverse(), e)];
}
function V(e) {
	let t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (e) => {
		let t = e.tagName === "INPUT" && e.type === "hidden";
		return H(e) || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
	} });
	for (; n.nextNode();) t.push(n.currentNode);
	return G(t, e).sort((e, t) => e.tabIndex === t.tabIndex ? 0 : e.tabIndex === 0 ? 1 : t.tabIndex === 0 ? -1 : e.tabIndex - t.tabIndex);
}
function H(e) {
	return !!e.disabled || e.matches(":disabled");
}
function U(e) {
	return e?.tagName === "INPUT" && e.type === "radio";
}
function W(e, t) {
	return U(e) && U(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function G(e, t) {
	let n = e.filter((e) => U(e) && e.checked && e.name !== "" && !J(e, { upTo: t }));
	if (!n.length) return e;
	let r = M();
	return e.filter((e) => !U(e) || e === r || n.includes(e) || !n.some((t) => W(t, e)));
}
function K(e, t) {
	let n = e.indexOf(t);
	n === -1 && (n = e.findIndex((e) => W(e, t)));
	let r = U(t) ? [t] : [];
	return e.filter((e, t) => !U(e) || e.name === "" ? t > n : J(e, {}) || !e.checked && r.some((t) => W(t, e)) ? !1 : (r.push(e), t > n));
}
function q(e, t) {
	for (let n of e) if (!J(n, { upTo: t })) return n;
}
function J(e, { upTo: t }) {
	if (getComputedStyle(e).visibility === "hidden") return !0;
	for (; e;) {
		if (t !== void 0 && e === t) return !1;
		if (getComputedStyle(e).display === "none") return !0;
		e = e.parentElement;
	}
	return !1;
}
function ne(e) {
	return e instanceof HTMLInputElement && "select" in e;
}
function Y(e, { select: t = !1 } = {}) {
	if (e && e.focus) {
		let n = M();
		e.focus({ preventScroll: !0 }), e !== n && ne(e) && t && e.select();
	}
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/FocusScope/stack.js
var re = d(() => y([]));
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
var Z = Symbol("FocusScopeNode"), ae = /* @__PURE__ */ x({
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
	setup(e, { emit: n }) {
		let i = e, s = n, { currentRef: d, currentElement: m } = C(), h = y(null), g = ie(), _ = { parent: ee(Z, void 0) };
		te(Z, _), l(m, (e) => {
			e && I.set(e, _);
		}, { immediate: !0 });
		let x = /*#__PURE__*/ c({
			paused: !1,
			pause() {
				this.paused = !0;
			},
			resume() {
				this.paused = !1, S();
			}
		});
		function S() {
			let e = m.value, t = h.value;
			if (!i.trapped || x.paused || !e || t === null) return;
			let n = M();
			n && R(e, n) ? h.value = n : e.contains(t) || Y(e);
		}
		u((e) => {
			if (!t) return;
			let n = m.value;
			if (!i.trapped) return;
			let r = n?.ownerDocument ?? document, a = n ? n.getRootNode() : r;
			function o(e) {
				if (x.paused || !n) return;
				let t = e.target;
				n.contains(t) ? h.value = t : Y(h.value, { select: !0 });
			}
			function s(e) {
				if (x.paused || !n) return;
				let t = e.relatedTarget;
				t !== null && (n.contains(t) || Y(h.value, { select: !0 }));
			}
			function c(e) {
				e.some((e) => e.removedNodes.length > 0) && S();
			}
			function l(e) {
				if (x.paused || !n) return;
				let t = e.composedPath()[0];
				R(n, t) || Y(h.value, { select: !0 });
			}
			a.addEventListener("focusin", o), a.addEventListener("focusout", s), a !== r && r.addEventListener("focusin", l);
			let u = new MutationObserver(c);
			n && u.observe(n, {
				childList: !0,
				subtree: !0
			}), e(() => {
				a.removeEventListener("focusin", o), a.removeEventListener("focusout", s), a !== r && r.removeEventListener("focusin", l), u.disconnect();
			});
		});
		function w(e, t) {
			let n = new CustomEvent(N, F), r = (e) => s("mountAutoFocus", e);
			e.addEventListener(N, r), e.dispatchEvent(n), e.removeEventListener(N, r), n.defaultPrevented || (z(V(e), { select: !0 }), M() === t && Y(e));
		}
		u(async (e) => {
			let t = m.value, n = !1;
			if (e(() => {
				n = !0;
			}), await p(), !t || n) return;
			i.present !== !1 && g.add(x);
			let r = M();
			!t.contains(r) && i.present !== !1 && w(t, r), e(() => {
				let e = new CustomEvent(P, F), n = (e) => {
					s("unmountAutoFocus", e);
				};
				t.addEventListener(P, n), _.focusLeftAtUnmount = L(t), t.dispatchEvent(e), t.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
					!e.defaultPrevented && !L(t) && Y(r ?? document.body, { select: !0 }), t.removeEventListener(P, n), g.remove(x), t.removeAttribute("data-focus-scope-unmounting"), _.focusLeftAtUnmount = void 0;
				}, 0);
			});
		}), l(() => i.present, async (e, n) => {
			if (!t) return;
			if (e === !1 && n === !0) {
				g.remove(x);
				return;
			}
			if (e !== !0 || n !== !1) return;
			g.add(x), await p();
			let r = m.value;
			if (!r) return;
			let i = M();
			r.contains(i) || w(r, i);
		});
		function T(e) {
			if (!i.loop && !i.trapped || x.paused) return;
			let t = e.key === "Tab" && !e.altKey && !e.ctrlKey && !e.metaKey, n = M();
			if (t && n) {
				let t = e.currentTarget, r = V(t), [a, o] = B(t, r);
				a && o ? q(K(e.shiftKey ? [...r].reverse() : r, n), t) || (e.preventDefault(), i.loop && Y(e.shiftKey ? o : a, { select: !0 })) : n === t && e.preventDefault();
			}
		}
		return (t, n) => (f(), o(b(v), {
			ref_key: "currentRef",
			ref: d,
			tabindex: "-1",
			"as-child": e.asChild,
			as: e.as,
			onKeydown: T
		}, {
			default: a(() => [r(t.$slots, "default")]),
			_: 3
		}, 8, ["as-child", "as"]));
	}
});
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/useForwardPropsEmits.js
function oe(e, t) {
	let n = T(e), r = t ? j(t) : {};
	return s(() => ({
		...n.value,
		...r
	}));
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/useFocusGuards.js
var Q = 0;
function se(e = !0) {
	u((n) => {
		if (!t || !m(e)) return;
		let r = document.querySelectorAll("[data-reka-focus-guard]");
		document.body.insertAdjacentElement("afterbegin", r[0] ?? $()), document.body.insertAdjacentElement("beforeend", r[1] ?? $()), Q++, n(() => {
			Q === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((e) => e.remove()), Q--;
		});
	});
}
function $() {
	let e = document.createElement("span");
	return e.setAttribute("data-reka-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/Popover/PopoverRoot.js
var [ce, le] = /*#__PURE__*/ S("PopoverRoot"), ue = /* @__PURE__ */ x({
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
	setup(t, { emit: n }) {
		let s = t, c = n, { modal: l, unmountOnHide: u } = e(s), d = i(s, "open", c, {
			defaultValue: s.defaultOpen,
			passive: s.open === void 0
		}), p = y(), m = y(!1);
		return k("popover", le(w({
			contentId: "",
			triggerId: "",
			modal: l,
			open: d,
			unmountOnHide: u,
			onOpenChange: (e) => {
				d.value = e;
			},
			onOpenToggle: () => {
				d.value = !d.value;
			},
			triggerElement: p,
			hasCustomAnchor: m
		}, ["triggerId", "contentId"])), s), (e, t) => (f(), o(b(h), { scope: "popover" }, {
			default: a(() => [r(e.$slots, "default", {
				open: b(d),
				close: () => d.value = !1
			})]),
			_: 3
		}));
	}
});
export { ae as a, K as c, G as d, M as f, k as g, A as h, oe as i, L as l, O as m, ce as n, R as o, j as p, se as r, Y as s, ue as t, H as u };
